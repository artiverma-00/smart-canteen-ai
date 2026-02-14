import React, { useState } from "react";

function Topbar({ onToggleSidebar, onToggleMobile }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-gradient-to-r from-white to-gray-50 shadow-sm backdrop-blur-sm animate-slide-in-down">
      <div className="flex items-center justify-between px-4 py-4 lg:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMobile}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 transition-all duration-200 hover:bg-gray-100 active:scale-95 lg:hidden"
          >
            ☰ Menu
          </button>
          <button
            type="button"
            onClick={onToggleSidebar}
            className="hidden rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 transition-all duration-200 hover:bg-gray-100 active:scale-95 lg:block"
          >
            📍 Collapse
          </button>
          <h2 className="text-sm font-bold text-gray-900 md:text-base bg-gradient-to-r from-indigo-600 to-indigo-500 bg-clip-text text-transparent">
            🍱 Smart Canteen AI
          </h2>
        </div>

        <div className="relative">
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-700 transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-50 active:scale-95"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 text-white font-semibold text-xs shadow-md">
              AV
            </span>
            <span>Admin</span>
            <span className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>▼</span>
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-40 rounded-xl border border-gray-100 bg-white p-2 shadow-lg animate-slide-in-up">
              <button type="button" className="block w-full rounded-lg px-3 py-2 text-left text-sm transition-all duration-200 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95">
                👤 Profile
              </button>
              <button type="button" className="block w-full rounded-lg px-3 py-2 text-left text-sm transition-all duration-200 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95">
                ⚙️ Settings
              </button>
              <button type="button" className="block w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 transition-all duration-200 hover:bg-red-50 active:scale-95">
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Topbar;
