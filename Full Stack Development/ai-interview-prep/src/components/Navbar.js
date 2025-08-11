import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-purple-700 text-white px-4 py-3 shadow">
      <div className="max-w-2xl mx-auto flex items-center justify-between">
        <span className="font-bold text-lg tracking-wider">AI Interview Prep</span>
        <a
          href="https://github.com/Vaibhav823/FSD"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-purple-700 px-3 py-1 rounded shadow hover:bg-purple-50 transition"
        >
          GitHub
        </a>
      </div>
    </nav>
  );
}