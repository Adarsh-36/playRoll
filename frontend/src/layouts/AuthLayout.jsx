import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0F0F0F] px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">
            play<span className="text-red-500">Roll</span>
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            Share videos. Share thoughts.
          </p>
        </div>

        {/* Auth form card */}
        <div className="rounded-xl border border-[#272727] bg-[#181818] p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
