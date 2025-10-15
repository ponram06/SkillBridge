import React, { useMemo, useState } from 'react';

const LEADERBOARD = [
  { name: 'Riya Sharma', role: 'Web Developer', score: 945, avatar: '👩‍💻', level: 15, streak: 28 },
  { name: 'Aarav Patel', role: 'Data Scientist', score: 922, avatar: '👨‍🔬', level: 14, streak: 21 },
  { name: 'Meera Singh', role: 'Security Analyst', score: 905, avatar: '👩‍💼', level: 13, streak: 18 },
  { name: 'Kabir Khan', role: 'Backend Engineer', score: 892, avatar: '👨‍💼', level: 13, streak: 15 },
  { name: 'Priya Desai', role: 'Frontend Developer', score: 878, avatar: '👩‍🎨', level: 12, streak: 12 },
  { name: 'Arjun Reddy', role: 'DevOps Engineer', score: 865, avatar: '👨‍🔧', level: 12, streak: 10 },
];

const ACTIVITIES = [
  { user: 'Riya Sharma', action: 'completed Mock Interview', time: '2 hours ago', icon: '🎤' },
  { user: 'Aarav Patel', action: 'achieved 21-day streak', time: '3 hours ago', icon: '🔥' },
  { user: 'Meera Singh', action: 'shared a project', time: '5 hours ago', icon: '🚀' },
  { user: 'Kabir Khan', action: 'joined Community Hub', time: '1 day ago', icon: '👋' },
];

export default function CommunityHub() {
  const [activeTab, setActiveTab] = useState('leaderboard');
  
  const peer = useMemo(() => {
    const peers = [
      { name: 'Riya Sharma', role: 'Web Developer', avatar: '👩‍💻', skills: ['React', 'Node.js', 'TypeScript'], matches: 85 },
      { name: 'Ishaan Mehta', role: 'Backend Engineer', avatar: '👨‍💻', skills: ['Python', 'Django', 'PostgreSQL'], matches: 78 },
      { name: 'Zara Ali', role: 'Data Scientist', avatar: '👩‍🔬', skills: ['Python', 'ML', 'TensorFlow'], matches: 92 },
      { name: 'Vihaan Joshi', role: 'Security Analyst', avatar: '👨‍💼', skills: ['Penetration Testing', 'OWASP', 'Linux'], matches: 81 },
    ];
    return peers[Math.floor(Math.random() * peers.length)];
  }, []);

  const yourRank = 47;
  const yourScore = 756;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold mb-2">
              <span className="text-3xl mr-2">👥</span>
              Community Hub
            </h2>
            <p className="text-gray-400">Connect with peers and track your progress</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="glass rounded-lg px-4 py-2 text-center">
              <p className="text-xs text-gray-400">Your Rank</p>
              <p className="text-2xl font-bold text-teal-400">#{yourRank}</p>
            </div>
            <div className="glass rounded-lg px-4 py-2 text-center">
              <p className="text-xs text-gray-400">Your Score</p>
              <p className="text-2xl font-bold text-indigo-400">{yourScore}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="glass rounded-xl p-2 flex gap-2">
        <button 
          onClick={() => setActiveTab('leaderboard')}
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
            activeTab === 'leaderboard' 
              ? 'bg-indigo-600 text-white' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          🏆 Leaderboard
        </button>
        <button 
          onClick={() => setActiveTab('activity')}
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
            activeTab === 'activity' 
              ? 'bg-indigo-600 text-white' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          📊 Activity Feed
        </button>
      </div>

      {/* Leaderboard Tab */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <span className="text-xl">🏆</span>
              Top Performers This Month
            </h3>
            <div className="space-y-3">
              {LEADERBOARD.map((p, i) => (
                <div key={i} className="glass rounded-lg p-4 hover-lift hover-glow transition-all">
                  <div className="flex items-center gap-4">
                    {/* Rank Badge */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
                      i === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-yellow-900' :
                      i === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-gray-900' :
                      i === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-orange-900' :
                      'bg-white/10 text-gray-400'
                    }`}>
                      {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                    </div>

                    {/* Avatar & Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">{p.avatar}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">{p.name}</p>
                          <p className="text-xs text-gray-400">{p.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="badge text-xs">
                          <span>⚡</span> Level {p.level}
                        </span>
                        <span className="badge text-xs bg-orange-500/20 text-orange-300">
                          <span>🔥</span> {p.streak} day streak
                        </span>
                      </div>
                    </div>

                    {/* Score */}
                    <div className="text-right">
                      <p className="text-2xl font-bold text-teal-400">{p.score}</p>
                      <p className="text-xs text-gray-400">points</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Your Position */}
          <div className="card bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border-2 border-indigo-500/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-indigo-600 flex items-center justify-center text-lg font-bold">
                  #{yourRank}
                </div>
                <div>
                  <p className="font-semibold">Your Position</p>
                  <p className="text-sm text-gray-400">Keep practicing to climb up!</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-teal-400">{yourScore}</p>
                <p className="text-xs text-gray-400">points</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Activity Feed Tab */}
      {activeTab === 'activity' && (
        <div className="card">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <span className="text-xl">📊</span>
            Recent Community Activity
          </h3>
          <div className="space-y-3">
            {ACTIVITIES.map((activity, i) => (
              <div key={i} className="glass rounded-lg p-4 hover:bg-white/10 transition-all">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{activity.icon}</span>
                  <div className="flex-1">
                    <p className="text-gray-300">
                      <span className="font-semibold text-white">{activity.user}</span>
                      {' '}{activity.action}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Peer Match Section */}
      <div className="card">
        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <span className="text-xl">🤝</span>
          Your Peer Match
        </h3>
        <div className="glass rounded-xl p-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-center md:text-left">
              <div className="text-6xl mb-2">{peer.avatar}</div>
              <div className="badge bg-teal-500/20 text-teal-300">
                {peer.matches}% Match
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h4 className="text-xl font-bold mb-1">{peer.name}</h4>
              <p className="text-gray-400 mb-3">{peer.role}</p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {peer.skills.map((skill, i) => (
                  <span key={i} className="badge text-xs">{skill}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full md:w-auto">
              <button className="btn-secondary w-full md:w-auto">
                <span>👤</span> View Profile
              </button>
              <button className="btn-primary w-full md:w-auto">
                <span>💬</span> Start Chat
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Community Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-3xl mb-2">👥</div>
          <p className="text-2xl font-bold text-teal-400">2,547</p>
          <p className="text-sm text-gray-400">Active Members</p>
        </div>
        <div className="card text-center">
          <div className="text-3xl mb-2">🎤</div>
          <p className="text-2xl font-bold text-indigo-400">12,893</p>
          <p className="text-sm text-gray-400">Interviews Completed</p>
        </div>
        <div className="card text-center">
          <div className="text-3xl mb-2">🚀</div>
          <p className="text-2xl font-bold text-purple-400">856</p>
          <p className="text-sm text-gray-400">Jobs Landed</p>
        </div>
      </div>
    </div>
  );
}
