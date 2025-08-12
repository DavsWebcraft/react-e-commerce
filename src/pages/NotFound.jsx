// src/pages/NotFound.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="bg-white rounded p-10 border shadow-sm">
          <div className="text-center">
            <h1 className="text-6xl font-bold mb-4">404</h1>
            <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
            <p className="text-gray-600 mb-6">
              The page you are looking for doesn't exist or has been moved.
            </p>
            <Link
              to="/"
              className="inline-block bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
