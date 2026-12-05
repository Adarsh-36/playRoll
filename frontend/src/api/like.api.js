import axiosInstance from "./axiosInstance";

export const likeApi = {
  // Toggle like on a video
  toggleVideoLike: async (videoId) => {
    return await axiosInstance.post(`/likes/toggle/v/${videoId}`);
  },

  // Toggle like on a tweet
  toggleTweetLike: async (tweetId) => {
    return await axiosInstance.post(`/likes/toggle/t/${tweetId}`);
  },

  // Toggle like on a comment
  toggleCommentLike: async (commentId) => {
    return await axiosInstance.post(`/likes/toggle/c/${commentId}`);
  },

  // Get all videos liked by authenticated user
  getLikedVideos: async () => {
    return await axiosInstance.get("/likes/videos");
  },
};

export default likeApi;
