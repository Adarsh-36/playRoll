import TweetCard from "./TweetCard";
import { Loader } from "../common/Loader";

export const TweetList = ({ tweets = [], loading = false, onDeleted, onUpdated }) => {
  if (loading) return <Loader />;

  if (!tweets.length) {
    return (
      <div className="rounded-xl border border-[#272727] bg-[#181818] py-12 text-center text-sm text-zinc-500">
        No posts yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tweets.map((tweet) => (
        <TweetCard
          key={tweet._id}
          tweet={tweet}
          onDeleted={onDeleted}
          onUpdated={onUpdated}
        />
      ))}
    </div>
  );
};

export default TweetList;
