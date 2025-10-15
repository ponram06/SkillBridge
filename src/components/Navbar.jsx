import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationCount = 3;

  return (
    <header className="sticky top-0 z-30 bg-neutral-900/95 backdrop-blur-lg border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-3 hover-lift">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-xl font-bold text-white shadow-lg">
            SB
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-teal-400 to-indigo-600 bg-clip-text text-transparent">
              SkillBridge
            </h1>
            <p className="text-[10px] text-gray-400 -mt-1">AI Career Platform</p>
          </div>
        </Link>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <span className="text-xl">🔔</span>
              {notificationCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white font-bold">
                  {notificationCount}
                </span>
              )}
            </button>
            
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 glass rounded-xl shadow-xl p-4 border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Notifications</h3>
                  <button onClick={() => setShowNotifications(false)} className="text-gray-400 hover:text-white">
                    ✕
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="p-2 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer">
                    <p className="text-sm font-medium">New mock interview available</p>
                    <p className="text-xs text-gray-400">2 hours ago</p>
                  </div>
                  <div className="p-2 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer">
                    <p className="text-sm font-medium">Portfolio analysis complete</p>
                    <p className="text-xs text-gray-400">5 hours ago</p>
                  </div>
                  <div className="p-2 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer">
                    <p className="text-sm font-medium">New community match found</p>
                    <p className="text-xs text-gray-400">1 day ago</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="hidden sm:flex items-center gap-2 glass rounded-lg px-3 py-1.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-teal-400 to-indigo-600 flex items-center justify-center text-xs font-bold">
              U
            </div>
            <span className="text-sm font-medium">User</span>
          </div>

          {/* CTA Button */}
          <Link to="/mock-interview" className="btn-primary hidden md:inline-flex">
            <span>🎯</span>
            Start Practice
          </Link>
        </div>
      </div>
    </header>
  );
}
