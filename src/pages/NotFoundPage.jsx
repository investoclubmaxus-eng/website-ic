import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div className="v-wrap nf-content">
        <span className="nf-kicker">404 ERROR</span>
        <h1 className="nf-h1">Page Not Located</h1>
        <p className="nf-p">
          The requested luxury residence, analysis, or directory page could not be found. It may have moved or been renamed.
        </p>
        <div className="nf-actions">
          <Link to="/" className="v-btn gold">
            <Home size={16} />
            <span>Return to Homepage</span>
          </Link>
          <Link to="/projects" className="v-btn ghost">
            <Compass size={16} />
            <span>Explore All Projects</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
