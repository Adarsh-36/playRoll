import React from "react";
import { Loader2 } from "lucide-react";

export const Button = ({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  onClick,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0F0F0F] disabled:opacity-50 disabled:cursor-not-allowed";

  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-2.5 text-base",
  };

  const variantStyles = {
    primary:
      "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500 shadow-sm",
    twitter:
      "bg-[#1DA1F2] hover:bg-[#1a91da] text-white focus:ring-[#1DA1F2] shadow-sm",
    secondary:
      "bg-[#272727] hover:bg-[#3F3F3F] text-white focus:ring-zinc-600",
    outline:
      "border border-[#3F3F3F] hover:bg-[#272727] text-white focus:ring-zinc-500",
    ghost: "text-zinc-300 hover:text-white hover:bg-[#272727]",
    danger:
      "bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {children}
    </button>
  );
};

export default Button;
