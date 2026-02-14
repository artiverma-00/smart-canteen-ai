import React from "react";
import { Link } from "react-router-dom";

function Unauthorized() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-md">
        <h1 className="text-2xl font-semibold text-gray-900">Unauthorized</h1>
        <p className="mt-2 text-sm text-gray-600">You do not have permission to access this page.</p>
        <Link to="/" className="mt-5 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Unauthorized;
