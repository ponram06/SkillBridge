import React, { useState } from 'react';
import { learningPaths } from '../data/learningPaths';

export default function LearningPath() {
  const fields = Object.keys(learningPaths);
  const [field, setField] = useState(fields[0]);
  const [completedStages, setCompletedStages] = useState(new Set());

  const stages = learningPaths[field] || [];
  const progress = (completedStages.size / stages.length) * 100;

  const toggleStage = (index) => {
    const newCompleted = new Set(completedStages);
    if (newCompleted.has(index)) {
      newCompleted.delete(index);
    } else {
      newCompleted.add(index);
    }
    setCompletedStages(newCompleted);
  };

  const fieldIcons = {
    'Web Development': '🌐',
    'AI/ML': '🤖',
    'Cybersecurity': '🔒'
  };

  const totalWeeks = stages.reduce((acc, stage) => {
    const weeks = stage.duration.split('-')[0];
    return acc + parseInt(weeks);
  }, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold mb-2">
              <span className="text-3xl mr-2">🗺️</span>
              Learning Path Generator
            </h2>
            <p className="text-gray-400">Structured roadmaps to guide your learning journey</p>
          </div>
          <div className="glass rounded-lg px-4 py-3 text-center">
            <p className="text-xs text-gray-400">Estimated Timeline</p>
            <p className="text-2xl font-bold text-teal-400">{totalWeeks}+ weeks</p>
          </div>
        </div>
      </div>

      {/* Field Selection */}
      <div className="grid sm:grid-cols-3 gap-3">
        {fields.map(f => (
          <button
            key={f}
            onClick={() => {
              setField(f);
              setCompletedStages(new Set());
            }}
            className={`p-4 rounded-xl border-2 transition-all ${
              field === f 
                ? 'border-indigo-600 bg-indigo-600/20 shadow-lg shadow-indigo-500/20' 
                : 'border-white/10 hover:border-indigo-600/50 bg-white/5'
            }`}
          >
            <div className="text-3xl mb-2">{fieldIcons[f]}</div>
            <p className="font-semibold">{f}</p>
            <p className="text-xs text-gray-400 mt-1">{learningPaths[f].length} stages</p>
          </button>
        ))}
      </div>

      {/* Progress Bar */}
      {completedStages.size > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold">Your Progress</span>
            <span className="text-sm text-gray-400">{completedStages.size}/{stages.length} completed</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-2 text-sm text-gray-400">
            {progress < 50 
              ? "Great start! Keep going to build your skills."
              : progress < 100
              ? "You're making excellent progress!"
              : "Congratulations! You've completed this path! 🎉"}
          </p>
        </div>
      )}

      {/* Timeline */}
      <div className="card">
        <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
          <span className="text-2xl">{fieldIcons[field]}</span>
          {field} Roadmap
        </h3>
        
        <ol className="relative border-l-2 border-white/10 ml-2 space-y-8">
          {stages.map((stage, i) => {
            const isCompleted = completedStages.has(i);
            const isNext = !completedStages.has(i) && (i === 0 || completedStages.has(i - 1));
            
            return (
              <li key={i} className="ml-6 group">
                {/* Timeline Node */}
                <button
                  onClick={() => toggleStage(i)}
                  className={`absolute -left-[1.15rem] flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all ${
                    isCompleted
                      ? 'bg-teal-600 border-teal-600 text-white'
                      : isNext
                      ? 'bg-indigo-600 border-indigo-600 text-white animate-pulse'
                      : 'bg-neutral-900 border-white/20 text-gray-400 hover:border-indigo-600'
                  }`}
                >
                  {isCompleted ? '✓' : i + 1}
                </button>

                {/* Stage Content */}
                <div className={`card hover:shadow-xl transition-all ${
                  isCompleted ? 'opacity-75' : isNext ? 'ring-2 ring-indigo-500/50' : ''
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-bold text-lg mb-1">{stage.title}</h4>
                      <div className="flex items-center gap-2">
                        <span className="badge">
                          <span className="text-xs">⏱️</span> {stage.duration}
                        </span>
                        {isNext && (
                          <span className="badge bg-indigo-500/20 text-indigo-300 border-indigo-500/40">
                            📍 Current Stage
                          </span>
                        )}
                        {isCompleted && (
                          <span className="badge bg-teal-500/20 text-teal-300 border-teal-500/40">
                            ✅ Completed
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Topics */}
                  <div className="space-y-2">
                    <p className="text-sm text-gray-400 font-medium">Key Topics:</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {stage.items.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                          <span className="text-teal-400 mt-0.5">▸</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button 
                    onClick={() => toggleStage(i)}
                    className={`mt-4 w-full py-2 rounded-lg font-medium transition-all ${
                      isCompleted
                        ? 'bg-white/5 hover:bg-white/10 text-gray-400'
                        : 'bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300'
                    }`}
                  >
                    {isCompleted ? 'Mark as Incomplete' : 'Mark as Complete'}
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Resources Section */}
      <div className="card">
        <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
          <span className="text-xl">📚</span>
          Recommended Resources
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="glass rounded-lg p-3">
            <p className="font-medium text-sm mb-1">🎥 Video Courses</p>
            <p className="text-xs text-gray-400">YouTube, Udemy, Coursera</p>
          </div>
          <div className="glass rounded-lg p-3">
            <p className="font-medium text-sm mb-1">📖 Documentation</p>
            <p className="text-xs text-gray-400">Official docs & guides</p>
          </div>
          <div className="glass rounded-lg p-3">
            <p className="font-medium text-sm mb-1">💻 Practice Projects</p>
            <p className="text-xs text-gray-400">Build real applications</p>
          </div>
        </div>
      </div>
    </div>
  );
}
