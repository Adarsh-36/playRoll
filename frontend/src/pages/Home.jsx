import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import videoApi from "../api/video.api";
import { VideoList } from "../components/video/VideoList";

const Home = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchVideos = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: 1, limit: 20 };
      if (searchQuery) params.query = searchQuery;
      const response = await videoApi.getAllVideos(params);
      setVideos(response?.data?.docs || response?.data || []);
    } catch (error) {
      toast.error(error?.message || "Failed to load videos");
      setVideos([]);
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    fetchVideos();
    window.addEventListener("video:uploaded", fetchVideos);
    return () => window.removeEventListener("video:uploaded", fetchVideos);
  }, [fetchVideos]);

  return (
    <div>
      {searchQuery && (
        <h2 className="text-base font-medium text-zinc-300 mb-4">
          Results for &ldquo;{searchQuery}&rdquo;
        </h2>
      )}
      <VideoList
        videos={videos}
        loading={loading}
        emptyMessage={
          searchQuery ? `No results found for "${searchQuery}"` : "No videos published yet"
        }
      />
    </div>
  );
};

export default Home;
