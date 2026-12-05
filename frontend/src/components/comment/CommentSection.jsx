import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import commentApi from "../../api/comment.api";
import Button from "../common/Button";
import CommentItem from "./CommentItem";

export const CommentSection = ({ videoId, tweetId }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [comments, setComments] = useState([]);
  const [totalDocs, setTotalDocs] = useState(0);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const targetId = videoId || tweetId;
  const isTweet = Boolean(tweetId);

  useEffect(() => {
    if (!targetId) return;
    const loadComments = async () => {
      setLoading(true);
      try {
        const res = isTweet
          ? await commentApi.getTweetComments(targetId, { page: 1, limit: 30 })
          : await commentApi.getVideoComments(targetId, { page: 1, limit: 30 });
        setComments(res?.data?.docs || []);
        setTotalDocs(res?.data?.totalDocs || 0);
      } catch {
        setComments([]);
      } finally {
        setLoading(false);
      }
    };
    loadComments();
  }, [targetId, isTweet]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return toast.error("Login to comment");
    if (!content.trim()) return;

    setSubmitting(true);
    try {
      const res = isTweet
        ? await commentApi.addTweetComment(targetId, content.trim())
        : await commentApi.addComment(targetId, content.trim());
      setComments((prev) => [{ ...res.data, likesCount: 0, isLiked: false }, ...prev]);
      setTotalDocs((c) => c + 1);
      setContent("");
    } catch (err) {
      toast.error(err?.message || "Failed to post comment");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h3 className="text-sm font-semibold text-white mb-3">
        {totalDocs} Comment{totalDocs !== 1 ? "s" : ""}
      </h3>

      <form onSubmit={handleAdd} className="flex gap-2 mb-4">
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={isAuthenticated ? "Add a comment..." : "Login to comment"}
          disabled={!isAuthenticated || submitting}
          className="flex-1 rounded-full border border-[#272727] bg-[#181818] px-4 py-2 text-sm text-white placeholder-zinc-500 outline-none focus:border-zinc-500 disabled:opacity-50"
        />
        <Button type="submit" size="sm" loading={submitting} disabled={!isAuthenticated || !content.trim()}>
          Post
        </Button>
      </form>

      {loading ? (
        <p className="text-xs text-zinc-500 py-4">Loading comments...</p>
      ) : comments.length === 0 ? (
        <p className="text-xs text-zinc-500 py-4">No comments yet.</p>
      ) : (
        <div>
          {comments.map((c) => (
            <CommentItem
              key={c._id}
              comment={c}
              onDeleted={(id) => {
                setComments((prev) => prev.filter((item) => item._id !== id));
                setTotalDocs((n) => Math.max(0, n - 1));
              }}
              onUpdated={(updated) =>
                setComments((prev) =>
                  prev.map((item) => (item._id === updated._id ? { ...item, ...updated } : item))
                )
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentSection;
