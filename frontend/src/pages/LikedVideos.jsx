import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import likeApi from "../api/like.api";
import VideoList from "../components/video/VideoList";

const LikedVideos = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    const fetchLiked = async () => {
      try {
        const res = await likeApi.getLikedVideos();
        // Backend returns [{ _id, likedVideo: {...} }]
        const extracted = (res?.data || []).map((item) => item.likedVideo).filter(Boolean);
        setVideos(extracted);
      } catch (err) {
        toast.error(err?.message || "Failed to load liked videos");
      } finally {
        setLoading(false);
      }
    };
    fetchLiked();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="py-16 text-center text-sm text-zinc-400">
        Please <Link to="/login" className="text-red-400 underline">login</Link> to view liked videos.
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-lg font-semibold text-white mb-4">Liked Videos</h1>
      <VideoList videos={videos} loading={loading} emptyMessage="No liked videos yet" />
    </div>
  );
};

export default LikedVideos;
