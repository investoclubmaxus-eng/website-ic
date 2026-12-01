import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PROJECTS_DATA } from '../data/projectsData';
import ProjectCard from '../components/projects/ProjectCard';
import FilterBar from '../components/projects/FilterBar';
import CompareDrawer from '../components/projects/CompareDrawer';
import { MessageCircle, RotateCcw } from 'lucide-react';
import { WA_LINK } from '../services/aiEngine';
import './ProjectsPage.css';

const ITEMS_PER_PAGE = 12;

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial filters from search parameters
  const [filters, setFilters] = useState({
    q: searchParams.get('q') || '',
    city: searchParams.get('city') || '',
    dev: searchParams.get('dev') || '',
    loc: searchParams.get('loc') || '',
    col: searchParams.get('col') || '',
    budget: searchParams.get('budget') || '',
    type: searchParams.get('type') || '',
    bhk: searchParams.get('bhk') || '',
    status: searchParams.get('status') || '',
    sort: searchParams.get('sort') || 'featured'
  });

  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  // Sync state back to URL query parameters
  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    setSearchParams(params, { replace: true });
    setVisibleCount(ITEMS_PER_PAGE);
  }, [filters]);

  const allProjects = PROJECTS_DATA.projects || [];

  // Filter & Sort Logic
  const filteredProjects = useMemo(() => {
    return allProjects.filter(p => {
      // Search query
      if (filters.q) {
        const query = filters.q.toLowerCase();
        const matchName = p.name.toLowerCase().includes(query);
        const matchDev = p.developer.toLowerCase().includes(query);
        const matchLoc = (p.location || p.sector || '').toLowerCase().includes(query);
        const matchCity = (p.city || '').toLowerCase().includes(query);
        if (!matchName && !matchDev && !matchLoc && !matchCity) return false;
      }

      // City
      if (filters.city) {
        if ((p.city || '').toLowerCase() !== filters.city.toLowerCase()) return false;
      }

      // Developer
      if (filters.dev) {
        if (p.developerSlug !== filters.dev && p.developer !== filters.dev) return false;
      }

      // Location
      if (filters.loc) {
        const pLoc = (p.location || p.sector || '').toLowerCase();
        if (!pLoc.includes(filters.loc.toLowerCase())) return false;
      }

      // Collection
      if (filters.col === 'new') {
        if (p.status !== 'New Launch' && !(p.cats && p.cats.includes('new'))) return false;
      } else if (filters.col === 'pick') {
        if ((p.score || 0) < 4.4) return false;
      } else if (filters.col === 'brand') {
        if (!(p.cats && p.cats.includes('brand'))) return false;
      } else if (filters.col === 'ultra') {
        if ((p.priceFromCr || 0) < 10 && !(p.cats && p.cats.includes('ultra'))) return false;
      }

      // Budget Range
      if (filters.budget === 'under5') {
        if (!p.priceFromCr || p.priceFromCr > 5.0) return false;
      } else if (filters.budget === '5to10') {
        if (!p.priceFromCr || p.priceFromCr < 5.0 || p.priceFromCr > 10.0) return false;
      } else if (filters.budget === '10to20') {
        if (!p.priceFromCr || p.priceFromCr < 10.0 || p.priceFromCr > 20.0) return false;
      } else if (filters.budget === 'above20') {
        if (!p.priceFromCr || p.priceFromCr < 20.0) return false;
      }

      // Asset Type
      if (filters.type) {
        if (p.type !== filters.type) return false;
      }

      // BHK
      if (filters.bhk) {
        const reqBhk = parseFloat(filters.bhk);
        const bhks = (p.configurations || []).map(c => parseFloat(c)).filter(n => !isNaN(n));
        if (!bhks.includes(reqBhk)) return false;
      }

      // Status
      if (filters.status) {
        if (p.status !== filters.status) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sort === 'price_asc') {
        return (a.priceFromCr || 999) - (b.priceFromCr || 999);
      }
      if (filters.sort === 'price_desc') {
        return (b.priceFromCr || 0) - (a.priceFromCr || 0);
      }
      if (filters.sort === 'score') {
        return (b.score || 0) - (a.score || 0);
      }
      // Default: featured
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.score || 0) - (a.score || 0);
    });
  }, [allProjects, filters]);

  const handleReset = () => {
    setFilters({
      q: '',
      city: '',
      dev: '',
      loc: '',
      col: '',
      budget: '',
      type: '',
      bhk: '',
      status: '',
      sort: 'featured'
    });
  };

  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  return (
    <main className="projects-page">
      {/* Hero Header */}
      <section className="projects-hero">
        <div className="v-wrap">
          <p className="v-eyebrow" style={{ color: 'var(--champ)' }}>Institutional Portfolio Access</p>
          <h1 className="projects-hero-h1">
            Our Luxury <em>Projects</em>
          </h1>
          <p className="projects-hero-desc">
            Explore 60+ verified residential masterpieces, high-yield commercial assets, and branded addresses across Gurgaon, Noida, Mumbai, and Delhi.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="v-wrap projects-content">
        <FilterBar
          filters={filters}
          setFilters={setFilters}
          onReset={handleReset}
          totalMatches={filteredProjects.length}
        />

        {/* Projects Grid */}
        {displayedProjects.length > 0 ? (
          <>
            <div className="projects-grid">
              {displayedProjects.map(p => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
              <div className="load-more-wrap">
                <button
                  type="button"
                  className="v-btn ghost"
                  onClick={() => setVisibleCount(prev => prev + ITEMS_PER_PAGE)}
                >
                  Load More Properties ({filteredProjects.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="no-results-box">
            <h3>No projects found matching these criteria</h3>
            <p>Try adjusting your search query, price range, or configuration filters.</p>
            <div className="no-results-actions">
              <button type="button" className="v-btn ghost" onClick={handleReset}>
                <RotateCcw size={15} />
                <span>Clear All Filters</span>
              </button>
              <a
                href={WA_LINK("Hello, I am looking for a property matching specific requirements.")}
                target="_blank"
                rel="noopener noreferrer"
                className="v-btn gold"
              >
                <MessageCircle size={15} />
                <span>Request Custom Sourcing</span>
              </a>
            </div>
          </div>
        )}
      </div>

      <CompareDrawer />
    </main>
  );
}
