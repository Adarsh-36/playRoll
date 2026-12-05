import { NavLink } from "react-router-dom";
import {
  Home,
  MessageSquare,
  ThumbsUp,
  History,
  ListVideo,
  BarChart3,
} from "lucide-react";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/tweets", label: "Tweets", icon: MessageSquare },
  { to: "/liked-videos", label: "Liked Videos", icon: ThumbsUp },
  { to: "/history", label: "History", icon: History },
  { to: "/playlists", label: "Playlists", icon: ListVideo },
  { to: "/dashboard", label: "Dashboard", icon: BarChart3 },
];

export function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-14 z-40 h-[calc(100vh-3.5rem)] w-60 border-r border-[#272727] bg-[#0F0F0F] transition-transform duration-200 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 ${!isOpen ? "lg:-translate-x-full" : ""}`}
      >
        <nav className="flex flex-col gap-1 p-2 pt-3">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => {
                // Close sidebar on mobile after clicking a link
                if (window.innerWidth < 1024) {
                  onClose();
                }
              }}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#272727] text-white"
                    : "text-gray-400 hover:bg-[#181818] hover:text-white"
                }`
              }
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
