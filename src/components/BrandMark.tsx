import React from "react";

export function BrandMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18.5" stroke="#B48A3E" strokeWidth="1.2" opacity="0.6" />
      <path
        d="M20 7.5C21.8 11.4 24.5 14.2 24.5 18.2C24.5 21.1 22.5 23.2 20 23.2C17.5 23.2 15.5 21.1 15.5 18.2C15.5 14.2 18.2 11.4 20 7.5Z"
        fill="#C56B1F"
      />
      <path
        d="M20 12.2C20.9 14.5 22.1 16 22.1 18.1C22.1 19.6 21.1 20.6 20 20.6C18.9 20.6 17.9 19.6 17.9 18.1C17.9 16 19.1 14.5 20 12.2Z"
        fill="#FAF6F0"
        opacity="0.88"
      />
      <path
        d="M10.5 25.5C13.8 29 26.2 29 29.5 25.5C27.2 24.2 23.9 23.8 20 23.8C16.1 23.8 12.8 24.2 10.5 25.5Z"
        fill="#9B2C25"
      />
      <path
        d="M14 30.8H26"
        stroke="#B48A3E"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
