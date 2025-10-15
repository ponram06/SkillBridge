import React, { useState, useEffect } from 'react';
import InterviewAvatar from './InterviewAvatar.jsx';
import { updateInterviewScore, getUserProgress } from '../services/userProgressService.js';

const BANK = {
  Frontend: [
    'Explain the virtual DOM and how it improves performance.',
    'What are React hooks and why should we use them?',
    'How do you optimize React application performance?',
    'Explain event delegation in JavaScript.',
    'What is CSS specificity and how does it work?'
  ],
  Backend: [
    'Explain the difference between REST and GraphQL.',
    'How does database indexing work and when should you use it?',
    'What is the difference between horizontal and vertical scaling?',
    'Explain JWT authentication vs session-based authentication.',
    'What are ACID properties in databases?'
  ],
  'Data Science': [
    'Explain the bias-variance tradeoff in machine learning.',
    'What is the difference between precision and recall?',
    'Explain how gradient descent works.',
    'How do you handle missing data in datasets?',
    'What is regularization and why is it important?'
  ],
  Cybersecurity: [
    'What is CSRF and how can you prevent it?',
    'Explain XSS attacks and their types.',
    'What is a firewall and how does it work?',
    'Explain the principle of least privilege.',
    'Describe the SSL/TLS handshake process.'
  ],
};

function getFeedback(ansCount, answers) {
  const score = 65 + Math.floor(Math.random() * 30) + (ansCount * 2);
  const avgLength = Object.values(answers).filter(Boolean).reduce((acc, a) => acc + a.length, 0) / ansCount || 0;
  
  let advice = 'Good start! ';
  if (ansCount === 5) {
    advice += 'You answered all questions. ';
  } else {
    advice += `Try to answer all questions (${ansCount}/5 completed). `;
  }
  
  if (avgLength > 100) {
    advice += 'Your answers show good detail. Focus on being concise while covering key points.';
  } else if (avgLength > 50) {
    advice += 'Good explanations. Try adding specific examples to strengthen your answers.';
  } else {
    advice += 'Try to provide more detailed explanations with examples.';
  }
  
  const strengths = ['Clear communication', 'Technical accuracy', 'Problem-solving approach', 'Structured thinking'];
  const improvements = ['Add real-world examples', 'Mention trade-offs', 'Discuss edge cases', 'Explain thought process'];
  
  return { 
    score, 
    advice,
    answered: ansCount,
    strengths: strengths.sort(() => 0.5 - Math.random()).slice(0, 2),
    improvements: improvements.sort(() => 0.5 - Math.random()).slice(0, 2)
  };
}

export default function MockInterview() {
  const [category, setCategory] = useState('Frontend');
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [timeSpent, setTimeSpent] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isAvatarAsking, setIsAvatarAsking] = useState(false);
  const [showAvatar, setShowAvatar] = useState(true);

  useEffect(() => {
    let interval;
    if (isStarted && !result) {
      interval = setInterval(() => {
        setTimeSpent(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isStarted, result]);

  const questions = BANK[category];
  const answerCount = Object.values(answers).filter(Boolean).length;
  const progress = (answerCount / questions.length) * 100;

  const startInterview = () => {
    setIsStarted(true);
    setAnswers({});
    setResult(null);
    setTimeSpent(0);
    setCurrentQuestionIndex(0);
    setShowAvatar(true);
    
    // Start with avatar asking first question
    setTimeout(() => {
      setIsAvatarAsking(true);
    }, 1000);
  };

  const handleQuestionComplete = () => {
    setIsAvatarAsking(false);
  };

  const askNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setTimeout(() => {
        setIsAvatarAsking(true);
      }, 500);
    }
  };

  const submit = () => {
    const ansCount = Object.values(answers).filter(Boolean).length;
    const feedback = getFeedback(ansCount, answers);
    
    // Update user progress
    updateInterviewScore(category, feedback.score);
    
    setResult(feedback);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass rounded-xl p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold mb-1">🎤 Mock Interview Simulator</h2>
            <p className="text-gray-400">Practice technical interviews with AI feedback</p>
          </div>
          {isStarted && !result && (
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-xs text-gray-400">Time Spent</p>
                <p className="text-xl font-bold text-teal-400">{formatTime(timeSpent)}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-400">Progress</p>
                <p className="text-xl font-bold text-indigo-400">{answerCount}/{questions.length}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Avatar Section */}
      {isStarted && !result && showAvatar && (
        <div className="card text-center py-8">
          <InterviewAvatar
            isAsking={isAvatarAsking}
            currentQuestion={questions[currentQuestionIndex]}
            onQuestionComplete={handleQuestionComplete}
            avatarStyle="professional"
          />
          <div className="mt-4 flex gap-2 justify-center">
            <button
              onClick={() => setShowAvatar(!showAvatar)}
              className="btn-secondary text-sm"
            >
              {showAvatar ? '👁️ Hide Avatar' : '👤 Show Avatar'}
            </button>
            {currentQuestionIndex < questions.length - 1 && (
              <button
                onClick={askNextQuestion}
                className="btn-primary text-sm"
              >
                🎤 Next Question
              </button>
            )}
          </div>
        </div>
      )}

      {/* Category Selection */}
      {!isStarted ? (
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">💼</div>
          <h3 className="text-2xl font-bold mb-3">Choose Your Interview Category</h3>
          <p className="text-gray-400 mb-6">Select a technical domain to practice</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {Object.keys(BANK).map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  category === cat 
                    ? 'border-indigo-600 bg-indigo-600/20' 
                    : 'border-white/10 hover:border-indigo-600/50 bg-white/5'
                }`}
              >
                <div className="text-3xl mb-2">
                  {cat === 'Frontend' ? '⚛️' : cat === 'Backend' ? '⚙️' : cat === 'Data Science' ? '📊' : '🔒'}
                </div>
                <p className="font-semibold">{cat}</p>
                <p className="text-xs text-gray-400 mt-1">{BANK[cat].length} questions</p>
              </button>
            ))}
          </div>
          <button onClick={startInterview} className="btn-primary mt-8 text-lg px-8 py-3">
            Start {category} Interview →
          </button>
        </div>
      ) : result ? (
        /* Results */
        <div className="space-y-4">
          <div className="card">
            <div className="text-center py-6">
              <div className="text-6xl mb-4">
                {result.score >= 85 ? '🎉' : result.score >= 70 ? '🚀' : '💪'}
              </div>
              <h3 className="text-3xl font-bold mb-2">Interview Complete!</h3>
              <div className="flex items-center justify-center gap-6 mt-6">
                <div className="text-center">
                  <p className="text-sm text-gray-400">Your Score</p>
                  <p className="text-4xl font-bold text-teal-400">{result.score}%</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-400">Questions Answered</p>
                  <p className="text-4xl font-bold text-indigo-400">{result.answered}/{questions.length}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-400">Time Taken</p>
                  <p className="text-4xl font-bold text-purple-400">{formatTime(timeSpent)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="card">
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <span className="text-xl">✅</span> Strengths
              </h4>
              <ul className="space-y-2">
                {result.strengths.map((s, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <span className="text-teal-400">•</span> {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <span className="text-xl">💡</span> Areas to Improve
              </h4>
              <ul className="space-y-2">
                {result.improvements.map((i, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-300">
                    <span className="text-indigo-400">•</span> {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="card">
            <h4 className="font-semibold text-lg mb-2">🤖 AI Mentor Advice</h4>
            <p className="text-gray-300 leading-relaxed">{result.advice}</p>
          </div>

          <div className="flex gap-3">
            <button onClick={startInterview} className="btn-primary flex-1">Retry {category}</button>
            <button onClick={() => { setIsStarted(false); setResult(null); }} className="btn-secondary flex-1">Choose Another Category</button>
          </div>
        </div>
      ) : (
        /* Interview Questions */
        <div className="space-y-4">
          {/* Progress Bar */}
          <div className="glass rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Interview Progress</span>
              <span className="text-sm text-gray-400">{Math.round(progress)}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Questions */}
          <div className="grid lg:grid-cols-2 gap-4">
            {questions.map((q, idx) => (
              <div className="card" key={idx}>
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    answers[idx] ? 'bg-teal-600' : 'bg-white/10'
                  }`}>
                    {answers[idx] ? '✓' : idx + 1}
                  </div>
                  <p className="font-medium flex-1">{q}</p>
                </div>
                <textarea
                  placeholder="Type your answer here... Explain your thought process."
                  className="w-full h-32 resize-none"
                  value={answers[idx] || ''}
                  onChange={e => setAnswers(a => ({ ...a, [idx]: e.target.value }))}
                />
                <div className="mt-2 text-xs text-gray-400">
                  {answers[idx] ? `${answers[idx].length} characters` : 'No answer yet'}
                </div>
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Ready to submit?</p>
                <p className="text-sm text-gray-400">You've answered {answerCount} out of {questions.length} questions</p>
              </div>
              <button 
                onClick={submit} 
                disabled={answerCount === 0}
                className="btn-primary"
              >
                Submit Interview →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
