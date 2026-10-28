import { useSelector, useDispatch } from "react-redux";
import { setUser, logout, setLoading } from "../store/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, loading, error } = useSelector(
    (state) => state.auth
  );

  return {
    user,
    isAuthenticated,
    loading,
    error,
    setUser: (userData) => dispatch(setUser(userData)),
    logout: () => dispatch(logout()),
    setLoading: (isLoading) => dispatch(setLoading(isLoading)),
  };
};

export default useAuth;
