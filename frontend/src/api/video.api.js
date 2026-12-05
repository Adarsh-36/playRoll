import axiosInstance from "./axiosInstance";

export const videoApi = {
  // Get all videos with search, sort, and pagination
  getAllVideos: async (params = {}) => {
    return await axiosInstance.get("/videos", { params });
  },

  // Get a single video by ID
  getVideoById: async (videoId) => {
    return await axiosInstance.get(`/videos/${videoId}`);
  },

  // Publish a new video (accepts FormData with videoFile & thumbnail)
  publishVideo: async (formData, onProgress) => {
    return await axiosInstance.post("/videos", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onProgress(percent);
        }
      },
    });
  },

  // Update video details (title, description, optional thumbnail)
  updateVideo: async (videoId, formData) => {
    return await axiosInstance.patch(`/videos/${videoId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // Delete a video
  deleteVideo: async (videoId) => {
    return await axiosInstance.delete(`/videos/${videoId}`);
  },

  // Toggle video publish status
  togglePublishStatus: async (videoId) => {
    return await axiosInstance.patch(`/videos/toggle/publish/${videoId}`);
  },
};

export default videoApi;
