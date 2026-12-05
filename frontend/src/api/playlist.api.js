import axiosInstance from "./axiosInstance";

export const playlistApi = {
  createPlaylist: async (data) => await axiosInstance.post("/playlists", data),
  getUserPlaylists: async (userId) => await axiosInstance.get(`/playlists/user/${userId}`),
  getPlaylistById: async (playlistId) => await axiosInstance.get(`/playlists/${playlistId}`),
  addVideoToPlaylist: async (videoId, playlistId) =>
    await axiosInstance.patch(`/playlists/add/${videoId}/${playlistId}`),
  removeVideoFromPlaylist: async (videoId, playlistId) =>
    await axiosInstance.patch(`/playlists/remove/${videoId}/${playlistId}`),
  deletePlaylist: async (playlistId) => await axiosInstance.delete(`/playlists/${playlistId}`),
  updatePlaylist: async (playlistId, data) =>
    await axiosInstance.patch(`/playlists/${playlistId}`, data),
};

export default playlistApi;
