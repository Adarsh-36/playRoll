import axiosInstance from "./axiosInstance";

export const dashboardApi = {
  getChannelStats: async () => await axiosInstance.get("/dashboard/stats"),
  getChannelVideos: async () => await axiosInstance.get("/dashboard/videos"),
};

export default dashboardApi;
