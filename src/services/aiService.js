/**
 * AI Service - Centralized AI API Integration
 * Supports: OpenAI, Google Gemini, Anthropic Claude
 * 
 * To use real AI:
 * 1. Create .env.local file
 * 2. Add your API key: VITE_OPENAI_API_KEY=your_key_here
 * 3. Uncomment the real API functions below
 */

// ============================================
// CONFIGURATION
// ============================================

const AI_CONFIG = {
  provider: 'openrouter', // Using OpenRouter for multi-model access
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || '',
  openaiApiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  geminiApiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
  model: 'openai/gpt-3.5-turbo', // OpenRouter model format
  maxTokens: 800,
  temperature: 0.7,
};

// ============================================
// REAL AI IMPLEMENTATIONS
// ============================================

/**
 * OpenRouter API Integration (Multi-Model Access)
 * Supports GPT-4, Claude, Gemini, and more
 */
async function callOpenRouter(messages) {
  if (!AI_CONFIG.apiKey) {
    throw new Error('OpenRouter API key not configured. Add VITE_OPENROUTER_API_KEY to .env.local');
  }

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AI_CONFIG.apiKey}`,
        'HTTP-Referer': window.location.origin,
        'X-Title': 'SkillBridge',
      },
      body: JSON.stringify({
        model: AI_CONFIG.model,
        messages: messages,
        max_tokens: AI_CONFIG.maxTokens,
        temperature: AI_CONFIG.temperature,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`OpenRouter API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('OpenRouter API Error:', error);
    throw error;
  }
}

/**
 * OpenAI GPT Integration (Direct)
 */
async function callOpenAI(messages) {
  if (!AI_CONFIG.openaiApiKey) {
    throw new Error('OpenAI API key not configured. Add VITE_OPENAI_API_KEY to .env.local');
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AI_CONFIG.openaiApiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: messages,
        max_tokens: AI_CONFIG.maxTokens,
        temperature: AI_CONFIG.temperature,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw error;
  }
}

/**
 * Google Gemini Integration
 * Uncomment this function to use Google Gemini API
 */
async function callGemini(prompt) {
  if (!AI_CONFIG.geminiApiKey) {
    throw new Error('Gemini API key not configured. Add VITE_GEMINI_API_KEY to .env.local');
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${AI_CONFIG.geminiApiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }]
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
}

// ============================================
// MOCK AI RESPONSES (Currently Active)
// ============================================

const mockResponses = {
  greeting: [
    "Hello! I'm your AI career mentor. How can I help you today?",
    "Hi there! Ready to boost your career? What would you like to know?",
    "Welcome! I'm here to guide you on your career journey. What's on your mind?",
  ],
  resume: [
    "For a strong resume:\n\n1. **Start with a powerful summary** - 2-3 lines highlighting your key skills\n2. **Use action verbs** - 'Developed', 'Led', 'Implemented'\n3. **Quantify achievements** - '25% performance improvement', 'Led team of 5'\n4. **Tailor to the job** - Match keywords from job description\n5. **Keep it concise** - 1 page for <5 years experience, 2 pages max\n\nWant me to review specific sections?",
    "Great question! Here are resume best practices:\n\n✅ **Technical Skills Section** - List relevant technologies\n✅ **Project Highlights** - 2-3 key projects with impact\n✅ **Clean Format** - ATS-friendly, consistent spacing\n✅ **No Typos** - Proofread multiple times\n✅ **PDF Format** - Always submit as PDF\n\nNeed help with any specific section?",
  ],
  interview: [
    "Interview preparation tips:\n\n**Technical Prep:**\n- Practice coding on LeetCode/HackerRank\n- Review fundamentals (DS, Algo, System Design)\n- Prepare 2-3 projects to discuss in depth\n\n**Behavioral Prep:**\n- Use STAR method (Situation, Task, Action, Result)\n- Prepare stories for: leadership, conflict, failure\n- Research the company culture\n\n**Day Before:**\n- Good night's sleep\n- Prepare questions to ask interviewer\n- Test your setup (for virtual interviews)\n\nWhat type of role are you preparing for?",
    "Let's ace that interview! 🎯\n\n**Common Mistakes to Avoid:**\n❌ Not asking questions\n❌ Speaking negatively about past employers\n❌ Not preparing examples\n❌ Appearing disinterested\n\n**Do This Instead:**\n✅ Show enthusiasm\n✅ Listen carefully before answering\n✅ Give specific examples\n✅ Follow up with a thank you email\n\nWant to practice specific questions?",
  ],
  skills: [
    "For software engineering roles, focus on:\n\n**Core Skills:**\n- Programming (Python, JavaScript, Java)\n- Data Structures & Algorithms\n- Git/Version Control\n- SQL/Databases\n\n**In-Demand Tech:**\n- React, Node.js (Full-stack)\n- Docker, Kubernetes (DevOps)\n- AWS/Azure (Cloud)\n- Machine Learning basics\n\n**Soft Skills:**\n- Problem solving\n- Communication\n- Teamwork\n- Adaptability\n\nWhich area would you like to dive deeper into?",
  ],
  portfolio: [
    "Build an impressive portfolio:\n\n**Projects to Include:**\n1. Full-stack web app (MERN/MEAN)\n2. API integration project\n3. Data visualization dashboard\n4. Mobile app or Chrome extension\n\n**Best Practices:**\n- Live demos + GitHub links\n- Clear README with screenshots\n- Explain your problem-solving approach\n- Show impact/results\n- Keep code clean and documented\n\n**Hosting:**\n- GitHub Pages (static sites)\n- Vercel/Netlify (React/Next.js)\n- Heroku/Railway (Full-stack)\n\nWhat kind of project are you working on?",
  ],
  default: [
    "That's an interesting question! Could you provide more details so I can give you better guidance?",
    "I'd love to help with that! Can you elaborate a bit more on what specific aspect you're interested in?",
    "Great topic! Let me think about the best way to address this. What's your current situation?",
  ],
};

function getMockResponse(userMessage) {
  const message = userMessage.toLowerCase();
  
  if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
    return mockResponses.greeting[Math.floor(Math.random() * mockResponses.greeting.length)];
  } else if (message.includes('resume') || message.includes('cv')) {
    return mockResponses.resume[Math.floor(Math.random() * mockResponses.resume.length)];
  } else if (message.includes('interview') || message.includes('preparation')) {
    return mockResponses.interview[Math.floor(Math.random() * mockResponses.interview.length)];
  } else if (message.includes('skill') || message.includes('learn') || message.includes('technology')) {
    return mockResponses.skills[Math.floor(Math.random() * mockResponses.skills.length)];
  } else if (message.includes('portfolio') || message.includes('project') || message.includes('github')) {
    return mockResponses.portfolio[Math.floor(Math.random() * mockResponses.portfolio.length)];
  } else {
    return mockResponses.default[Math.floor(Math.random() * mockResponses.default.length)];
  }
}

// ============================================
// MAIN AI SERVICE FUNCTIONS
// ============================================

/**
 * Send a chat message and get AI response
 * @param {string} userMessage - The user's message
 * @param {Array} conversationHistory - Previous messages (optional)
 * @returns {Promise<string>} AI response
 */
export async function getChatResponse(userMessage, conversationHistory = []) {
  // Simulate network delay for realistic feel
  await new Promise(resolve => setTimeout(resolve, 800));

  // TO USE REAL AI: Uncomment one of the sections below and add your API key

  // Use OpenRouter if API key is configured
  if (AI_CONFIG.provider === 'openrouter' && AI_CONFIG.apiKey) {
    try {
      const messages = [
        { role: 'system', content: 'You are an AI career mentor helping students prepare for tech jobs. Provide concise, actionable, and personalized advice. Be encouraging and specific.' },
        ...conversationHistory,
        { role: 'user', content: userMessage }
      ];
      return await callOpenRouter(messages);
    } catch (error) {
      console.error('AI Error, falling back to mock response:', error);
      return getMockResponse(userMessage) + '\n\n⚠️ (Using fallback response due to API error)';
    }
  }

  // Use OpenAI directly if configured
  if (AI_CONFIG.provider === 'openai' && AI_CONFIG.openaiApiKey) {
    try {
      const messages = [
        { role: 'system', content: 'You are an AI career mentor helping students prepare for jobs. Provide concise, actionable advice.' },
        ...conversationHistory,
        { role: 'user', content: userMessage }
      ];
      return await callOpenAI(messages);
    } catch (error) {
      console.error('Falling back to mock response:', error);
      return getMockResponse(userMessage);
    }
  }

  // OPTION 2: Use Google Gemini
  /*
  if (AI_CONFIG.provider === 'gemini' && AI_CONFIG.geminiApiKey) {
    try {
      const prompt = `You are an AI career mentor. User asks: ${userMessage}\n\nProvide helpful, concise career guidance:`;
      return await callGemini(prompt);
    } catch (error) {
      console.error('Falling back to mock response:', error);
      return getMockResponse(userMessage);
    }
  }
  */

  // CURRENTLY ACTIVE: Mock responses
  return getMockResponse(userMessage);
}

/**
 * Analyze interview performance
 * @param {Array} questions - Interview questions
 * @param {Array} answers - User's answers
 * @returns {Promise<Object>} Analysis with feedback
 */
export async function analyzeInterview(questions, answers) {
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Mock analysis (replace with real AI for better feedback)
  const score = Math.floor(Math.random() * 30) + 70;
  
  return {
    overallScore: score,
    strengths: [
      'Clear communication',
      'Good technical knowledge',
      'Structured answers',
    ],
    improvements: [
      'Add more specific examples',
      'Mention quantifiable results',
      'Elaborate on problem-solving approach',
    ],
    feedback: `Great effort! You scored ${score}/100. Your technical understanding is solid, but try to provide more concrete examples from your experience. Practice the STAR method for behavioral questions.`,
  };
}

/**
 * Fetch GitHub profile data
 */
async function fetchGitHubProfile(username) {
  try {
    const profileResponse = await fetch(`https://api.github.com/users/${username}`);
    const reposResponse = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
    
    if (!profileResponse.ok) throw new Error('GitHub profile not found');
    
    const profile = await profileResponse.json();
    const repos = await reposResponse.json();
    
    return {
      profile: {
        name: profile.name,
        bio: profile.bio,
        public_repos: profile.public_repos,
        followers: profile.followers,
        following: profile.following,
        created_at: profile.created_at,
      },
      repos: repos.map(r => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        updated_at: r.updated_at,
      })),
    };
  } catch (error) {
    console.error('GitHub fetch error:', error);
    return null;
  }
}

/**
 * Analyze portfolio with AI
 * @param {string} githubUrl - GitHub profile URL
 * @param {string} linkedinUrl - LinkedIn profile URL
 * @returns {Promise<Object>} Portfolio analysis
 */
export async function analyzePortfolio(githubUrl, linkedinUrl) {
  // Extract GitHub username
  const githubMatch = githubUrl.match(/github\.com\/([^\/\?]+)/);
  const githubUsername = githubMatch ? githubMatch[1] : null;
  
  if (!githubUsername) {
    throw new Error('Invalid GitHub URL');
  }

  // Fetch real GitHub data
  const githubData = await fetchGitHubProfile(githubUsername);
  
  if (!githubData) {
    throw new Error('Could not fetch GitHub data');
  }

  // Use AI to analyze the portfolio
  if (AI_CONFIG.provider === 'openrouter' && AI_CONFIG.apiKey) {
    try {
      const analysisPrompt = `Analyze this developer's GitHub profile and provide career guidance:

**Profile:**
- Name: ${githubData.profile.name || 'Not provided'}
- Bio: ${githubData.profile.bio || 'No bio'}
- Public Repos: ${githubData.profile.public_repos}
- Followers: ${githubData.profile.followers}
- Account Age: ${new Date(githubData.profile.created_at).getFullYear()}

**Recent Repositories:**
${githubData.repos.slice(0, 5).map((r, i) => `${i + 1}. ${r.name} (${r.language || 'Unknown'}): ${r.description || 'No description'} - ⭐${r.stars}`).join('\n')}

**LinkedIn:** ${linkedinUrl}

Provide:
1. Overall score (0-100) for GitHub activity
2. LinkedIn presence score (estimate based on URL completeness: ${linkedinUrl ? '70-90' : '0'})
3. 5 specific, actionable recommendations
4. 3 key strengths
5. Suggested career paths based on their tech stack

Format as JSON:
{
  "githubScore": number,
  "linkedinScore": number,
  "overallScore": number,
  "recommendations": ["...", ...],
  "strengths": ["...", ...],
  "careerPaths": ["...", ...],
  "techStack": ["...", ...],
  "summary": "detailed analysis paragraph"
}`;

      const aiResponse = await callOpenRouter([
        { role: 'system', content: 'You are an expert technical recruiter and career advisor. Analyze GitHub profiles and provide honest, actionable feedback. Return valid JSON only.' },
        { role: 'user', content: analysisPrompt }
      ]);

      // Parse AI response
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const analysis = JSON.parse(jsonMatch[0]);
        return {
          ...analysis,
          githubData: githubData, // Include raw data for display
        };
      }
    } catch (error) {
      console.error('AI Analysis error:', error);
      // Fall through to mock analysis
    }
  }

  // Fallback: Basic analysis without AI
  const languageCount = new Set(githubData.repos.map(r => r.language).filter(Boolean)).size;
  const totalStars = githubData.repos.reduce((sum, r) => sum + r.stars, 0);
  const githubScore = Math.min(100, 
    (githubData.profile.public_repos * 2) + 
    (githubData.profile.followers * 1) + 
    (totalStars * 3) + 
    (languageCount * 5)
  );
  const linkedinScore = linkedinUrl ? 75 : 40;
  
  return {
    githubScore,
    linkedinScore,
    overallScore: Math.floor((githubScore + linkedinScore) / 2),
    recommendations: [
      'Add detailed README files with screenshots to your top 3 projects',
      `You have ${githubData.profile.public_repos} repos - focus on quality over quantity`,
      'Include live demo links and tech stack in each project',
      linkedinUrl ? 'Keep LinkedIn updated with your GitHub projects' : 'Create a LinkedIn profile to increase visibility',
      'Contribute to open-source projects in your main language',
    ],
    strengths: [
      `Active on GitHub with ${githubData.profile.public_repos} repositories`,
      languageCount > 3 ? `Versatile: works with ${languageCount} different languages` : 'Focused tech stack',
      totalStars > 5 ? `Repos have received ${totalStars} stars` : 'Building portfolio',
    ],
    careerPaths: ['Full-Stack Developer', 'Software Engineer', 'Web Developer'],
    techStack: [...new Set(githubData.repos.map(r => r.language).filter(Boolean))].slice(0, 5),
    summary: `Based on your GitHub profile, you have ${githubData.profile.public_repos} public repositories and ${githubData.profile.followers} followers. Your most used languages include ${[...new Set(githubData.repos.map(r => r.language).filter(Boolean))].slice(0, 3).join(', ')}. Continue building projects and focus on documentation to stand out.`,
    githubData: githubData,
  };
}

/**
 * Get learning path recommendations
 * @param {string} domain - Career domain (web, ml, cyber)
 * @param {string} currentLevel - User's current level
 * @returns {Promise<Array>} Recommended resources
 */
export async function getLearningRecommendations(domain, currentLevel = 'beginner') {
  await new Promise(resolve => setTimeout(resolve, 600));

  // This could be enhanced with real AI to provide personalized recommendations
  return {
    message: `Based on your profile, here are personalized recommendations for ${domain}.`,
    resources: [
      { name: 'Official Documentation', priority: 'high' },
      { name: 'Interactive Tutorials', priority: 'high' },
      { name: 'Build Projects', priority: 'medium' },
      { name: 'Join Communities', priority: 'low' },
    ],
  };
}

// Check if real AI is configured
export function isRealAIConfigured() {
  return !!(AI_CONFIG.apiKey || AI_CONFIG.openaiApiKey || AI_CONFIG.geminiApiKey);
}

export default {
  getChatResponse,
  analyzeInterview,
  analyzePortfolio,
  getLearningRecommendations,
  isRealAIConfigured,
};
