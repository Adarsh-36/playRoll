import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Heart, Eye, Calendar, UserPlus, ListPlus } from "lucide-react";
import toast from "react-hot-toast";
import videoApi from "../api/video.api";
import likeApi from "../api/like.api";
import subscriptionApi from "../api/subscription.api";
import playlistApi from "../api/playlist.api";
import { formatViews, timeAgo } from "../utils/formatters";
import { Loader } from "../components/common/Loader";
import VideoPlayer from "../components/video/VideoPlayer";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import CommentSection from "../components/comment/CommentSection";

const WatchVideo = () => {
  const { videoId } = useParams();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscribersCount, setSubscribersCount] = useState(0);

  // Save to playlist modal
  const [playlistModalOpen, setPlaylistModalOpen] = useState(false);
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    const fetchVideo = async () => {
      setLoading(true);
      try {
        const response = await videoApi.getVideoById(videoId);
        const videoData = response?.data;
        setVideo(videoData);
        setIsLiked(videoData?.isLiked || false);
        setLikesCount(videoData?.likesCount || 0);
        setIsSubscribed(videoData?.owner?.isSubscribed || false);
        setSubscribersCount(videoData?.owner?.subscribersCount || 0);
      } catch (error) {
        toast.error(error?.message || "Failed to load video");
      } finally {
        setLoading(false);
      }
    };

    if (videoId) fetchVideo();
  }, [videoId]);

  const handleToggleLike = useCallback(async () => {
    if (!isAuthenticated) return toast.error("Please login to like videos");
    const prev = isLiked;
    setIsLiked(!prev);
    setLikesCount((c) => (prev ? c - 1 : c + 1));
    try {
      await likeApi.toggleVideoLike(videoId);
    } catch {
      setIsLiked(prev);
      setLikesCount((c) => (prev ? c + 1 : c - 1));
      toast.error("Failed to toggle like");
    }
  }, [videoId, isLiked, isAuthenticated]);

  const handleToggleSubscribe = useCallback(async () => {
    if (!isAuthenticated) return toast.error("Please login to subscribe");
    const channelId = video?.owner?._id;
    if (!channelId) return;

    const prev = isSubscribed;
    setIsSubscribed(!prev);
    setSubscribersCount((c) => (prev ? c - 1 : c + 1));
    try {
      await subscriptionApi.toggleSubscription(channelId);
    } catch {
      setIsSubscribed(prev);
      setSubscribersCount((c) => (prev ? c + 1 : c - 1));
      toast.error("Failed to toggle subscription");
    }
  }, [video?.owner?._id, isSubscribed, isAuthenticated]);

  const openSaveModal = async () => {
    if (!isAuthenticated) return toast.error("Login to save videos to playlists");
    setPlaylistModalOpen(true);
    try {
      const res = await playlistApi.getUserPlaylists(user._id);
      setPlaylists(res?.data || []);
    } catch {
      setPlaylists([]);
    }
  };

  const handleTogglePlaylistVideo = async (playlist) => {
    const exists = playlist.videos?.some((v) => (v._id || v) === videoId);
    try {
      if (exists) {
        await playlistApi.removeVideoFromPlaylist(videoId, playlist._id);
        toast.success(`Removed from ${playlist.name}`);
      } else {
        await playlistApi.addVideoToPlaylist(videoId, playlist._id);
        toast.success(`Added to ${playlist.name}`);
      }
      const res = await playlistApi.getUserPlaylists(user._id);
      setPlaylists(res?.data || []);
    } catch (err) {
      toast.error(err?.message || "Action failed");
    }
  };

  if (loading) return <Loader />;
  if (!video) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-zinc-500 text-sm">Video not found</p>
      </div>
    );
  }

  const isOwnChannel = user?._id === video?.owner?._id;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Backend saves URL in `video.video` */}
      <VideoPlayer src={video.video || video.videoFile} poster={video.thumbnail} />

      <div className="mt-4">
        <h1 className="text-lg sm:text-xl font-semibold text-white">{video.title}</h1>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
          <div className="flex items-center gap-4 text-xs sm:text-sm text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Eye className="w-4 h-4" />
              {formatViews(video.views)}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {timeAgo(video.createdAt)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={isLiked ? "primary" : "secondary"}
              size="sm"
              onClick={handleToggleLike}
              className="gap-1.5"
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
              {likesCount}
            </Button>
            <Button variant="secondary" size="sm" onClick={openSaveModal} className="gap-1.5">
              <ListPlus className="w-4 h-4" />
              Save
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 py-3 border-y border-[#272727]">
          <Link to={`/c/${video.owner?.username}`} className="flex items-center gap-3 group">
            <img
              src={video.owner?.avatar}
              alt={video.owner?.username}
              className="w-10 h-10 rounded-full object-cover bg-[#272727]"
            />
            <div>
              <p className="text-sm font-medium text-white group-hover:text-zinc-300">
                {video.owner?.fullName || video.owner?.username}
              </p>
              <p className="text-xs text-zinc-500">
                {subscribersCount} subscriber{subscribersCount !== 1 ? "s" : ""}
              </p>
            </div>
          </Link>

          {!isOwnChannel && (
            <Button
              variant={isSubscribed ? "secondary" : "primary"}
              size="sm"
              onClick={handleToggleSubscribe}
              className="gap-1.5"
            >
              <UserPlus className="w-4 h-4" />
              {isSubscribed ? "Subscribed" : "Subscribe"}
            </Button>
          )}
        </div>

        {video.description && (
          <div className="mt-3 rounded-xl bg-[#181818] border border-[#272727] p-3.5 text-sm text-zinc-300 whitespace-pre-line">
            {video.description}
          </div>
        )}
      </div>

      <div className="mt-6 pt-4">
        <CommentSection videoId={videoId} />
      </div>

      <Modal
        isOpen={playlistModalOpen}
        onClose={() => setPlaylistModalOpen(false)}
        title="Save to Playlist"
      >
        {playlists.length === 0 ? (
          <p className="text-sm text-zinc-400">
            No playlists yet. Create one from the{" "}
            <Link to="/playlists" className="text-red-400 underline">
              Playlists
            </Link>{" "}
            page.
          </p>
        ) : (
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {playlists.map((pl) => {
              const added = pl.videos?.some((v) => (v._id || v) === videoId);
              return (
                <button
                  key={pl._id}
                  onClick={() => handleTogglePlaylistVideo(pl)}
                  className="flex w-full items-center justify-between rounded-lg border border-[#272727] bg-[#121212] px-3.5 py-2.5 text-sm text-white hover:bg-[#222222]"
                >
                  <span>{pl.name}</span>
                  <span className={`text-xs ${added ? "text-emerald-400" : "text-zinc-500"}`}>
                    {added ? "Saved ✓" : "+ Add"}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default WatchVideo;
