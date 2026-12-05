import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import authApi from "../api/auth.api";
import VideoList from "../components/video/VideoList";

const History = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    const fetchHistory = async () => {
      try {
        const res = await authApi.getWatchHistory();
        setVideos(res?.data || []);
      } catch (err) {
        toast.error(err?.message || "Failed to load watch history");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="py-16 text-center text-sm text-zinc-400">
        Please <Link to="/login" className="text-red-400 underline">login</Link> to view your watch history.
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-lg font-semibold text-white mb-4">Watch History</h1>
      <VideoList videos={videos} loading={loading} emptyMessage="Your watch history is empty" />
    </div>
  );
};

export default History;
