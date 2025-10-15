# 🚀 SkillBridge - AI-Powered Career Development Platform

<div align="center">
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-5.4.8-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4.14-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" />
</div>

<br />

A professional, full-featured career development platform built with modern web technologies. SkillBridge helps engineering students and job seekers prepare for their dream careers through AI-powered tools, interactive simulations, and structured learning paths.

> **Note:** This is a functional prototype demonstrating advanced React patterns, UI/UX best practices, and modern web development techniques. No backend or authentication is required.

## ✨ Key Features

### 🎯 Core Modules

1. **📊 Dashboard** - Comprehensive career readiness overview with real-time stats, progress tracking, and personalized insights
2. **🤖 AI Chat Mentor** - Interactive AI assistant providing career guidance, resume tips, certification advice, and interview preparation
3. **🎤 Mock Interview Simulator** - Practice technical interviews across multiple domains (Frontend, Backend, Data Science, Cybersecurity) with intelligent AI feedback
4. **🎭 Emotion-Aware Interview** - Advanced interview practice with simulated emotion detection and confidence analysis using webcam integration
5. **🗺️ Learning Path Generator** - Structured, interactive roadmaps for Web Development, AI/ML, and Cybersecurity with progress tracking
6. **🧰 Portfolio Analyzer** - AI-powered analysis of GitHub and LinkedIn profiles with actionable recommendations and scoring
7. **👥 Community Hub** - Connect with peers, track leaderboards, view activity feeds, and find study partners

### 💎 Advanced Features

- **🌙 Dark Theme** - Professional dark UI with glassmorphism effects
- **⚡ Performance Optimized** - Lazy loading, code splitting, and optimized bundle size
- **📱 Fully Responsive** - Mobile-first design that works on all devices
- **🎨 Smooth Animations** - Custom CSS animations and transitions for polished UX
- **♿ Accessibility** - Semantic HTML and ARIA labels for better accessibility
- **🔄 Real-time Feedback** - Instant AI simulations without backend dependencies
- **📈 Progress Tracking** - Visual progress indicators and achievement milestones
- **🎯 Error Boundaries** - Graceful error handling with user-friendly messages

## 🛠️ Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS 3
- **Routing:** React Router DOM 6
- **Webcam:** react-webcam
- **State Management:** React Hooks (useState, useEffect, useMemo)

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🤖 AI Integration (Optional)

**By default, SkillBridge uses mock AI responses** for demonstration purposes. To enable **real AI** with OpenAI GPT or Google Gemini:

### Quick Setup

1. **Copy environment file:**
   ```bash
   cp .env.example .env.local
   ```

2. **Get an API key:**
   - **OpenAI:** [platform.openai.com/api-keys](https://platform.openai.com/api-keys) (Recommended)
   - **Google Gemini:** [makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey) (Free tier)

3. **Add your key to `.env.local`:**
   ```env
   VITE_OPENAI_API_KEY=sk-proj-your-key-here
   # OR
   VITE_GEMINI_API_KEY=AIza-your-key-here
   ```

4. **Enable real AI in `src/services/aiService.js`** (follow inline comments)

5. **Restart dev server:**
   ```bash
   npm run dev
   ```

📖 **For detailed instructions, see [AI_SETUP_GUIDE.md](./AI_SETUP_GUIDE.md)**

> **Note:** Mock AI provides intelligent keyword-based responses and works without any setup. Real AI requires API keys and may incur costs.

## 🎨 Design Philosophy

- **Dark Theme:** Eye-friendly dark UI with glassmorphism effects
- **Responsive:** Mobile-first design that works on all devices
- **Smooth UX:** Lazy loading, suspense boundaries, and error handling
- **Modern:** Latest React patterns with hooks and functional components

## 🏗️ Project Structure

```
skillbridge/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Dashboard.jsx
│   │   ├── ChatMentor.jsx
│   │   ├── MockInterview.jsx
│   │   ├── EmotionInterview.jsx
│   │   ├── LearningPath.jsx
│   │   ├── PortfolioAnalyzer.jsx
│   │   ├── CommunityHub.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Footer.jsx
│   │   └── ErrorBoundary.jsx
│   ├── data/            # Static data
│   │   └── learningPaths.js
│   ├── services/        # AI & API services
│   │   └── aiService.js
│   ├── App.jsx          # Main app component
│   ├── App.css          # Global styles
│   └── index.jsx        # Entry point
├── .env.example         # Environment variables template
├── .gitignore
├── AI_SETUP_GUIDE.md    # AI integration guide
├── CONTRIBUTING.md      # Contribution guidelines
├── DEPLOYMENT.md        # Deployment instructions
├── README.md
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🚀 Key Features Explained

### AI Chat Mentor
- Context-aware responses about certifications, resume, LinkedIn, and projects
- Keyword-based intelligent reply system
- Persistent chat history during session

### Mock Interview
- Multiple categories: Frontend, Backend, Data Science, Cybersecurity
- Real-time answer submission
- AI-generated feedback with scoring

### Emotion Interview
- Webcam integration for real-time emotion detection simulation
- Graceful fallback when camera is unavailable
- Comprehensive feedback summary with confidence metrics

### Learning Path
- Curated learning roadmaps for popular tech domains
- Stage-based progression with duration estimates
- Detailed topic breakdowns for each stage

## 🔧 Configuration

### Tailwind CSS
Custom theme with dark mode support, custom colors, and glassmorphism utilities defined in `tailwind.config.js`.

### Vite
Fast development server with HMR (Hot Module Replacement) configured in `vite.config.js`.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🐛 Error Handling

- **ErrorBoundary Component:** Catches React errors and displays user-friendly messages
- **Webcam Fallback:** Graceful degradation when camera access is denied
- **Lazy Loading:** Suspense boundaries with loading states

## 🎯 Future Enhancements

- [ ] Real AI integration (OpenAI, Gemini)
- [ ] Backend API for data persistence
- [ ] User authentication
- [ ] Real emotion detection using face-api.js
- [ ] Actual video interviewer with AI voice
- [ ] GitHub/LinkedIn API integration for portfolio analysis
- [ ] Real-time community features

## 👨‍💻 Development

```bash
# Run in development mode with hot reload
npm run dev

# Build optimized production bundle
npm run build

# Lint and format code (if configured)
npm run lint
```

## 📄 License

MIT License - Feel free to use this for learning and projects!

## 🤝 Contributing

This is a prototype build. Contributions and suggestions are welcome!

---

**Built with ❤️ using React + Vite + Tailwind CSS**
