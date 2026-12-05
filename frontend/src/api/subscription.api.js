import axiosInstance from "./axiosInstance";

export const subscriptionApi = {
  // Toggle subscription to a channel
  toggleSubscription: async (channelId) => {
    return await axiosInstance.post(`/subscriptions/c/${channelId}`);
  },

  // Get subscriber list of a channel
  getChannelSubscribers: async (channelId) => {
    return await axiosInstance.get(`/subscriptions/c/${channelId}`);
  },

  // Get list of channels a user has subscribed to
  getSubscribedChannels: async (subscriberId) => {
    return await axiosInstance.get(`/subscriptions/u/${subscriberId}`);
  },
};

export default subscriptionApi;
