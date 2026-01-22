"use client";

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  themeColor?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  loading = false,
  themeColor,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variantStyles = {
    primary: themeColor
      ? `text-white hover:opacity-90 shadow-soft hover:shadow-medium`
      : "bg-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-soft hover:shadow-medium",
    secondary: themeColor
      ? `text-gray-900 hover:opacity-90 shadow-soft`
      : "bg-gray-100 text-gray-900 hover:bg-gray-200 shadow-soft",
    outline: themeColor
      ? `bg-transparent border-2 hover:bg-opacity-5 shadow-soft`
      : "bg-transparent border-2 border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white shadow-soft",
  };

  const customStyle = themeColor
    ? {
        backgroundColor: variant === "primary" ? themeColor : variant === "secondary" ? `${themeColor}10` : "transparent",
        color: variant === "primary" ? "white" : themeColor,
        borderColor: variant === "outline" ? themeColor : "transparent",
      }
    : {};

  return (
    <button
      className={`magnetic-hover ${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      style={themeColor ? customStyle : undefined}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Loading...
        </>
      ) : (
        children
      )}
    </button>
  );
}
