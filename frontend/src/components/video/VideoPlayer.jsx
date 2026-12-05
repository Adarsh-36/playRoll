const VideoPlayer = ({ src, poster }) => {
  return (
    <video
      src={src}
      poster={poster}
      controls
      autoPlay
      className="w-full aspect-video rounded-xl bg-black"
    />
  );
};

export default VideoPlayer;
