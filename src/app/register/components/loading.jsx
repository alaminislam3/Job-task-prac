import React from "react";
import { FaSpinner } from "react-icons/fa";

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-gray-900 via-black to-gray-800">
      <div className="flex flex-col items-center space-y-4">
        <FaSpinner className="animate-spin text-white text-6xl" />
        <p className="text-white text-lg font-semibold tracking-widest animate-pulse">
          Loading, please wait...
        </p>
      </div>
    </div>
  );
}
