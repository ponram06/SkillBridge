import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="mt-12 border-t border-white/10 pt-8 pb-6">
      <div className="grid md:grid-cols-4 gap-8 mb-6">
        {/* About Section */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-sm font-bold">
              SB
            </div>
            <span className="font-bold text-lg">SkillBridge</span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            AI-powered career development platform helping students become job-ready.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-3 text-white">Platform</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-teal-400 transition-colors">Dashboard</a></li>
            <li><a href="#" className="hover:text-teal-400 transition-colors">Mock Interviews</a></li>
            <li><a href="#" className="hover:text-teal-400 transition-colors">AI Mentor</a></li>
            <li><a href="#" className="hover:text-teal-400 transition-colors">Learning Paths</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-semibold mb-3 text-white">Resources</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-teal-400 transition-colors">Documentation</a></li>
            <li><a href="#" className="hover:text-teal-400 transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-teal-400 transition-colors">Career Tips</a></li>
            <li><a href="#" className="hover:text-teal-400 transition-colors">Success Stories</a></li>
          </ul>
        </div>

        {/* Tech Stack */}
        <div>
          <h4 className="font-semibold mb-3 text-white">Built With</h4>
          <div className="flex flex-wrap gap-2">
            <span className="badge text-xs">React 18</span>
            <span className="badge text-xs">Vite</span>
            <span className="badge text-xs">Tailwind CSS</span>
            <span className="badge text-xs">React Router</span>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            Prototype • AI Simulation
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
        <p className="text-sm text-gray-500">
          © {currentYear} SkillBridge. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a>
          <span>•</span>
          <a href="#" className="hover:text-teal-400 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
