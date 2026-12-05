import axiosInstance from "./axiosInstance";

export const tweetApi = {
  // Get all tweets feed (paginated)
  getAllTweets: async (params = {}) => {
    return await axiosInstance.get("/tweets", { params });
  },

  // Get tweets created by a specific user
  getUserTweets: async (userId) => {
    return await axiosInstance.get(`/tweets/user/${userId}`);
  },

  // Create a new tweet
  createTweet: async (content) => {
    return await axiosInstance.post("/tweets", { content });
  },

  // Update a tweet
  updateTweet: async (tweetId, content) => {
    return await axiosInstance.patch(`/tweets/${tweetId}`, { content });
  },

  // Delete a tweet
  deleteTweet: async (tweetId) => {
    return await axiosInstance.delete(`/tweets/${tweetId}`);
  },
};

export default tweetApi;
