import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/admin/dashboard", icon: "📊" },
  { label: "Orders", to: "/admin/orders", icon: "📦" },
  { label: "Menu", to: "/admin/menu", icon: "🍽️" },
  { label: "Inventory", to: "/admin/inventory", icon: "📦" },
  { label: "Analytics", to: "/admin/analytics", icon: "📈" },
  { label: "AI Optimization", to: "/admin/ai", icon: "🤖" },
  { label: "Users", to: "/admin/users", icon: "👥" }
];

function Sidebar({ collapsed, mobileOpen, onClose }) {
  const widthClass = collapsed ? "w-20" : "w-64";

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-gray-900/50 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={onClose}
          aria-label="Close sidebar"
        />
      )}
      <aside
        className={`fixed left-0 top-0 z-40 h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-2xl transition-all duration-300 ${widthClass} ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Header */}
        <div className="border-b border-gray-700 px-4 py-5 bg-gradient-to-r from-indigo-600/20 to-transparent">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍱</span>
            <h1 className={`font-bold transition-all duration-300 ${collapsed ? "hidden" : "text-sm tracking-wide text-indigo-300"}`}>
              Smart Canteen AI
            </h1>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1 p-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-300 ${
                  isActive 
                    ? "bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-500/30" 
                    : "text-gray-300 hover:bg-gray-700/50 hover:text-white hover:translate-x-1"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-gray-700 bg-gradient-to-r from-indigo-600/10 to-transparent p-3">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-gray-300 transition-all duration-200 hover:bg-gray-700/50 hover:text-white">
            <span className="text-lg">⚙️</span>
            {!collapsed && <span>Settings</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
