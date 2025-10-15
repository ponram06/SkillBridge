import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Footer from './components/Footer.jsx';

const Dashboard = lazy(() => import('./components/Dashboard.jsx'));
const ChatMentor = lazy(() => import('./components/ChatMentor.jsx'));
const ComprehensiveInterview = lazy(() => import('./components/ComprehensiveInterview.jsx'));
const LearningPath = lazy(() => import('./components/LearningPath.jsx'));
const PortfolioAnalyzer = lazy(() => import('./components/PortfolioAnalyzer.jsx'));
const CommunityHub = lazy(() => import('./components/CommunityHub.jsx'));

// Loading skeleton component
const LoadingFallback = () => (
  <div className="space-y-6 page-enter">
    <div className="skeleton h-8 w-64 rounded-lg"></div>
    <div className="grid-responsive">
      {[1, 2, 3].map(i => (
        <div key={i} className="skeleton-shimmer h-48 rounded-xl"></div>
      ))}
    </div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-900 text-gray-100">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Suspense fallback={<LoadingFallback />}>
              <div className="page-enter">
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/chat-mentor" element={<ChatMentor />} />
                  <Route path="/mock-interview" element={<ComprehensiveInterview />} />
                  {/* Redirect old interview routes to mock interview */}
                  <Route path="/comprehensive-interview" element={<Navigate to="/mock-interview" replace />} />
                  <Route path="/emotion-interview" element={<Navigate to="/mock-interview" replace />} />
                  <Route path="/learning-path" element={<LearningPath />} />
                  <Route path="/portfolio-analyzer" element={<PortfolioAnalyzer />} />
                  <Route path="/community" element={<CommunityHub />} />
                  <Route path="*" element={
                    <div className="card text-center py-12">
                      <div className="text-6xl mb-4">🔍</div>
                      <h2 className="text-2xl font-bold mb-2">Page Not Found</h2>
                      <p className="text-gray-400">The page you're looking for doesn't exist.</p>
                    </div>
                  } />
                </Routes>
              </div>
            </Suspense>
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
