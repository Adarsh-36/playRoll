import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { Eye, Heart, Users, Video, Trash2, Pencil } from "lucide-react";
import toast from "react-hot-toast";
import dashboardApi from "../api/dashboard.api";
import videoApi from "../api/video.api";
import authApi from "../api/auth.api";
import { updateUserData } from "../store/authSlice";
import { Loader } from "../components/common/Loader";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Modal from "../components/common/Modal";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [stats, setStats] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit video modal
  const [editingVideo, setEditingVideo] = useState(null);
  const [vidTitle, setVidTitle] = useState("");
  const [vidDesc, setVidDesc] = useState("");
  const [vidThumb, setVidThumb] = useState(null);
  const [savingVid, setSavingVid] = useState(false);

  // Account settings
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    setFullName(user?.fullName || "");
    setEmail(user?.email || "");

    const fetchDashboard = async () => {
      try {
        const [statsRes, videosRes] = await Promise.all([
          dashboardApi.getChannelStats(),
          dashboardApi.getChannelVideos(),
        ]);
        setStats(statsRes.data);
        setVideos(videosRes.data || []);
      } catch (err) {
        toast.error(err?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, [isAuthenticated, user?.fullName, user?.email]);

  const handleTogglePublish = async (videoId) => {
    try {
      const res = await videoApi.togglePublishStatus(videoId);
      setVideos((prev) =>
        prev.map((v) => (v._id === videoId ? { ...v, isPublished: res.data.isPublished } : v))
      );
      toast.success("Publish status updated");
    } catch (err) {
      toast.error(err?.message || "Failed to toggle status");
    }
  };

  const handleDeleteVideo = async (videoId) => {
    try {
      await videoApi.deleteVideo(videoId);
      setVideos((prev) => prev.filter((v) => v._id !== videoId));
      toast.success("Video deleted");
    } catch (err) {
      toast.error(err?.message || "Delete failed");
    }
  };

  const openEditVideo = (v) => {
    setEditingVideo(v);
    setVidTitle(v.title);
    setVidDesc(v.description);
    setVidThumb(null);
  };

  const handleSaveVideo = async (e) => {
    e.preventDefault();
    if (!vidTitle.trim() || !vidDesc.trim()) return;
    setSavingVid(true);
    try {
      const fd = new FormData();
      fd.append("title", vidTitle.trim());
      fd.append("description", vidDesc.trim());
      if (vidThumb) fd.append("thumbnail", vidThumb);

      const res = await videoApi.updateVideo(editingVideo._id, fd);
      setVideos((prev) => prev.map((v) => (v._id === editingVideo._id ? res.data : v)));
      setEditingVideo(null);
      toast.success("Video updated");
    } catch (err) {
      toast.error(err?.message || "Update failed");
    } finally {
      setSavingVid(false);
    }
  };

  const handleUpdateAccount = async (e) => {
    e.preventDefault();
    try {
      const res = await authApi.updateAccountDetails({ fullName, email });
      dispatch(updateUserData(res.data));
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err?.message || "Update failed");
    }
  };

  const handleImageUpload = async (type, file) => {
    if (!file) return;
    const fd = new FormData();
    fd.append(type, file);
    try {
      const res =
        type === "avatar" ? await authApi.updateAvatar(fd) : await authApi.updateCoverImage(fd);
      dispatch(updateUserData(res.data));
      toast.success(`${type === "avatar" ? "Avatar" : "Cover image"} updated`);
    } catch (err) {
      toast.error(err?.message || "Upload failed");
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) return;
    try {
      await authApi.changePassword({ oldPassword, newPassword });
      setOldPassword("");
      setNewPassword("");
      toast.success("Password changed");
    } catch (err) {
      toast.error(err?.message || "Password change failed");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="py-16 text-center text-sm text-zinc-400">
        Please <Link to="/login" className="text-red-400 underline">login</Link> to access Studio Dashboard.
      </div>
    );
  }

  if (loading) return <Loader />;

  const statCards = [
    { label: "Total Subscribers", value: stats?.totalSubscribers || 0, icon: Users },
    { label: "Total Views", value: stats?.totalViews || 0, icon: Eye },
    { label: "Total Videos", value: stats?.totalVideos || 0, icon: Video },
    { label: "Total Likes", value: stats?.totalLikes || 0, icon: Heart },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <h1 className="text-lg font-semibold text-white">Creator Studio & Account</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border border-[#272727] bg-[#181818] p-4 flex items-center justify-between"
          >
            <div>
              <p className="text-xs text-zinc-400">{label}</p>
              <p className="text-2xl font-bold text-white mt-1">{value}</p>
            </div>
            <Icon className="h-5 w-5 text-zinc-500" />
          </div>
        ))}
      </div>

      {/* Videos Management Table */}
      <div className="rounded-xl border border-[#272727] bg-[#181818] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#272727]">
          <h2 className="text-sm font-semibold text-white">Your Videos ({videos.length})</h2>
        </div>

        {videos.length === 0 ? (
          <p className="p-6 text-sm text-zinc-500">No videos uploaded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#272727] text-xs text-zinc-400 uppercase">
                <tr>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Video</th>
                  <th className="px-4 py-3">Views</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#222222]">
                {videos.map((v) => (
                  <tr key={v._id}>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleTogglePublish(v._id)}
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          v.isPublished
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-zinc-700/40 text-zinc-400"
                        }`}
                      >
                        {v.isPublished ? "Published" : "Unpublished"}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <Link to={`/watch/${v._id}`} className="font-medium text-white hover:underline">
                        {v.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-zinc-400">{v.views}</td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button
                        onClick={() => openEditVideo(v)}
                        className="p-1.5 text-zinc-400 hover:text-white rounded hover:bg-[#272727]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteVideo(v._id)}
                        className="p-1.5 text-zinc-400 hover:text-red-400 rounded hover:bg-[#272727]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Account & Password Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form
          onSubmit={handleUpdateAccount}
          className="rounded-xl border border-[#272727] bg-[#181818] p-5 space-y-4"
        >
          <h2 className="text-sm font-semibold text-white">Profile Settings</h2>
          <Input label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Update Avatar</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload("avatar", e.target.files?.[0])}
                className="text-xs text-zinc-400 w-full"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Update Cover</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload("coverImage", e.target.files?.[0])}
                className="text-xs text-zinc-400 w-full"
              />
            </div>
          </div>

          <Button type="submit" size="sm">
            Save Profile
          </Button>
        </form>

        <form
          onSubmit={handleChangePassword}
          className="rounded-xl border border-[#272727] bg-[#181818] p-5 space-y-4"
        >
          <h2 className="text-sm font-semibold text-white">Change Password</h2>
          <Input
            label="Current Password"
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
          />
          <Input
            label="New Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <Button type="submit" variant="secondary" size="sm">
            Update Password
          </Button>
        </form>
      </div>

      {/* Edit Video Modal */}
      <Modal
        isOpen={Boolean(editingVideo)}
        onClose={() => setEditingVideo(null)}
        title="Edit Video Details"
      >
        <form onSubmit={handleSaveVideo} className="space-y-4">
          <Input label="Title" value={vidTitle} onChange={(e) => setVidTitle(e.target.value)} />
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5 uppercase">
              Description
            </label>
            <textarea
              rows={3}
              value={vidDesc}
              onChange={(e) => setVidDesc(e.target.value)}
              className="w-full px-3.5 py-2 bg-[#121212] border border-[#333333] rounded-xl text-white text-sm outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5 uppercase">
              Replace Thumbnail (optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setVidThumb(e.target.files?.[0] || null)}
              className="text-xs text-zinc-400"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setEditingVideo(null)}>
              Cancel
            </Button>
            <Button type="submit" loading={savingVid}>
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Dashboard;
