import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import InvestoAIWidget from './components/ai/InvestoAIWidget';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import AIPage from './pages/AIPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const location = useLocation();
  const isAIPage = location.pathname === '/ai';

  return (
    <div className="app-shell">
      <ScrollToTop />
      {!isAIPage && <Navbar />}

      <div className="app-main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/ai" element={<AIPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>

      {!isAIPage && <Footer />}
      {!isAIPage && <InvestoAIWidget />}
    </div>
  );
}
