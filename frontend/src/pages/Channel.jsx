import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import authApi from "../api/auth.api";
import videoApi from "../api/video.api";
import tweetApi from "../api/tweet.api";
import playlistApi from "../api/playlist.api";
import subscriptionApi from "../api/subscription.api";
import { Loader } from "../components/common/Loader";
import Button from "../components/common/Button";
import VideoList from "../components/video/VideoList";
import TweetList from "../components/tweet/TweetList";

const TABS = ["Videos", "Tweets", "Playlists", "Subscribers"];

const Channel = () => {
  const { username } = useParams();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState("Videos");
  const [videos, setVideos] = useState([]);
  const [tweets, setTweets] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadChannel = async () => {
      setLoading(true);
      try {
        const profRes = await authApi.getChannelProfile(username);
        const channel = profRes.data;
        setProfile(channel);

        const [vidRes, twtRes, plRes, subRes] = await Promise.all([
          videoApi.getAllVideos({ userId: channel._id, limit: 30 }),
          tweetApi.getUserTweets(channel._id),
          playlistApi.getUserPlaylists(channel._id),
          subscriptionApi.getChannelSubscribers(channel._id),
        ]);

        setVideos(vidRes?.data?.docs || []);
        setTweets(twtRes?.data || []);
        setPlaylists(plRes?.data || []);
        setSubscribers(subRes?.data || []);
      } catch (err) {
        toast.error(err?.message || "Channel not found");
      } finally {
        setLoading(false);
      }
    };
    if (username) loadChannel();
  }, [username]);

  const handleToggleSubscribe = async () => {
    if (!isAuthenticated) return toast.error("Login to subscribe");
    const prev = profile.isSubscribed;
    setProfile((p) => ({
      ...p,
      isSubscribed: !prev,
      subscribersCount: prev ? p.subscribersCount - 1 : p.subscribersCount + 1,
    }));
    try {
      await subscriptionApi.toggleSubscription(profile._id);
    } catch {
      setProfile((p) => ({
        ...p,
        isSubscribed: prev,
        subscribersCount: prev ? p.subscribersCount + 1 : p.subscribersCount - 1,
      }));
    }
  };

  if (loading) return <Loader />;
  if (!profile) return <p className="text-center text-zinc-500 py-12">Channel not found</p>;

  const isOwn = user?._id === profile._id;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Cover Banner */}
      <div className="h-36 sm:h-48 w-full rounded-xl bg-[#181818] border border-[#272727] overflow-hidden">
        {profile.coverImage && (
          <img src={profile.coverImage} alt="Cover" className="h-full w-full object-cover" />
        )}
      </div>

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pb-4 border-b border-[#272727]">
        <div className="flex items-center gap-4">
          <img
            src={profile.avatar}
            alt={profile.username}
            className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover border-2 border-[#272727] bg-[#181818]"
          />
          <div>
            <h1 className="text-xl font-bold text-white">{profile.fullName}</h1>
            <p className="text-xs text-zinc-400">
              @{profile.username} · {profile.subscribersCount} subscribers ·{" "}
              {profile.channelsSubscribedToCount} subscribed
            </p>
          </div>
        </div>

        {isOwn ? (
          <Link to="/dashboard">
            <Button variant="secondary" size="sm">
              Manage Channel
            </Button>
          </Link>
        ) : (
          <Button
            variant={profile.isSubscribed ? "secondary" : "primary"}
            size="sm"
            onClick={handleToggleSubscribe}
          >
            {profile.isSubscribed ? "Subscribed" : "Subscribe"}
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-[#272727] mb-5">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab
                ? "border-red-500 text-white"
                : "border-transparent text-zinc-400 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "Videos" && (
        <VideoList videos={videos} emptyMessage="This channel has no videos yet" />
      )}

      {activeTab === "Tweets" && (
        <div className="max-w-2xl">
          <TweetList
            tweets={tweets}
            onDeleted={(id) => setTweets((prev) => prev.filter((t) => t._id !== id))}
            onUpdated={(u) =>
              setTweets((prev) => prev.map((t) => (t._id === u._id ? { ...t, ...u } : t)))
            }
          />
        </div>
      )}

      {activeTab === "Playlists" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {playlists.length === 0 ? (
            <p className="text-sm text-zinc-500">No playlists created.</p>
          ) : (
            playlists.map((pl) => (
              <Link
                key={pl._id}
                to={`/playlist/${pl._id}`}
                className="rounded-xl border border-[#272727] bg-[#181818] p-4 hover:border-zinc-600 transition-colors"
              >
                <h3 className="font-semibold text-white">{pl.name}</h3>
                <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{pl.description}</p>
                <p className="text-xs text-zinc-500 mt-3">
                  {pl.totalVideos || 0} videos · {pl.totalViews || 0} views
                </p>
              </Link>
            ))
          )}
        </div>
      )}

      {activeTab === "Subscribers" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {subscribers.length === 0 ? (
            <p className="text-sm text-zinc-500">No subscribers yet.</p>
          ) : (
            subscribers.map((item) => (
              <Link
                key={item._id}
                to={`/c/${item.subscriber?.username}`}
                className="flex items-center gap-3 rounded-xl border border-[#272727] bg-[#181818] p-3 hover:bg-[#222222]"
              >
                <img
                  src={item.subscriber?.avatar}
                  alt={item.subscriber?.username}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium text-white">{item.subscriber?.fullName}</p>
                  <p className="text-xs text-zinc-400">@{item.subscriber?.username}</p>
                </div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Channel;
