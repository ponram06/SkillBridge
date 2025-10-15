import React, { useState, useRef, useEffect } from 'react';
import { getChatResponse, isRealAIConfigured } from '../services/aiService';
import { getPersonalizedAdvice, getUserProgress } from '../services/userProgressService';

const QUICK_PROMPTS = [
  'I am going for interview to Google office for pen testing so can I get the job?',
  'What are my weak areas I need to improve?',
  'How can I improve my interview performance?',
  'What skills should I focus on next?',
  'Am I ready for my target role?',
  'Show me my learning progress',
];

export default function ChatMentor() {
  const [userProgress] = useState(getUserProgress());
  
  const getInitialMessage = () => {
    const progress = getUserProgress();
    const avgScore = progress.interviews.averageScore;
    const completedInterviews = progress.interviews.completed;
    
    return `Hi! I'm your SkillBridge AI mentor 🤖\n\nBased on your progress:\n• ${completedInterviews} interviews completed (${avgScore}% avg score)\n• Current goal: ${progress.learningPath.currentGoal}\n• Learning streak: ${progress.learningPath.streak} days\n\nI have access to your SkillBridge data and can provide personalized career advice. What would you like to know?`;
  };
  
  const [messages, setMessages] = useState([
    { from: 'ai', text: getInitialMessage(), timestamp: new Date() },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const send = async (text = input) => {
    const messageText = text.trim();
    if (!messageText) return;
    
    const user = { from: 'me', text: messageText, timestamp: new Date() };
    setMessages(m => [...m, user]);
    setInput('');
    setIsTyping(true);
    
    try {
      // Get personalized advice based on user progress
      let aiResponse;
      
      // Check if this is a career-related question that should use personalized data
      const careerKeywords = ['job', 'career', 'interview', 'skill', 'google', 'company', 'position', 'role', 'improve', 'weak', 'strong'];
      const isCareerQuestion = careerKeywords.some(keyword => 
        messageText.toLowerCase().includes(keyword)
      );
      
      if (isCareerQuestion) {
        // Use personalized advice
        aiResponse = getPersonalizedAdvice(messageText);
      } else {
        // Use regular AI response for general questions
        const conversationHistory = messages.map(msg => ({
          role: msg.from === 'me' ? 'user' : 'assistant',
          content: msg.text
        }));
        aiResponse = await getChatResponse(messageText, conversationHistory);
      }
      
      const reply = { from: 'ai', text: aiResponse, timestamp: new Date() };
      setMessages(m => [...m, reply]);
    } catch (error) {
      console.error('AI Error:', error);
      const errorReply = { 
        from: 'ai', 
        text: '⚠️ Sorry, I encountered an error. Please check your API configuration or try again.', 
        timestamp: new Date() 
      };
      setMessages(m => [...m, errorReply]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickPrompt = (prompt) => {
    setInput(prompt);
    send(prompt);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="glass rounded-xl p-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-2xl">
            🤖
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg">AI Career Mentor</h3>
            <p className="text-sm text-gray-400">Always here to help you succeed</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="flex items-center gap-2 text-xs text-teal-400">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
              Online
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/40">
              {isRealAIConfigured() ? '✨ Real AI' : '🎭 Mock AI'}
            </span>
          </div>
        </div>
        
        {/* AI Setup Notice */}
        {!isRealAIConfigured() && (
          <div className="mt-3 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg text-sm">
            <p className="text-blue-300">
              💡 <strong>Tip:</strong> Currently using mock responses. To enable real AI:
            </p>
            <ol className="text-blue-200/80 text-xs mt-2 ml-4 space-y-1">
              <li>1. Read <code className="bg-blue-500/20 px-1 rounded">AI_SETUP_GUIDE.md</code></li>
              <li>2. Get an API key (OpenAI or Gemini)</li>
              <li>3. Add to <code className="bg-blue-500/20 px-1 rounded">.env.local</code></li>
              <li>4. Restart the dev server</li>
            </ol>
          </div>
        )}
      </div>

      {/* Chat Container */}
      <div className="glass rounded-xl overflow-hidden" style={{ height: '60vh' }}>
        <div ref={listRef} className="h-full overflow-y-auto p-4 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] sm:max-w-[70%] ${m.from === 'me' ? 'chat-bubble-user' : 'chat-bubble-ai'} slide-in-${m.from === 'me' ? 'right' : 'left'}`}>
                <p className="whitespace-pre-line">{m.text}</p>
                <span className="text-xs opacity-60 mt-1 block">
                  {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="chat-bubble-ai">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Prompts */}
      {messages.length === 1 && (
        <div className="flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickPrompt(prompt)}
              className="text-sm px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/50 text-gray-300 transition-all"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input Area */}
      <div className="glass rounded-xl p-3">
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder="Type your question... (Press Enter to send)"
            className="flex-1 bg-transparent border-0 outline-none resize-none max-h-24 text-gray-100"
            rows={1}
            disabled={isTyping}
          />
          <button 
            onClick={() => send()} 
            disabled={!input.trim() || isTyping}
            className="btn-primary shrink-0"
          >
            <span className="text-lg">📤</span>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
