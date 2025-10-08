'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="glass sticky top-0 z-50 shadow-xl border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform duration-200">
              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
              </svg>
            </div>
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent group-hover:from-purple-700 group-hover:via-violet-700 group-hover:to-indigo-700 transition-all">
              Eyevinn Media
            </h1>
          </Link>

          <nav className="flex items-center space-x-4">
            <Link
              href="/"
              className="text-gray-700 hover:text-purple-700 font-semibold transition-all px-5 py-2.5 rounded-xl hover:bg-white/60 hover:shadow-md"
            >
              🏠 Feed
            </Link>
            <Link
              href="/upload"
              className="bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white px-6 py-2.5 rounded-xl hover:shadow-2xl hover:scale-105 transition-all font-semibold flex items-center space-x-2"
            >
              <span className="text-xl">+</span>
              <span>Upload</span>
            </Link>
            <div className="flex items-center space-x-3 pl-4 border-l-2 border-purple-300/50">
              <div className="w-11 h-11 bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                D
              </div>
              <span className="text-sm font-bold text-gray-800 hidden sm:inline">Demo User</span>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
