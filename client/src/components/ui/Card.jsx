import React from "react";

function Card({ title, description, action, children, className = "", animated = true }) {
  return (
    <section
      className={`rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
        animated ? "animate-slide-in-up" : ""
      } ${className}`}
    >
      {(title || action) && (
        <header className="mb-4 flex items-start justify-between gap-4">
          <div>
            {title && (
              <h3 className="text-lg font-semibold text-gray-900 transition-colors duration-300">
                {title}
              </h3>
            )}
            {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

export default Card;
