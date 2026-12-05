import { useState } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import tweetApi from "../../api/tweet.api";
import Button from "../common/Button";

export const TweetComposer = ({ onCreated }) => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [content, setContent] = useState("");
  const [posting, setPosting] = useState(false);

  if (!isAuthenticated) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setPosting(true);
    try {
      const res = await tweetApi.createTweet(content.trim());
      onCreated?.({
        ...res.data,
        likesCount: 0,
        commentsCount: 0,
        isLiked: false,
      });
      setContent("");
      toast.success("Post published");
    } catch (err) {
      toast.error(err?.message || "Failed to post");
    } finally {
      setPosting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-[#272727] bg-[#181818] p-4 mb-5"
    >
      <div className="flex gap-3">
        <img
          src={user?.avatar}
          alt={user?.username}
          className="h-9 w-9 rounded-full object-cover bg-[#272727] shrink-0"
        />
        <div className="flex-1">
          <textarea
            rows={2}
            maxLength={280}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share a quick thought..."
            className="w-full resize-none bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
          />
          <div className="mt-2 flex items-center justify-between border-t border-[#272727] pt-2.5">
            <span className="text-xs text-zinc-500">{content.length}/280</span>
            <Button
              type="submit"
              variant="twitter"
              size="sm"
              loading={posting}
              disabled={!content.trim()}
            >
              Post
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default TweetComposer;
