import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/projectsData';
import ProjectCard from '../projects/ProjectCard';
import './FeaturedProjects.css';

const TABS = [
  { id: 'all', label: 'All Featured' },
  { id: 'new', label: 'New Launches' },
  { id: 'rtm', label: 'Ready to Move' },
  { id: 'brand', label: 'Branded Residences' },
  { id: 'ultra', label: '₹10 Cr+ Ultra Luxury' }
];

export default function FeaturedProjects() {
  const [activeTab, setActiveTab] = useState('all');

  const allProjects = PROJECTS_DATA.projects || [];

  const filtered = allProjects.filter(p => {
    if (activeTab === 'all') return p.featured || p.home || (p.score && p.score >= 4.5);
    if (activeTab === 'new') return p.status === 'New Launch' || (p.cats && p.cats.includes('new'));
    if (activeTab === 'rtm') return p.status === 'Ready to Move' || (p.cats && p.cats.includes('ready'));
    if (activeTab === 'brand') return p.cats && p.cats.includes('brand');
    if (activeTab === 'ultra') return (p.priceFromCr && p.priceFromCr >= 10) || (p.cats && p.cats.includes('ultra'));
    return true;
  }).slice(0, 6);

  return (
    <section className="v-sec v-paper featured-sec" id="assets">
      <div className="v-wrap">
        <div className="v-head">
          <div>
            <p className="v-eyebrow">Curated Luxury Portfolios</p>
            <h2 className="v-h2">
              Featured <em>residential</em> developments
            </h2>
          </div>

          <div className="tab-pills" role="tablist">
            {TABS.map(tab => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="featured-grid">
          {filtered.map(project => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="featured-cta-wrap">
          <Link to="/projects" className="v-btn gold cta-btn">
            <span>Explore all 60+ Luxury Residences</span>
            <ArrowRight size={16} />
          </Link>
          <Link to="/ai" className="v-btn ghost cta-ai-btn">
            <Sparkles size={16} />
            <span>Ask InvestoAI to match your budget</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
