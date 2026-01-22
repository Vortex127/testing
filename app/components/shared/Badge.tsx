import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "status" | "discount" | "custom";
  status?: "active" | "inactive";
  themeColor?: string;
  className?: string;
}

export default function Badge({
  children,
  variant = "custom",
  status,
  themeColor,
  className = "",
}: BadgeProps) {
  const baseStyles = "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium";

  const variantStyles = {
    status: status === "active" 
      ? "bg-emerald-100 text-emerald-800" 
      : "bg-gray-100 text-gray-800",
    discount: "bg-amber-100 text-amber-800 font-bold",
    custom: themeColor 
      ? "text-white" 
      : "bg-blue-100 text-blue-800",
  };

  const customStyle = themeColor && variant === "custom"
    ? { backgroundColor: themeColor, color: "white" }
    : {};

  return (
    <span
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      style={themeColor && variant === "custom" ? customStyle : undefined}
    >
      {children}
    </span>
  );
}
