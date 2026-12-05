import axiosInstance from "./axiosInstance";

export const commentApi = {
  // Get comments for a video
  getVideoComments: async (videoId, params = {}) => {
    return await axiosInstance.get(`/comments/${videoId}`, { params });
  },

  // Add comment to a video
  addComment: async (videoId, content) => {
    return await axiosInstance.post(`/comments/${videoId}`, { content });
  },

  // Get comments for a tweet
  getTweetComments: async (tweetId, params = {}) => {
    return await axiosInstance.get(`/comments/t/${tweetId}`, { params });
  },

  // Add comment to a tweet
  addTweetComment: async (tweetId, content) => {
    return await axiosInstance.post(`/comments/t/${tweetId}`, { content });
  },

  // Update a comment
  updateComment: async (commentId, content) => {
    return await axiosInstance.patch(`/comments/c/${commentId}`, { content });
  },

  // Delete a comment
  deleteComment: async (commentId) => {
    return await axiosInstance.delete(`/comments/c/${commentId}`);
  },
};

export default commentApi;
