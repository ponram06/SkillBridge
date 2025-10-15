import React, { useState } from 'react';
import { analyzePortfolio, isRealAIConfigured } from '../services/aiService';
import { getUserProgress, updateSkillProgress } from '../services/userProgressService';

export default function PortfolioAnalyzer() {
  const [gh, setGh] = useState('');
  const [li, setLi] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState(null);

  const analyze = async () => {
    if (!gh) {
      setError('Please enter a GitHub username');
      return;
    }
    
    setIsAnalyzing(true);
    setAnalysis(null);
    setError(null);

    try {
      // Build GitHub URL
      const githubUrl = gh.includes('github.com') ? gh : `https://github.com/${gh}`;
      const linkedinUrl = li || '';
      
      // Call real AI service
      const result = await analyzePortfolio(githubUrl, linkedinUrl);
      
      // Update user progress based on analysis
      if (result.techStack && result.techStack.length > 0) {
        result.techStack.forEach(tech => {
          updateSkillProgress(tech, 5); // Small progress for portfolio analysis
        });
      }
      
      // Format for display with enhanced recommendations
      const formattedAnalysis = {
        githubScore: result.githubScore,
        linkedinScore: result.linkedinScore,
        overallScore: result.overallScore,
        suggestions: result.recommendations.map((rec, i) => ({
          category: i < 2 ? 'GitHub' : i < 4 ? 'LinkedIn' : 'General',
          icon: i < 2 ? '🐛' : i < 4 ? '💼' : '🎓',
          tip: rec,
          priority: i < 3 ? 'high' : 'medium',
        })),
        strengths: result.strengths,
        improvements: result.recommendations.slice(0, 2),
        careerPaths: result.careerPaths || [],
        techStack: result.techStack || [],
        summary: result.summary || '',
        githubData: result.githubData,
        courseRecommendations: generateCourseRecommendations(result),
        interestAnalysis: analyzeInterests(result),
      };
      
      setAnalysis(formattedAnalysis);
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err.message || 'Failed to analyze portfolio. Please check the username and try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-400';
    if (score >= 70) return 'text-teal-400';
    if (score >= 50) return 'text-yellow-400';
    return 'text-orange-400';
  };

  const getScoreLabel = (score) => {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Average';
    return 'Needs Work';
  };
  
  const generateCourseRecommendations = (analysisResult) => {
    const courses = [];
    const techStack = analysisResult.techStack || [];
    const score = analysisResult.overallScore || 0;
    
    // Recommend courses based on tech stack and score
    if (techStack.includes('JavaScript') || techStack.includes('React')) {
      courses.push({
        title: 'Advanced React Patterns',
        provider: 'Frontend Masters',
        difficulty: 'Intermediate',
        reason: 'Enhance your React skills with advanced patterns and performance optimization'
      });
    }
    
    if (techStack.includes('Python')) {
      courses.push({
        title: 'Python for Data Science',
        provider: 'Coursera',
        difficulty: 'Beginner',
        reason: 'Expand into data science with your Python foundation'
      });
    }
    
    if (score < 70) {
      courses.push({
        title: 'System Design Interview',
        provider: 'Educative',
        difficulty: 'Advanced',
        reason: 'Critical for senior developer roles and technical interviews'
      });
    }
    
    // Always recommend soft skills
    courses.push({
      title: 'Technical Communication',
      provider: 'LinkedIn Learning',
      difficulty: 'Beginner',
      reason: 'Essential for career advancement and team collaboration'
    });
    
    return courses.slice(0, 4); // Limit to 4 recommendations
  };
  
  const analyzeInterests = (analysisResult) => {
    const techStack = analysisResult.techStack || [];
    const interests = [];
    
    if (techStack.includes('React') || techStack.includes('JavaScript')) {
      interests.push('Frontend Development');
    }
    if (techStack.includes('Python') || techStack.includes('Node.js')) {
      interests.push('Backend Development');
    }
    if (techStack.includes('Machine Learning') || techStack.includes('TensorFlow')) {
      interests.push('AI/ML Engineering');
    }
    if (techStack.includes('Docker') || techStack.includes('Kubernetes')) {
      interests.push('DevOps Engineering');
    }
    
    return interests.length > 0 ? interests : ['Full-Stack Development', 'Software Engineering'];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-2">
          <span className="text-3xl mr-2">🧰</span>
          Portfolio Analyzer
        </h2>
        <p className="text-gray-400">Get AI-powered insights on your GitHub and LinkedIn profiles</p>
      </div>

      {/* Input Form */}
      <div className="card">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <span className="text-lg">🐛</span>
              GitHub Username
            </label>
            <input 
              value={gh} 
              onChange={e => setGh(e.target.value)} 
              placeholder="e.g., octocat or github.com/octocat"
              className="w-full"
              disabled={isAnalyzing}
              onKeyDown={e => e.key === 'Enter' && analyze()}
            />
            <p className="text-xs text-gray-500 mt-1">Username or full GitHub URL</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <span className="text-lg">🔗</span>
              LinkedIn Profile URL
            </label>
            <input 
              value={li} 
              onChange={e => setLi(e.target.value)} 
              placeholder="https://linkedin.com/in/yourname"
              className="w-full"
              disabled={isAnalyzing}
            />
            <p className="text-xs text-gray-500 mt-1">Your LinkedIn profile URL</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={analyze} 
            disabled={!gh || isAnalyzing}
            className="btn-primary flex-1 md:flex-none"
          >
            {isAnalyzing ? (
              <>
                <span className="animate-spin">♻️</span>
                Analyzing...
              </>
            ) : (
              <>
                <span>🔍</span>
                Analyze Portfolio
              </>
            )}
          </button>
          
          <span className="text-xs px-2 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
            {isRealAIConfigured() ? '✨ AI + GitHub API' : '🧠 GitHub API Only'}
          </span>
        </div>
        
        {!isRealAIConfigured() && (
          <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-sm">
            <p className="text-yellow-300">
              💡 <strong>Using GitHub API only.</strong> Add an AI API key for deeper career insights and personalized recommendations.
            </p>
          </div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="card bg-red-500/10 border-red-500/30">
          <div className="flex items-start gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <h4 className="font-semibold text-red-300 mb-1">Analysis Error</h4>
              <p className="text-red-200 text-sm">{error}</p>
              <p className="text-red-300/70 text-xs mt-2">
                Tip: Make sure the GitHub username is correct (e.g., "octocat" not "@octocat")
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {isAnalyzing && (
        <div className="card text-center py-12">
          <div className="text-6xl mb-4 animate-bounce">🔍</div>
          <h3 className="text-xl font-bold mb-2">Analyzing Your Portfolio...</h3>
          <p className="text-gray-400">This may take a few moments</p>
          <div className="mt-6 max-w-md mx-auto">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '100%' }} />
            </div>
          </div>
        </div>
      )}

      {/* Analysis Results */}
      {analysis && !isAnalyzing && (
        <div className="space-y-4">
          {/* Score Overview */}
          <div className="card">
            <h3 className="font-semibold text-lg mb-4">🎯 Portfolio Score</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="glass rounded-xl p-4 text-center">
                <p className="text-sm text-gray-400 mb-2">GitHub</p>
                <p className={`text-4xl font-bold ${getScoreColor(analysis.githubScore)}`}>
                  {analysis.githubScore}
                </p>
                <p className="text-xs text-gray-500 mt-1">{getScoreLabel(analysis.githubScore)}</p>
                <div className="mt-3 progress-bar h-1">
                  <div className="progress-fill" style={{ width: `${analysis.githubScore}%` }} />
                </div>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <p className="text-sm text-gray-400 mb-2">LinkedIn</p>
                <p className={`text-4xl font-bold ${getScoreColor(analysis.linkedinScore)}`}>
                  {analysis.linkedinScore}
                </p>
                <p className="text-xs text-gray-500 mt-1">{getScoreLabel(analysis.linkedinScore)}</p>
                <div className="mt-3 progress-bar h-1">
                  <div className="progress-fill" style={{ width: `${analysis.linkedinScore}%` }} />
                </div>
              </div>
              <div className="glass rounded-xl p-4 text-center bg-gradient-to-br from-indigo-600/20 to-purple-600/20">
                <p className="text-sm text-gray-400 mb-2">Overall Score</p>
                <p className={`text-5xl font-bold ${getScoreColor(analysis.overallScore)}`}>
                  {analysis.overallScore}
                </p>
                <p className="text-xs text-gray-500 mt-1">{getScoreLabel(analysis.overallScore)}</p>
                <div className="mt-3 progress-bar h-1">
                  <div className="progress-fill" style={{ width: `${analysis.overallScore}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* AI-Generated Summary */}
          {analysis.summary && (
            <div className="card bg-gradient-to-br from-indigo-600/10 to-purple-600/10 border-indigo-500/30">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <span className="text-xl">🤖</span> AI Analysis Summary
              </h4>
              <p className="text-gray-300 leading-relaxed">{analysis.summary}</p>
            </div>
          )}

          {/* Career Paths & Tech Stack */}
          {(analysis.careerPaths?.length > 0 || analysis.techStack?.length > 0) && (
            <div className="grid md:grid-cols-2 gap-4">
              {analysis.careerPaths?.length > 0 && (
                <div className="card">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <span className="text-xl">🎯</span> Suggested Career Paths
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.careerPaths.map((path, i) => (
                      <span key={i} className="badge bg-teal-500/20 text-teal-300 border-teal-500/40">
                        {path}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {analysis.techStack?.length > 0 && (
                <div className="card">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <span className="text-xl">🛠️</span> Your Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.techStack.map((tech, i) => (
                      <span key={i} className="badge bg-indigo-500/20 text-indigo-300 border-indigo-500/40">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Strengths & Improvements */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="card">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <span className="text-xl">✅</span> Strengths
              </h4>
              <ul className="space-y-2">
                {analysis.strengths.map((s, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <span className="text-teal-400">•</span> {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <span className="text-xl">💡</span> Areas to Improve
              </h4>
              <ul className="space-y-2">
                {analysis.improvements.map((imp, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <span className="text-indigo-400">•</span> {imp}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interest Analysis */}
          {analysis.interestAnalysis && analysis.interestAnalysis.length > 0 && (
            <div className="card bg-gradient-to-br from-purple-600/10 to-pink-600/10 border-purple-500/30">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <span className="text-xl">🎯</span> Detected Interests
              </h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {analysis.interestAnalysis.map((interest, i) => (
                  <span key={i} className="badge bg-purple-500/20 text-purple-300 border-purple-500/40">
                    {interest}
                  </span>
                ))}
              </div>
              <p className="text-gray-300 text-sm">
                Based on your GitHub activity, you seem interested in these areas. Consider specializing further!
              </p>
            </div>
          )}

          {/* Course Recommendations */}
          {analysis.courseRecommendations && analysis.courseRecommendations.length > 0 && (
            <div className="card">
              <h4 className="font-semibold mb-4 flex items-center gap-2">
                <span className="text-xl">📚</span> Recommended Courses
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                {analysis.courseRecommendations.map((course, i) => (
                  <div key={i} className="glass rounded-lg p-4 hover-lift hover-glow">
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="font-medium text-white">{course.title}</h5>
                      <span className={`badge text-xs ${
                        course.difficulty === 'Advanced' ? 'bg-red-500/20 text-red-300' :
                        course.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-300' :
                        'bg-green-500/20 text-green-300'
                      }`}>
                        {course.difficulty}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mb-2">{course.provider}</p>
                    <p className="text-xs text-gray-300">{course.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actionable Suggestions */}
          <div className="card">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <span className="text-xl">🚀</span>
              Actionable Recommendations
            </h3>
            <div className="space-y-3">
              {analysis.suggestions.map((suggestion, i) => (
                <div key={i} className="glass rounded-lg p-4 hover-lift hover-glow">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{suggestion.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{suggestion.tip}</span>
                        <span className={`badge text-xs ${
                          suggestion.priority === 'high' 
                            ? 'bg-red-500/20 text-red-300' 
                            : 'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {suggestion.priority === 'high' ? '🔥 High Priority' : '⚠️ Medium'}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400">Category: {suggestion.category}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Re-analyze Button */}
          <div className="text-center">
            <button 
              onClick={() => setAnalysis(null)} 
              className="btn-secondary"
            >
              Analyze Another Portfolio
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!analysis && !isAnalyzing && (
        <div className="card text-center py-12">
          <div className="text-6xl mb-4 opacity-50">🧰</div>
          <h3 className="text-xl font-bold mb-2">Ready to Analyze</h3>
          <p className="text-gray-400">Enter your GitHub username or LinkedIn URL above to get started</p>
        </div>
      )}
    </div>
  );
}
