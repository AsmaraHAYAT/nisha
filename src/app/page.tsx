"use client"

import React from "react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* NAVBAR */}
      <header className="relative bg-white shadow-sm">
        <nav className="max-w-5xl mx-auto flex items-center h-20 px-4 md:px-6">
          {/* Left: profile image */}
          <div className="flex items-center flex-1">
            <img
              src="/img.jpg"
              alt="profile"
              className="w-12 h-12 rounded-full object-cover"
            />
          </div>

          {/* Center: name */}
          <div className="absolute left-1/2 transform -translate-x-1/2 pointer-events-none">
            <h1 className="text-lg md:text-xl font-semibold">Asmara Hayat</h1>
          </div>

          {/* Right side empty for balance */}
          <div className="flex-1 flex justify-end"></div>
        </nav>
      </header>

      {/* INTRODUCTION */}
      <main className="max-w-5xl mx-auto px-4 md:px-6 py-10">
        <section className="text-center">
          <p className="text-base md:text-lg mb-4 font-medium">
            Hello — I'm Asmara Hayat. i am student of artificial intelligence.
            i have intrest in web development.
          </p>
        </section>
      </main>

      <footer className="max-w-5xl mx-auto px-4 md:px-6 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Asmara Hayat
      </footer>
    </div>
  );
}