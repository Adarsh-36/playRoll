import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Heart, MessageSquare, Pencil, Trash2, Check, X } from "lucide-react";
import toast from "react-hot-toast";
import tweetApi from "../../api/tweet.api";
import likeApi from "../../api/like.api";
import { timeAgo } from "../../utils/formatters";
import CommentSection from "../comment/CommentSection";

export const TweetCard = ({ tweet, onDeleted, onUpdated }) => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [isLiked, setIsLiked] = useState(Boolean(tweet.isLiked));
  const [likesCount, setLikesCount] = useState(tweet.likesCount || 0);
  const [showComments, setShowComments] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(tweet.content);

  const isOwner = user?._id && tweet.owner?._id === user._id;

  const handleToggleLike = async () => {
    if (!isAuthenticated) return toast.error("Login to like posts");
    const prev = isLiked;
    setIsLiked(!prev);
    setLikesCount((c) => (prev ? c - 1 : c + 1));
    try {
      await likeApi.toggleTweetLike(tweet._id);
    } catch {
      setIsLiked(prev);
      setLikesCount((c) => (prev ? c + 1 : c - 1));
    }
  };

  const handleSave = async () => {
    if (!draft.trim()) return;
    try {
      const res = await tweetApi.updateTweet(tweet._id, draft.trim());
      onUpdated?.(res.data);
      setEditing(false);
      toast.success("Updated");
    } catch (err) {
      toast.error(err?.message || "Update failed");
    }
  };

  const handleDelete = async () => {
    try {
      await tweetApi.deleteTweet(tweet._id);
      onDeleted?.(tweet._id);
      toast.success("Post deleted");
    } catch (err) {
      toast.error(err?.message || "Delete failed");
    }
  };

  return (
    <div className="rounded-xl border border-[#272727] bg-[#181818] p-4">
      <div className="flex gap-3">
        <Link to={`/c/${tweet.owner?.username}`} className="shrink-0">
          <img
            src={tweet.owner?.avatar}
            alt={tweet.owner?.username}
            className="h-9 w-9 rounded-full object-cover bg-[#272727]"
          />
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 truncate">
              <Link
                to={`/c/${tweet.owner?.username}`}
                className="text-sm font-semibold text-white hover:underline truncate"
              >
                {tweet.owner?.fullName}
              </Link>
              <span className="text-xs text-zinc-500 truncate">
                @{tweet.owner?.username} · {timeAgo(tweet.createdAt)}
              </span>
            </div>

            {isOwner && !editing && (
              <div className="flex items-center gap-1 text-zinc-400">
                <button
                  onClick={() => setEditing(true)}
                  className="p-1 rounded hover:bg-[#272727] hover:text-white"
                  title="Edit"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={handleDelete}
                  className="p-1 rounded hover:bg-[#272727] hover:text-red-400"
                  title="Delete"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {editing ? (
            <div className="mt-2 space-y-2">
              <textarea
                rows={2}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="w-full rounded-lg border border-[#333333] bg-[#121212] p-2 text-sm text-white outline-none"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-1 rounded bg-emerald-600/20 px-2.5 py-1 text-xs text-emerald-400"
                >
                  <Check className="h-3.5 w-3.5" /> Save
                </button>
                <button
                  onClick={() => {
                    setEditing(false);
                    setDraft(tweet.content);
                  }}
                  className="flex items-center gap-1 rounded bg-[#272727] px-2.5 py-1 text-xs text-zinc-300"
                >
                  <X className="h-3.5 w-3.5" /> Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-1.5 text-sm text-zinc-200 whitespace-pre-line break-words">
              {tweet.content}
            </p>
          )}

          <div className="mt-3 flex items-center gap-5 text-xs text-zinc-400">
            <button
              onClick={handleToggleLike}
              className={`flex items-center gap-1.5 hover:text-red-400 ${
                isLiked ? "text-red-500" : ""
              }`}
            >
              <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
              <span>{likesCount}</span>
            </button>

            <button
              onClick={() => setShowComments((s) => !s)}
              className="flex items-center gap-1.5 hover:text-sky-400"
            >
              <MessageSquare className="h-4 w-4" />
              <span>{tweet.commentsCount || 0}</span>
            </button>
          </div>

          {showComments && (
            <div className="mt-3 border-t border-[#272727] pt-3">
              <CommentSection tweetId={tweet._id} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TweetCard;
