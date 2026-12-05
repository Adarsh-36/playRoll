import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import tweetApi from "../api/tweet.api";
import TweetComposer from "../components/tweet/TweetComposer";
import TweetList from "../components/tweet/TweetList";

const Tweets = () => {
  const [tweets, setTweets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTweets = async () => {
      setLoading(true);
      try {
        const res = await tweetApi.getAllTweets({ page: 1, limit: 30 });
        setTweets(res?.data?.docs || []);
      } catch (err) {
        toast.error(err?.message || "Failed to load posts");
      } finally {
        setLoading(false);
      }
    };
    loadTweets();
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-lg font-semibold text-white mb-4">Community Feed</h1>
      <TweetComposer onCreated={(newTweet) => setTweets((prev) => [newTweet, ...prev])} />
      <TweetList
        tweets={tweets}
        loading={loading}
        onDeleted={(id) => setTweets((prev) => prev.filter((t) => t._id !== id))}
        onUpdated={(updated) =>
          setTweets((prev) =>
            prev.map((t) => (t._id === updated._id ? { ...t, ...updated } : t))
          )
        }
      />
    </div>
  );
};

export default Tweets;
