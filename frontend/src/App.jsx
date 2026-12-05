import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setUser, logout, setLoading } from "./store/authSlice.js";
import authApi from "./api/auth.api.js";
import { FullPageLoader } from "./components/common/Loader.jsx";

// Layouts
import RootLayout from "./layouts/RootLayout.jsx";
import AuthLayout from "./layouts/AuthLayout.jsx";

// Pages
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Tweets from "./pages/Tweets.jsx";
import WatchVideo from "./pages/WatchVideo.jsx";
import Channel from "./pages/Channel.jsx";
import History from "./pages/History.jsx";
import LikedVideos from "./pages/LikedVideos.jsx";
import Playlists from "./pages/Playlists.jsx";
import PlaylistDetail from "./pages/PlaylistDetail.jsx";
import Dashboard from "./pages/Dashboard.jsx";

function App() {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  useEffect(() => {
    const checkCurrentUser = async () => {
      try {
        const response = await authApi.getCurrentUser();
        if (response?.data) {
          dispatch(setUser(response.data));
        } else {
          dispatch(setLoading(false));
        }
      } catch (error) {
        dispatch(logout());
      }
    };

    checkCurrentUser();

    const handleAuthLogout = () => {
      dispatch(logout());
    };

    window.addEventListener("auth:logout", handleAuthLogout);
    return () => {
      window.removeEventListener("auth:logout", handleAuthLogout);
    };
  }, [dispatch]);

  if (loading) {
    return <FullPageLoader />;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Auth routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Main app routes */}
        <Route element={<RootLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/tweets" element={<Tweets />} />
          <Route path="/watch/:videoId" element={<WatchVideo />} />
          <Route path="/c/:username" element={<Channel />} />
          <Route path="/history" element={<History />} />
          <Route path="/liked-videos" element={<LikedVideos />} />
          <Route path="/playlists" element={<Playlists />} />
          <Route path="/playlist/:playlistId" element={<PlaylistDetail />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
