import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Menu, Search, User, LogOut, Upload, Settings } from "lucide-react";
import toast from "react-hot-toast";
import authApi from "../../api/auth.api.js";
import { logout as logoutAction } from "../../store/authSlice.js";
import UploadVideoModal from "../video/UploadVideoModal.jsx";

export function Navbar({ onMenuToggle }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [searchQuery, setSearchQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/?search=${encodeURIComponent(trimmed)}` : "/");
  };

  const handleLogout = async () => {
    try {
      await authApi.logout();
      dispatch(logoutAction());
      toast.success("Logged out");
      navigate("/login");
    } catch {
      toast.error("Logout failed");
    }
    setDropdownOpen(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-[#272727] bg-[#0F0F0F] px-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuToggle}
            className="rounded-full p-2 hover:bg-[#272727]"
            aria-label="Toggle sidebar"
          >
            <Menu className="h-5 w-5 text-white" />
          </button>
          <Link to="/" className="text-xl font-bold tracking-tight text-white">
            play<span className="text-red-500">Roll</span>
          </Link>
        </div>

        <form onSubmit={handleSearch} className="mx-4 hidden max-w-md flex-1 sm:flex">
          <div className="flex w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search videos..."
              className="w-full rounded-l-full border border-[#272727] bg-[#181818] px-4 py-1.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-zinc-500"
            />
            <button
              type="submit"
              className="rounded-r-full border border-l-0 border-[#272727] bg-[#222222] px-4 hover:bg-[#2E2E2E]"
            >
              <Search className="h-4 w-4 text-zinc-300" />
            </button>
          </div>
        </form>

        <div className="flex items-center gap-2">
          {isAuthenticated && (
            <button
              onClick={() => setUploadOpen(true)}
              className="flex items-center gap-1.5 rounded-full border border-[#333333] bg-[#181818] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#272727]"
            >
              <Upload className="h-3.5 w-3.5 text-red-500" />
              <span>Upload</span>
            </button>
          )}

          {isAuthenticated && user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-[#333333] bg-[#272727]"
              >
                {user.avatar ? (
                  <img src={user.avatar} alt={user.username} className="h-full w-full object-cover" />
                ) : (
                  <User className="h-4 w-4 text-zinc-400" />
                )}
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 top-10 z-50 w-48 rounded-lg border border-[#272727] bg-[#181818] py-1 shadow-xl">
                  <div className="border-b border-[#272727] px-3.5 py-2">
                    <p className="truncate text-sm font-medium text-white">{user.fullName}</p>
                    <p className="truncate text-xs text-zinc-400">@{user.username}</p>
                  </div>
                  <Link
                    to={`/c/${user.username}`}
                    onClick={() => setDropdownOpen(false)}
                    className="flex w-full items-center gap-2 px-3.5 py-2 text-sm text-zinc-300 hover:bg-[#272727]"
                  >
                    <User className="h-4 w-4" />
                    My Channel
                  </Link>
                  <Link
                    to="/dashboard"
                    onClick={() => setDropdownOpen(false)}
                    className="flex w-full items-center gap-2 px-3.5 py-2 text-sm text-zinc-300 hover:bg-[#272727]"
                  >
                    <Settings className="h-4 w-4" />
                    Studio & Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-3.5 py-2 text-sm text-red-400 hover:bg-[#272727]"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="rounded-full border border-[#333333] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#181818]"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-red-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-red-700"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </nav>

      <UploadVideoModal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onSuccess={() => window.dispatchEvent(new Event("video:uploaded"))}
      />
    </>
  );
}

export default Navbar;
