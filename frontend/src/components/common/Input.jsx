import React from "react";

export const Input = ({
  label,
  error,
  type = "text",
  id,
  className = "",
  ...props
}) => {
  const inputId = id || props.name;

  return (
    <div className="w-full text-left">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-zinc-300 mb-1.5 uppercase tracking-wide"
        >
          {label}
        </label>
      )}
      <input
        type={type}
        id={inputId}
        className={`w-full px-3.5 py-2.5 bg-[#181818] border border-[#333333] rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors text-sm ${
          error ? "border-red-500" : ""
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
};

export default Input;
