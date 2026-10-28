import axiosInstance from "./axiosInstance";

export const authApi = {
  // Register a new account (accepts FormData with avatar & coverImage)
  register: async (formData) => {
    return await axiosInstance.post("/users/register", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // Login with username/email and password
  login: async (credentials) => {
    return await axiosInstance.post("/users/login", credentials);
  },

  // Logout current session
  logout: async () => {
    return await axiosInstance.post("/users/logout");
  },

  // Refresh access & refresh tokens
  refreshToken: async () => {
    return await axiosInstance.post("/users/refresh-token");
  },

  // Fetch current authenticated user
  getCurrentUser: async () => {
    return await axiosInstance.get("/users/current-user");
  },

  // Change current password
  changePassword: async (data) => {
    return await axiosInstance.post("/users/change-password", data);
  },

  // Update account details (name, email)
  updateAccountDetails: async (data) => {
    return await axiosInstance.patch("/users/update-account", data);
  },

  // Update user avatar image (FormData)
  updateAvatar: async (formData) => {
    return await axiosInstance.patch("/users/update-avatar", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // Update user cover image (FormData)
  updateCoverImage: async (formData) => {
    return await axiosInstance.patch("/users/update-cover-image", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // Fetch a user's channel profile
  getChannelProfile: async (username) => {
    return await axiosInstance.get(`/users/c/${username}`);
  },

  // Fetch user's watch history
  getWatchHistory: async () => {
    return await axiosInstance.get("/users/history");
  },
};

export default authApi;
