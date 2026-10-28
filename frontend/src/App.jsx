import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser, logout, setLoading } from "./store/authSlice.js";
import authApi from "./api/auth.api.js";

function App() {
  const dispatch = useDispatch();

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

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white">
      {/* Route definitions and layouts will be mounted here */}
    </div>
  );
}

export default App;
