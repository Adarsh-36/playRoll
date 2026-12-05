import { useState } from "react";
import toast from "react-hot-toast";
import Modal from "../common/Modal";
import Input from "../common/Input";
import Button from "../common/Button";
import videoApi from "../../api/video.api";

export const UploadVideoModal = ({ isOpen, onClose, onSuccess }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setVideoFile(null);
    setThumbnail(null);
    setProgress(0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !videoFile || !thumbnail) {
      toast.error("All fields, video file, and thumbnail are required");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("description", description.trim());
    formData.append("videoFile", videoFile);
    formData.append("thumbnail", thumbnail);

    setUploading(true);
    setProgress(0);
    try {
      await videoApi.publishVideo(formData, (pct) => setProgress(pct));
      toast.success("Video published!");
      resetForm();
      onSuccess?.();
      onClose();
    } catch (error) {
      toast.error(error?.message || "Failed to publish video");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={uploading ? () => {} : onClose} title="Publish Video">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          placeholder="Video title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={uploading}
        />

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5 uppercase tracking-wide">
            Description
          </label>
          <textarea
            rows={3}
            placeholder="Describe your video..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={uploading}
            className="w-full px-3.5 py-2 bg-[#121212] border border-[#333333] rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5 uppercase tracking-wide">
              Video File *
            </label>
            <input
              type="file"
              accept="video/*"
              disabled={uploading}
              onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
              className="block w-full text-xs text-zinc-400 file:mr-3 file:rounded-full file:border-0 file:bg-[#272727] file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-[#383838]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5 uppercase tracking-wide">
              Thumbnail *
            </label>
            <input
              type="file"
              accept="image/*"
              disabled={uploading}
              onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
              className="block w-full text-xs text-zinc-400 file:mr-3 file:rounded-full file:border-0 file:bg-[#272727] file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-[#383838]"
            />
          </div>
        </div>

        {uploading && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-zinc-400">
              <span>{progress < 100 ? "Uploading..." : "Processing on Cloudinary..."}</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#272727] overflow-hidden">
              <div
                className="h-full bg-red-500 transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose} disabled={uploading}>
            Cancel
          </Button>
          <Button type="submit" loading={uploading}>
            Publish
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default UploadVideoModal;
