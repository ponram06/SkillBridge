import React, { useState, useEffect } from 'react';
import InterviewAvatar from './InterviewAvatar.jsx';
import { updateInterviewScore, getUserProgress } from '../services/userProgressService.js';

// Aptitude Questions Bank
const APTITUDE_QUESTIONS = {
  Frontend: [
    {
      question: "What is the time complexity of accessing an element in an array by index?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      correct: 0,
      type: "mcq"
    },
    {
      question: "Which HTTP status code indicates a successful request?",
      options: ["404", "500", "200", "301"],
      correct: 2,
      type: "mcq"
    },
    {
      question: "What does CSS stand for?",
      options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
      correct: 1,
      type: "mcq"
    },
    {
      question: "In JavaScript, which method is used to add an element to the end of an array?",
      options: ["push()", "pop()", "shift()", "unshift()"],
      correct: 0,
      type: "mcq"
    },
    {
      question: "What is the result of 2 + '2' in JavaScript?",
      options: ["4", "'22'", "NaN", "Error"],
      correct: 1,
      type: "mcq"
    }
  ],
  Backend: [
    {
      question: "What does SQL stand for?",
      options: ["Structured Query Language", "Simple Query Language", "Standard Query Language", "Sequential Query Language"],
      correct: 0,
      type: "mcq"
    },
    {
      question: "Which HTTP method is used to update existing data?",
      options: ["GET", "POST", "PUT", "DELETE"],
      correct: 2,
      type: "mcq"
    },
    {
      question: "What is the default port for HTTP?",
      options: ["443", "80", "8080", "3000"],
      correct: 1,
      type: "mcq"
    },
    {
      question: "In REST API, what does CRUD stand for?",
      options: ["Create Read Update Delete", "Copy Read Update Delete", "Create Retrieve Update Delete", "Create Read Upload Delete"],
      correct: 0,
      type: "mcq"
    },
    {
      question: "Which database type is MongoDB?",
      options: ["Relational", "NoSQL", "Graph", "Time-series"],
      correct: 1,
      type: "mcq"
    }
  ],
  'Data Science': [
    {
      question: "What does AI stand for?",
      options: ["Artificial Intelligence", "Automated Intelligence", "Advanced Intelligence", "Algorithmic Intelligence"],
      correct: 0,
      type: "mcq"
    },
    {
      question: "Which programming language is most commonly used for data science?",
      options: ["Java", "C++", "Python", "JavaScript"],
      correct: 2,
      type: "mcq"
    },
    {
      question: "What is the purpose of cross-validation in machine learning?",
      options: ["To increase model complexity", "To evaluate model performance", "To reduce training time", "To increase data size"],
      correct: 1,
      type: "mcq"
    },
    {
      question: "What does CSV stand for?",
      options: ["Computer Separated Values", "Comma Separated Values", "Character Separated Values", "Code Separated Values"],
      correct: 1,
      type: "mcq"
    },
    {
      question: "Which of these is a supervised learning algorithm?",
      options: ["K-means", "Linear Regression", "DBSCAN", "PCA"],
      correct: 1,
      type: "mcq"
    }
  ],
  Cybersecurity: [
    {
      question: "What does VPN stand for?",
      options: ["Virtual Private Network", "Very Private Network", "Verified Private Network", "Visual Private Network"],
      correct: 0,
      type: "mcq"
    },
    {
      question: "Which port is commonly used for HTTPS?",
      options: ["80", "443", "22", "21"],
      correct: 1,
      type: "mcq"
    },
    {
      question: "What is phishing?",
      options: ["A type of malware", "A social engineering attack", "A network protocol", "A encryption method"],
      correct: 1,
      type: "mcq"
    },
    {
      question: "What does CIA triad stand for in cybersecurity?",
      options: ["Confidentiality, Integrity, Availability", "Central Intelligence Agency", "Computer Information Access", "Cyber Intelligence Analysis"],
      correct: 0,
      type: "mcq"
    },
    {
      question: "Which of these is a strong password practice?",
      options: ["Using personal information", "Using the same password everywhere", "Using a mix of characters, numbers, and symbols", "Using dictionary words"],
      correct: 2,
      type: "mcq"
    }
  ]
};

// Technical Interview Questions (for AI Avatar round)
const TECHNICAL_QUESTIONS = {
  Frontend: [
    'Explain the difference between let, const, and var in JavaScript.',
    'How would you optimize the performance of a React application?',
    'Describe the CSS box model and how it affects layout.',
    'What are React hooks and when would you use useState vs useEffect?',
    'How do you handle cross-browser compatibility issues?'
  ],
  Backend: [
    'Explain the difference between SQL and NoSQL databases.',
    'How would you design a RESTful API for a blog application?',
    'What is database normalization and why is it important?',
    'Describe how you would implement authentication in a web application.',
    'How do you handle errors and exceptions in your backend code?'
  ],
  'Data Science': [
    'Explain the difference between supervised and unsupervised learning.',
    'How would you handle missing data in a dataset?',
    'Describe the process of feature engineering.',
    'What is overfitting and how can you prevent it?',
    'How do you evaluate the performance of a machine learning model?'
  ],
  Cybersecurity: [
    'Explain the different types of cyber attacks you know.',
    'How would you secure a web application against common vulnerabilities?',
    'Describe the process of penetration testing.',
    'What is the principle of least privilege and how do you implement it?',
    'How do you stay updated with the latest security threats?'
  ]
};

export default function ComprehensiveInterview() {
  const [category, setCategory] = useState('Frontend');
  const [currentRound, setCurrentRound] = useState(0); // 0: selection, 1: aptitude, 2: technical
  const [aptitudeAnswers, setAptitudeAnswers] = useState({});
  const [technicalAnswers, setTechnicalAnswers] = useState({});
  const [timeSpent, setTimeSpent] = useState(0);
  const [roundStartTime, setRoundStartTime] = useState(0);
  const [results, setResults] = useState(null);
  
  // Avatar states
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isAvatarAsking, setIsAvatarAsking] = useState(false);
  const [showAvatar, setShowAvatar] = useState(true);

  useEffect(() => {
    let interval;
    if (currentRound > 0 && !results) {
      interval = setInterval(() => {
        setTimeSpent(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [currentRound, results]);

  const aptitudeQuestions = APTITUDE_QUESTIONS[category];
  const technicalQuestions = TECHNICAL_QUESTIONS[category];

  const startInterview = () => {
    setCurrentRound(1);
    setAptitudeAnswers({});
    setTechnicalAnswers({});
    setTimeSpent(0);
    setRoundStartTime(Date.now());
    setResults(null);
  };

  const submitAptitudeRound = () => {
    const score = calculateAptitudeScore();
    if (score >= 60) { // Pass threshold
      setCurrentRound(2);
      setCurrentQuestionIndex(0);
      setRoundStartTime(Date.now());
      // Start avatar asking first question after a delay
      setTimeout(() => {
        setIsAvatarAsking(true);
      }, 1000);
    } else {
      // Failed aptitude round
      setResults({
        passed: false,
        aptitudeScore: score,
        message: "You need to score at least 60% in the aptitude round to proceed to the technical interview."
      });
    }
  };

  const submitTechnicalRound = () => {
    const aptitudeScore = calculateAptitudeScore();
    const technicalScore = calculateTechnicalScore();
    const overallScore = Math.round((aptitudeScore * 0.4) + (technicalScore * 0.6));
    
    // Update user progress
    updateInterviewScore(category, overallScore);
    
    setResults({
      passed: true,
      aptitudeScore,
      technicalScore,
      overallScore,
      timeSpent,
      feedback: generateFeedback(aptitudeScore, technicalScore, overallScore)
    });
  };

  const calculateAptitudeScore = () => {
    const totalQuestions = aptitudeQuestions.length;
    let correctAnswers = 0;
    
    aptitudeQuestions.forEach((q, index) => {
      if (aptitudeAnswers[index] === q.correct) {
        correctAnswers++;
      }
    });
    
    return Math.round((correctAnswers / totalQuestions) * 100);
  };

  const calculateTechnicalScore = () => {
    const answeredQuestions = Object.values(technicalAnswers).filter(Boolean).length;
    const totalQuestions = technicalQuestions.length;
    const completionScore = (answeredQuestions / totalQuestions) * 100;
    
    // Calculate average answer length (quality indicator)
    const avgLength = Object.values(technicalAnswers)
      .filter(Boolean)
      .reduce((acc, answer) => acc + answer.length, 0) / answeredQuestions || 0;
    
    const qualityScore = Math.min(100, (avgLength / 50) * 100); // 50 chars = 100%
    
    return Math.round((completionScore * 0.7) + (qualityScore * 0.3));
  };

  const generateFeedback = (aptScore, techScore, overall) => {
    let feedback = `Great job completing both rounds! `;
    
    if (overall >= 85) {
      feedback += `Outstanding performance! You're ready for senior-level positions.`;
    } else if (overall >= 70) {
      feedback += `Good performance! You have solid fundamentals with room for growth.`;
    } else if (overall >= 60) {
      feedback += `Decent performance! Focus on strengthening your technical knowledge.`;
    } else {
      feedback += `Keep practicing! Review fundamentals and work on problem-solving skills.`;
    }
    
    if (aptScore > techScore) {
      feedback += ` Your aptitude skills are strong, but work on explaining technical concepts more clearly.`;
    } else if (techScore > aptScore) {
      feedback += ` Your technical knowledge is good, but brush up on fundamental concepts.`;
    }
    
    return feedback;
  };

  const handleQuestionComplete = () => {
    setIsAvatarAsking(false);
  };

  const askNextQuestion = () => {
    if (currentQuestionIndex < technicalQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setTimeout(() => {
        setIsAvatarAsking(true);
      }, 500);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    if (currentRound === 1) {
      const answered = Object.keys(aptitudeAnswers).length;
      return (answered / aptitudeQuestions.length) * 50; // 50% for aptitude round
    } else if (currentRound === 2) {
      const answered = Object.keys(technicalAnswers).filter(key => technicalAnswers[key]).length;
      return 50 + (answered / technicalQuestions.length) * 50; // 50% + technical round
    }
    return 0;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass rounded-xl p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold mb-1">🎤 Mock Interview</h2>
            <p className="text-gray-400">Two-round interview: Aptitude + Technical with AI Avatar</p>
          </div>
          {currentRound > 0 && !results && (
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-xs text-gray-400">Round</p>
                <p className="text-xl font-bold text-teal-400">
                  {currentRound === 1 ? 'Aptitude' : 'Technical'}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-400">Time</p>
                <p className="text-xl font-bold text-indigo-400">{formatTime(timeSpent)}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-400">Progress</p>
                <p className="text-xl font-bold text-purple-400">{Math.round(getProgressPercentage())}%</p>
              </div>
            </div>
          )}
        </div>
        
        {/* Progress Bar */}
        {currentRound > 0 && !results && (
          <div className="mt-4">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${getProgressPercentage()}%` }} />
            </div>
          </div>
        )}
      </div>

      {/* Category Selection */}
      {currentRound === 0 && (
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">🎯</div>
          <h3 className="text-2xl font-bold mb-3">Choose Your Interview Domain</h3>
          <p className="text-gray-400 mb-6">Select a technical domain for your comprehensive interview</p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-3xl mx-auto mb-8">
            {Object.keys(APTITUDE_QUESTIONS).map(cat => (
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
                <p className="text-xs text-gray-400 mt-1">
                  {APTITUDE_QUESTIONS[cat].length} aptitude + {TECHNICAL_QUESTIONS[cat].length} technical
                </p>
              </button>
            ))}
          </div>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6 max-w-2xl mx-auto">
            <h4 className="font-semibold text-blue-300 mb-2">📋 Interview Structure</h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="text-left">
                <p className="font-medium text-blue-200">Round 1: Aptitude Test</p>
                <ul className="text-blue-300/80 mt-1 space-y-1">
                  <li>• Multiple choice questions</li>
                  <li>• Fundamental concepts</li>
                  <li>• 60% minimum to proceed</li>
                </ul>
              </div>
              <div className="text-left">
                <p className="font-medium text-blue-200">Round 2: Technical Interview</p>
                <ul className="text-blue-300/80 mt-1 space-y-1">
                  <li>• AI Avatar asks questions</li>
                  <li>• Voice-enabled interaction</li>
                  <li>• Detailed explanations required</li>
                </ul>
              </div>
            </div>
          </div>

          <button onClick={startInterview} className="btn-primary text-lg px-8 py-3">
            Start {category} Interview →
          </button>
        </div>
      )}

      {/* Round 1: Aptitude Test */}
      {currentRound === 1 && (
        <div className="space-y-4">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">📝 Round 1: Aptitude Test</h3>
              <span className="badge">
                {Object.keys(aptitudeAnswers).length}/{aptitudeQuestions.length} answered
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Answer the multiple-choice questions below. You need 60% to proceed to the technical round.
            </p>
          </div>

          <div className="grid gap-4">
            {aptitudeQuestions.map((q, idx) => (
              <div key={idx} className="card">
                <div className="flex items-start gap-3 mb-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    aptitudeAnswers[idx] !== undefined ? 'bg-teal-600' : 'bg-white/10'
                  }`}>
                    {aptitudeAnswers[idx] !== undefined ? '✓' : idx + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium mb-3">{q.question}</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {q.options.map((option, optIdx) => (
                        <button
                          key={optIdx}
                          onClick={() => setAptitudeAnswers(prev => ({ ...prev, [idx]: optIdx }))}
                          className={`p-3 text-left rounded-lg border transition-all ${
                            aptitudeAnswers[idx] === optIdx
                              ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
                              : 'border-white/10 hover:border-white/20 bg-white/5'
                          }`}
                        >
                          <span className="font-medium mr-2">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Ready to submit Round 1?</p>
                <p className="text-sm text-gray-400">
                  You've answered {Object.keys(aptitudeAnswers).length} out of {aptitudeQuestions.length} questions
                </p>
              </div>
              <button 
                onClick={submitAptitudeRound}
                disabled={Object.keys(aptitudeAnswers).length < aptitudeQuestions.length}
                className="btn-primary"
              >
                Submit Aptitude Round →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Round 2: Technical Interview with Avatar */}
      {currentRound === 2 && (
        <div className="space-y-4">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">🎤 Round 2: Technical Interview</h3>
              <span className="badge">
                Question {currentQuestionIndex + 1}/{technicalQuestions.length}
              </span>
            </div>
            <p className="text-gray-400">
              The AI interviewer will ask you technical questions. Provide detailed explanations.
            </p>
          </div>

          {/* Avatar Section */}
          {showAvatar && (
            <div className="card text-center py-8">
              <InterviewAvatar
                isAsking={isAvatarAsking}
                currentQuestion={technicalQuestions[currentQuestionIndex]}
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
                {currentQuestionIndex < technicalQuestions.length - 1 && (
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

          {/* Technical Questions */}
          <div className="grid gap-4">
            {technicalQuestions.map((q, idx) => (
              <div key={idx} className="card">
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    technicalAnswers[idx] ? 'bg-teal-600' : 'bg-white/10'
                  }`}>
                    {technicalAnswers[idx] ? '✓' : idx + 1}
                  </div>
                  <p className="font-medium flex-1">{q}</p>
                </div>
                <textarea
                  placeholder="Provide a detailed explanation with examples..."
                  className="w-full h-32 resize-none"
                  value={technicalAnswers[idx] || ''}
                  onChange={e => setTechnicalAnswers(prev => ({ ...prev, [idx]: e.target.value }))}
                />
                <div className="mt-2 text-xs text-gray-400">
                  {technicalAnswers[idx] ? `${technicalAnswers[idx].length} characters` : 'No answer yet'}
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Ready to submit your interview?</p>
                <p className="text-sm text-gray-400">
                  Complete all questions for the best evaluation
                </p>
              </div>
              <button 
                onClick={submitTechnicalRound}
                className="btn-primary"
              >
                Submit Interview →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {results && (
        <div className="space-y-4">
          <div className="card text-center py-8">
            <div className="text-6xl mb-4">
              {results.passed ? (results.overallScore >= 85 ? '🎉' : '🚀') : '💪'}
            </div>
            <h3 className="text-3xl font-bold mb-4">
              {results.passed ? 'Interview Complete!' : 'Keep Practicing!'}
            </h3>
            
            {results.passed ? (
              <div className="grid md:grid-cols-3 gap-6 mt-6">
                <div className="text-center">
                  <p className="text-sm text-gray-400">Aptitude Score</p>
                  <p className="text-3xl font-bold text-blue-400">{results.aptitudeScore}%</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-400">Technical Score</p>
                  <p className="text-3xl font-bold text-teal-400">{results.technicalScore}%</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-400">Overall Score</p>
                  <p className="text-4xl font-bold text-indigo-400">{results.overallScore}%</p>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-sm text-gray-400">Aptitude Score</p>
                <p className="text-3xl font-bold text-orange-400">{results.aptitudeScore}%</p>
                <p className="text-sm text-gray-500 mt-2">Minimum required: 60%</p>
              </div>
            )}
          </div>

          <div className="card">
            <h4 className="font-semibold text-lg mb-2">🤖 Interview Feedback</h4>
            <p className="text-gray-300 leading-relaxed">
              {results.feedback || results.message}
            </p>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={() => {
                setCurrentRound(0);
                setResults(null);
                setAptitudeAnswers({});
                setTechnicalAnswers({});
                setTimeSpent(0);
              }} 
              className="btn-primary flex-1"
            >
              Take Another Interview
            </button>
            <button 
              onClick={() => {
                setCurrentRound(1);
                setResults(null);
                setAptitudeAnswers({});
                setTechnicalAnswers({});
                setTimeSpent(0);
              }} 
              className="btn-secondary flex-1"
            >
              Retry {category}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
