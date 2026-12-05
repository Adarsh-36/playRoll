import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Heart, Pencil, Trash2, Check, X } from "lucide-react";
import toast from "react-hot-toast";
import commentApi from "../../api/comment.api";
import likeApi from "../../api/like.api";
import { timeAgo } from "../../utils/formatters";

export const CommentItem = ({ comment, onDeleted, onUpdated }) => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [isLiked, setIsLiked] = useState(Boolean(comment.isLiked));
  const [likesCount, setLikesCount] = useState(comment.likesCount || 0);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(comment.content);
  const [saving, setSaving] = useState(false);

  const isOwner = user?._id && comment.owner?._id === user._id;

  const handleToggleLike = async () => {
    if (!isAuthenticated) return toast.error("Login to like comments");
    const prevLiked = isLiked;
    setIsLiked(!prevLiked);
    setLikesCount((c) => (prevLiked ? c - 1 : c + 1));
    try {
      await likeApi.toggleCommentLike(comment._id);
    } catch {
      setIsLiked(prevLiked);
      setLikesCount((c) => (prevLiked ? c + 1 : c - 1));
    }
  };

  const handleSaveEdit = async () => {
    if (!draft.trim()) return;
    setSaving(true);
    try {
      const res = await commentApi.updateComment(comment._id, draft.trim());
      onUpdated?.(res.data);
      setEditing(false);
      toast.success("Comment updated");
    } catch (err) {
      toast.error(err?.message || "Failed to update");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await commentApi.deleteComment(comment._id);
      onDeleted?.(comment._id);
      toast.success("Comment deleted");
    } catch (err) {
      toast.error(err?.message || "Failed to delete");
    }
  };

  return (
    <div className="flex gap-3 py-3 border-b border-[#222222] last:border-none">
      <Link to={`/c/${comment.owner?.username}`} className="shrink-0">
        <img
          src={comment.owner?.avatar}
          alt={comment.owner?.username}
          className="h-8 w-8 rounded-full object-cover bg-[#272727]"
        />
      </Link>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 text-xs">
          <Link
            to={`/c/${comment.owner?.username}`}
            className="font-medium text-white hover:underline"
          >
            @{comment.owner?.username}
          </Link>
          <span className="text-zinc-500">{timeAgo(comment.createdAt)}</span>
        </div>

        {editing ? (
          <div className="mt-1.5 flex items-center gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="flex-1 rounded-lg border border-[#333333] bg-[#181818] px-3 py-1 text-sm text-white outline-none focus:border-zinc-500"
            />
            <button
              onClick={handleSaveEdit}
              disabled={saving}
              className="p-1 text-emerald-400 hover:bg-[#272727] rounded"
            >
              <Check className="h-4 w-4" />
            </button>
            <button
              onClick={() => {
                setEditing(false);
                setDraft(comment.content);
              }}
              className="p-1 text-zinc-400 hover:bg-[#272727] rounded"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <p className="mt-1 text-sm text-zinc-200 whitespace-pre-line break-words">
            {comment.content}
          </p>
        )}

        <div className="mt-1.5 flex items-center gap-4 text-xs text-zinc-400">
          <button
            onClick={handleToggleLike}
            className={`flex items-center gap-1 hover:text-white ${
              isLiked ? "text-red-500" : ""
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isLiked ? "fill-current" : ""}`} />
            <span>{likesCount}</span>
          </button>

          {isOwner && !editing && (
            <>
              <button
                onClick={() => setEditing(true)}
                className="flex items-center gap-1 hover:text-white"
              >
                <Pencil className="h-3 w-3" />
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="flex items-center gap-1 hover:text-red-400"
              >
                <Trash2 className="h-3 w-3" />
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommentItem;
