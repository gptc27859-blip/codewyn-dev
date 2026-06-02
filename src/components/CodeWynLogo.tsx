import React from "react";

interface CodeWynLogoProps {
  className?: string;
  size?: number;
  animated?: boolean;
}

export default function CodeWynLogo({ className = "", size = 48, animated = true }: CodeWynLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${animated ? "hover:scale-105 transition-transform duration-300" : ""}`}
    >
      {/* Hexagon with dynamic gap for the star */}
      <path
        d="M 40,14 L 17,27.3 L 17,72.7 L 50,91.7 L 83,72.7 L 83,38.5"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? "animate-[dash_3s_ease-in-out_infinite] [stroke-dasharray:350] [stroke-dashoffset:0]" : ""}
      />
      
      {/* Sparkle yellow star at top right gap */}
      <path
        d="M 78,20 C 78,25 74,27 70,27 C 74,27 78,29 78,34 C 78,29 82,27 86,27 C 82,27 78,25 78,20 Z"
        fill="#F4B41A"
        className={animated ? "animate-pulse" : ""}
      />
      
      {/* Code Angled Brackets: < and > */}
      <path
        d="M 40,40 L 30,50 L 40,60"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 60,40 L 70,50 L 60,60"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Central Yellow/Orange Code Slash: / */}
      <line
        x1="45"
        y1="64"
        x2="55"
        y2="36"
        stroke="#F4B41A"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}
