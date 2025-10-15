import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getUserProgress, getStrengthsAndWeaknesses } from '../services/userProgressService';

export default function Dashboard() {
  const userProgress = useMemo(() => getUserProgress(), []);
  const strengthsWeaknesses = useMemo(() => getStrengthsAndWeaknesses(), []);
  
  const tips = [
    'Practice STAR method for behavioral answers.',
    'Refactor a project and write a short case study.',
    'Mock interviews: 2 per week improves confidence.',
    'Add measurable impact to your resume bullets.',
  ];

  const tip = useMemo(() => tips[Math.floor(Math.random() * tips.length)], []);
  const progress = useMemo(() => {
    // Calculate progress based on user data
    const skillProgress = (strengthsWeaknesses.masteredSkills / strengthsWeaknesses.totalSkills) * 40;
    const interviewProgress = (userProgress.interviews.averageScore / 100) * 40;
    const learningProgress = (userProgress.learningPath.completedModules / userProgress.learningPath.totalModules) * 20;
    return Math.min(100, skillProgress + interviewProgress + learningProgress);
  }, [strengthsWeaknesses, userProgress]);

  const stats = useMemo(() => [
    { label: 'Hours Practiced', value: userProgress.learningPath.weeklyHours * 4, icon: '⏱️', color: 'text-teal-400' },
    { label: 'Mock Interviews', value: userProgress.interviews.completed, icon: '🎤', color: 'text-indigo-400' },
    { label: 'Skills Mastered', value: strengthsWeaknesses.masteredSkills, icon: '📚', color: 'text-purple-400' },
    { label: 'Avg Score', value: `${userProgress.interviews.averageScore}%`, icon: '🏆', color: 'text-yellow-400' },
  ], [userProgress, strengthsWeaknesses]);

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="slide-in-left">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-teal-400 to-indigo-600 bg-clip-text text-transparent">
          Welcome back 👋
        </h2>
        <p className="text-gray-400 mt-1">Your career readiness overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="card" style={{ animationDelay: `${idx * 0.1}s` }}>
            <div className="flex items-center justify-between">
              <span className="text-3xl">{stat.icon}</span>
              <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
            </div>
            <p className="mt-2 text-sm text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Strengths and Weaknesses */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* Strengths */}
        <div className="card">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <span className="text-xl">💪</span>
            Your Strengths
          </h3>
          <div className="space-y-2">
            {strengthsWeaknesses.strengths.map((strength, idx) => (
              <div key={idx} className="flex items-center gap-2 p-2 bg-green-500/10 rounded-lg border border-green-500/20">
                <span className="text-green-400">✅</span>
                <span className="text-green-300 font-medium">{strength}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <span className="text-2xl font-bold text-green-400">{strengthsWeaknesses.masteredSkills}</span>
            <p className="text-xs text-gray-400">Skills Mastered</p>
          </div>
        </div>

        {/* Weaknesses */}
        <div className="card">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <span className="text-xl">🎯</span>
            Areas to Improve
          </h3>
          <div className="space-y-2">
            {strengthsWeaknesses.weaknesses.map((weakness, idx) => (
              <div key={idx} className="flex items-center gap-2 p-2 bg-orange-500/10 rounded-lg border border-orange-500/20">
                <span className="text-orange-400">🔄</span>
                <span className="text-orange-300 font-medium">{weakness}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <Link to="/learning-path" className="btn-primary text-sm">
              📚 Start Learning
            </Link>
          </div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Progress Card */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              Career Readiness Progress
            </h3>
            <span className="badge text-base font-bold">{progress}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-4 text-sm text-gray-400">
            {progress < 50 
              ? "You're making great progress! Keep completing modules to boost your score."
              : progress < 75
              ? "Excellent work! You're well on your way to being job-ready."
              : "Outstanding! You're nearly career-ready. Keep pushing forward!"}
          </p>
          
          {/* Mini milestones */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="glass rounded-lg p-2 text-center">
              <div className="text-lg">{progress > 30 ? '✅' : '⭕'}</div>
              <p className="text-xs text-gray-400 mt-1">Profile Setup</p>
            </div>
            <div className="glass rounded-lg p-2 text-center">
              <div className="text-lg">{progress > 60 ? '✅' : '⭕'}</div>
              <p className="text-xs text-gray-400 mt-1">First Interview</p>
            </div>
            <div className="glass rounded-lg p-2 text-center">
              <div className="text-lg">{progress > 85 ? '✅' : '⭕'}</div>
              <p className="text-xs text-gray-400 mt-1">Job Ready</p>
            </div>
          </div>
        </div>

        {/* AI Mentor Tip */}
        <div className="card relative overflow-hidden">
          <div className="absolute top-0 right-0 text-6xl opacity-10 float-animation">💡</div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <span className="text-xl">🤖</span>
            AI Mentor Tip
          </h3>
          <p className="text-gray-300 leading-relaxed relative z-10">{tip}</p>
          <Link to="/chat-mentor" className="mt-4 text-teal-400 text-sm hover:text-teal-300 transition-colors inline-flex items-center gap-1">
            Ask AI Mentor <span>→</span>
          </Link>
        </div>
      </div>

      {/* Upcoming Interviews */}
      <div className="card">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <span className="text-xl">📅</span>
          Upcoming Mock Interviews
        </h3>
        <div className="grid md:grid-cols-3 gap-3">
          {[
            { type: 'Frontend', time: 'Tomorrow 5:30 PM', difficulty: 'Medium', icon: '⚛️' },
            { type: 'Backend', time: 'Thu 6:00 PM', difficulty: 'Hard', icon: '⚙️' },
            { type: 'Data Science', time: 'Sat 11:00 AM', difficulty: 'Medium', icon: '📊' },
          ].map((interview, idx) => (
            <div key={idx} className="glass rounded-lg p-3 hover-lift hover-glow">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{interview.icon}</span>
                <div className="flex-1">
                  <p className="font-medium">{interview.type}</p>
                  <p className="text-xs text-gray-400">{interview.time}</p>
                </div>
              </div>
              <span className={`badge text-xs ${
                interview.difficulty === 'Hard' ? 'bg-red-500/20 text-red-300' : 'bg-yellow-500/20 text-yellow-300'
              }`}>
                {interview.difficulty}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="font-semibold mb-4">Quick Actions</h3>
        <div className="grid sm:grid-cols-3 gap-3">
          <Link to="/mock-interview" className="btn-primary text-center">
            <span className="text-lg">🎤</span>
            Mock Interview
            <span className="text-xs block text-teal-300">Aptitude + AI Avatar</span>
          </Link>
          <Link to="/chat-mentor" className="btn-secondary text-center">
            <span className="text-lg">💬</span>
            Chat with AI Mentor
          </Link>
          <Link to="/learning-path" className="btn-secondary text-center">
            <span className="text-lg">🗺️</span>
            View Learning Path
          </Link>
        </div>
      </div>
    </div>
  );
}
