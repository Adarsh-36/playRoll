import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Trash2, Pencil } from "lucide-react";
import toast from "react-hot-toast";
import playlistApi from "../api/playlist.api";
import { Loader } from "../components/common/Loader";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Modal from "../components/common/Modal";
import { formatViews, formatDuration } from "../utils/formatters";

const PlaylistDetail = () => {
  const { playlistId } = useParams();
  const { user } = useSelector((state) => state.auth);
  const [playlist, setPlaylist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const fetchPlaylist = async () => {
      setLoading(true);
      try {
        const res = await playlistApi.getPlaylistById(playlistId);
        setPlaylist(res.data);
        setName(res.data.name);
        setDescription(res.data.description);
      } catch (err) {
        toast.error(err?.message || "Playlist not found");
      } finally {
        setLoading(false);
      }
    };
    if (playlistId) fetchPlaylist();
  }, [playlistId]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) return;
    try {
      await playlistApi.updatePlaylist(playlistId, {
        name: name.trim(),
        description: description.trim(),
      });
      setPlaylist((p) => ({ ...p, name: name.trim(), description: description.trim() }));
      setEditOpen(false);
      toast.success("Playlist updated");
    } catch (err) {
      toast.error(err?.message || "Update failed");
    }
  };

  const handleRemoveVideo = async (videoId) => {
    try {
      await playlistApi.removeVideoFromPlaylist(videoId, playlistId);
      setPlaylist((p) => ({
        ...p,
        videos: p.videos.filter((v) => v._id !== videoId),
        totalVideos: Math.max(0, (p.totalVideos || 1) - 1),
      }));
      toast.success("Removed from playlist");
    } catch (err) {
      toast.error(err?.message || "Failed to remove video");
    }
  };

  if (loading) return <Loader />;
  if (!playlist) return <p className="text-center text-zinc-500 py-12">Playlist not found</p>;

  const isOwner = user?._id === playlist.owner?._id;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="rounded-xl border border-[#272727] bg-[#181818] p-5 mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">{playlist.name}</h1>
          <p className="text-sm text-zinc-400 mt-1">{playlist.description}</p>
          <p className="text-xs text-zinc-500 mt-3">
            By @{playlist.owner?.username} · {playlist.totalVideos} videos · {playlist.totalViews} views
          </p>
        </div>
        {isOwner && (
          <Button variant="secondary" size="sm" onClick={() => setEditOpen(true)} className="gap-1.5">
            <Pencil className="h-3.5 w-3.5" /> Edit
          </Button>
        )}
      </div>

      {playlist.videos?.length === 0 ? (
        <p className="text-sm text-zinc-500 text-center py-10">No videos in this playlist yet.</p>
      ) : (
        <div className="space-y-3">
          {playlist.videos.map((v) => (
            <div
              key={v._id}
              className="flex items-center justify-between gap-4 rounded-xl border border-[#272727] bg-[#181818] p-3"
            >
              <Link to={`/watch/${v._id}`} className="flex items-center gap-3 flex-1 min-w-0">
                <div className="relative w-32 aspect-video rounded-lg overflow-hidden bg-[#272727] shrink-0">
                  <img src={v.thumbnail} alt={v.title} className="h-full w-full object-cover" />
                  <span className="absolute bottom-1 right-1 bg-black/80 px-1 text-[10px] rounded">
                    {formatDuration(v.duration)}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-medium text-white truncate">{v.title}</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {v.owner?.fullName} · {formatViews(v.views)}
                  </p>
                </div>
              </Link>

              {isOwner && (
                <button
                  onClick={() => handleRemoveVideo(v._id)}
                  className="p-2 text-zinc-400 hover:text-red-400 rounded-lg hover:bg-[#272727]"
                  title="Remove from playlist"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={editOpen} onClose={() => setEditOpen(false)} title="Edit Playlist">
        <form onSubmit={handleUpdate} className="space-y-4">
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PlaylistDetail;
