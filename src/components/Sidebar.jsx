import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const linkBase = "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-medium group";

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const nav = [
    { to: '/dashboard', label: 'Dashboard', icon: '📊', description: 'Overview & stats' },
    { to: '/chat-mentor', label: 'AI Chat Mentor', icon: '🤖', description: 'Get career advice', badge: 'AI' },
    { to: '/mock-interview', label: 'Mock Interview', icon: '🎤', description: 'Aptitude + AI Avatar', badge: 'NEW' },
    { to: '/learning-path', label: 'Learning Path', icon: '🧭', description: 'Structured roadmaps' },
    { to: '/portfolio-analyzer', label: 'Portfolio Analyzer', icon: '🧰', description: 'GitHub & LinkedIn' },
    { to: '/community', label: 'Community Hub', icon: '👥', description: 'Connect with peers' },
  ];

  return (
    <aside className={`hidden md:flex flex-col shrink-0 border-r border-white/10 min-h-[calc(100vh-4rem)] sticky top-16 bg-neutral-900/50 transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      {/* Sidebar Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Navigation</h3>
          )}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 hover:bg-white/5 rounded transition-colors ml-auto"
            title={isCollapsed ? "Expand" : "Collapse"}
          >
            <span className="text-sm">{isCollapsed ? '→' : '←'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {nav.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            className={({ isActive }) => 
              `${linkBase} ${isActive 
                ? 'bg-gradient-to-r from-indigo-600/30 to-purple-600/30 text-white border-l-2 border-indigo-500' 
                : 'hover:bg-white/5 text-gray-300 hover:text-white border-l-2 border-transparent'}`
            }
            title={n.label}
          >
            <span className="text-xl group-hover:scale-110 transition-transform" aria-hidden>{n.icon}</span>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate">{n.label}</span>
                  {n.badge && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 font-bold">
                      {n.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 truncate">{n.description}</p>
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Sidebar Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-white/10">
          <div className="glass rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">🚀</span>
              <span className="text-sm font-semibold">Quick Tip</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Complete 3 mock interviews this week to boost your confidence!
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}
