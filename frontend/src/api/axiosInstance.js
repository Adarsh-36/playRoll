import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor for automatic error extraction & token refresh
axiosInstance.interceptors.response.use(
  (response) => {
    // Return data directly for cleaner component consumption
    return response.data;
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle token expiration (401)
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/users/refresh-token") &&
      !originalRequest.url?.includes("/users/login")
    ) {
      originalRequest._retry = true;
      try {
        // Attempt silent token refresh
        await axios.post(
          `${API_BASE_URL}/users/refresh-token`,
          {},
          { withCredentials: true }
        );
        // Retry the original request with renewed cookie
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // Refresh token failed/expired - trigger logout or redirect
        window.dispatchEvent(new Event("auth:logout"));
        return Promise.reject(refreshError);
      }
    }

    // Standardize error message for clean toast/UI consumption
    const customError = {
      status: error.response?.status || 500,
      message:
        error.response?.data?.message ||
        error.message ||
        "Something went wrong, please try again.",
      errors: error.response?.data?.errors || [],
    };

    return Promise.reject(customError);
  }
);

export default axiosInstance;
