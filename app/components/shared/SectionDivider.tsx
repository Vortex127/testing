import React from "react";

interface SectionDividerProps {
  themeColor?: string;
  variant?: "wave" | "simple";
}

export default function SectionDivider({
  themeColor = "#2563EB",
  variant = "wave",
}: SectionDividerProps) {
  if (variant === "simple") {
    return (
      <div className="w-full h-1 rounded-full" style={{ backgroundColor: themeColor }} />
    );
  }

  return (
    <div className="w-full overflow-hidden" style={{ height: "60px" }}>
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="w-full h-full"
        style={{ transform: "scaleX(-1)" }}
      >
        <path
          d="M0,0 C150,80 350,80 600,50 C850,20 1050,20 1200,50 L1200,120 L0,120 Z"
          fill={themeColor}
          opacity="0.1"
        />
        <path
          d="M0,20 C150,100 350,100 600,70 C850,40 1050,40 1200,70 L1200,120 L0,120 Z"
          fill={themeColor}
          opacity="0.05"
        />
      </svg>
    </div>
  );
}
