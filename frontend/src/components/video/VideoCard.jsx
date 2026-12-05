import { Link } from "react-router-dom";
import { formatViews, formatDuration, timeAgo } from "../../utils/formatters";

export const VideoCard = ({ video }) => {
  if (!video) return null;

  const { _id, title, thumbnail, duration, views, createdAt, owner } = video;

  return (
    <Link
      to={`/watch/${_id}`}
      className="block rounded-lg hover:bg-[#1A1A1A] transition-colors p-2 group"
    >
      {/* Thumbnail */}
      <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-[#272727]">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Duration badge */}
        {duration != null && (
          <span className="absolute bottom-1.5 right-1.5 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
            {formatDuration(duration)}
          </span>
        )}
      </div>

      {/* Info section */}
      <div className="flex gap-3 mt-3">
        {/* Owner avatar */}
        <Link
          to={`/c/${owner?.username}`}
          onClick={(e) => e.stopPropagation()}
          className="flex-shrink-0"
        >
          <img
            src={owner?.avatar}
            alt={owner?.fullName || owner?.username}
            className="w-8 h-8 rounded-full object-cover bg-[#272727]"
          />
        </Link>

        {/* Text info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-white line-clamp-2 leading-5">
            {title}
          </h3>
          <Link
            to={`/c/${owner?.username}`}
            onClick={(e) => e.stopPropagation()}
            className="text-xs text-zinc-400 hover:text-zinc-200 transition-colors mt-1 block"
          >
            {owner?.fullName || owner?.username}
          </Link>
          <p className="text-xs text-zinc-500 mt-0.5">
            {formatViews(views)} • {timeAgo(createdAt)}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;
