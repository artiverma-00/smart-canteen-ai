import React from "react";

function Loader({ label = "Loading...", size = "md" }) {
  const sizes = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-8 w-8"
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="relative inline-flex items-center justify-center">
        {/* Outer rotating ring */}
        <div className={`${sizes[size]} animate-rotate-icon rounded-full border-2 border-indigo-200 border-t-indigo-600`} />
        
        {/* Inner pulsing dot */}
        <div className="absolute h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
      </div>
      
      {label && (
        <p className="animate-fade-in text-sm font-medium text-gray-600">{label}</p>
      )}
    </div>
  );
}

export default Loader;
