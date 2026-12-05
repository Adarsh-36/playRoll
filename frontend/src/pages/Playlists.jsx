import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import playlistApi from "../api/playlist.api";
import { Loader } from "../components/common/Loader";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Modal from "../components/common/Modal";

const Playlists = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !user?._id) {
      setLoading(false);
      return;
    }
    const load = async () => {
      try {
        const res = await playlistApi.getUserPlaylists(user._id);
        setPlaylists(res?.data || []);
      } catch (err) {
        toast.error(err?.message || "Failed to load playlists");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [isAuthenticated, user?._id]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      return toast.error("Name and description are required");
    }
    setCreating(true);
    try {
      const res = await playlistApi.createPlaylist({
        name: name.trim(),
        description: description.trim(),
      });
      setPlaylists((prev) => [{ ...res.data, totalVideos: 0, totalViews: 0 }, ...prev]);
      setName("");
      setDescription("");
      setModalOpen(false);
      toast.success("Playlist created");
    } catch (err) {
      toast.error(err?.message || "Failed to create playlist");
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (e, playlistId) => {
    e.preventDefault();
    try {
      await playlistApi.deletePlaylist(playlistId);
      setPlaylists((prev) => prev.filter((p) => p._id !== playlistId));
      toast.success("Playlist deleted");
    } catch (err) {
      toast.error(err?.message || "Delete failed");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="py-16 text-center text-sm text-zinc-400">
        Please <Link to="/login" className="text-red-400 underline">login</Link> to manage playlists.
      </div>
    );
  }

  if (loading) return <Loader />;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-lg font-semibold text-white">My Playlists</h1>
        <Button size="sm" onClick={() => setModalOpen(true)} className="gap-1.5">
          <Plus className="h-4 w-4" /> New Playlist
        </Button>
      </div>

      {playlists.length === 0 ? (
        <div className="rounded-xl border border-[#272727] bg-[#181818] py-12 text-center text-sm text-zinc-500">
          No playlists yet. Create one to organize your videos.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {playlists.map((pl) => (
            <Link
              key={pl._id}
              to={`/playlist/${pl._id}`}
              className="group relative rounded-xl border border-[#272727] bg-[#181818] p-4 hover:border-zinc-600 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-white group-hover:text-red-400 transition-colors">
                  {pl.name}
                </h3>
                <button
                  onClick={(e) => handleDelete(e, pl._id)}
                  className="p-1 text-zinc-500 hover:text-red-400 rounded"
                  title="Delete playlist"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{pl.description}</p>
              <p className="text-xs text-zinc-500 mt-4">
                {pl.totalVideos || 0} videos · {pl.totalViews || 0} views
              </p>
            </Link>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create Playlist">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Playlist Name"
            placeholder="e.g., MERN Tutorials"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            label="Description"
            placeholder="Short description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={creating}>
              Create
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Playlists;
