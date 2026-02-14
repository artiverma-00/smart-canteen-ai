import React from "react";

function Modal({ open, title, onClose, children }) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm px-4 animate-fade-in">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl animate-slide-in-up overflow-hidden">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-4">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg text-gray-500 transition-all duration-200 hover:text-gray-700 hover:bg-gray-100 p-1 active:scale-95"
          >
            ✕
          </button>
        </div>
        
        {/* Content */}
        <div className="max-h-96 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;
