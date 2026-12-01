import React, { useState } from 'react';
import { Search, SlidersHorizontal, X, ChevronDown, RotateCcw } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/projectsData';
import './FilterBar.css';

const COLLECTIONS = [
  { id: '', label: 'All Projects' },
  { id: 'new', label: 'New Launches' },
  { id: 'pick', label: 'Investment Picks' },
  { id: 'brand', label: 'Branded Residences' },
  { id: 'ultra', label: '₹10 Cr+ Ultra Luxury' }
];

const BUDGET_OPTIONS = [
  { val: '', label: 'All Budgets' },
  { val: 'under5', label: 'Under ₹5 Cr' },
  { val: '5to10', label: '₹5 Cr – ₹10 Cr' },
  { val: '10to20', label: '₹10 Cr – ₹20 Cr' },
  { val: 'above20', label: '₹20 Cr+' }
];

const SORT_OPTIONS = [
  { val: 'featured', label: 'Featured & Rated' },
  { val: 'price_asc', label: 'Price: Low to High' },
  { val: 'price_desc', label: 'Price: High to Low' },
  { val: 'score', label: 'InvestoScore: High to Low' }
];

export default function FilterBar({ filters, setFilters, onReset, totalMatches }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const developers = PROJECTS_DATA.developers || [];
  const locations = PROJECTS_DATA.locations || [];

  const handleFilterChange = (key, val) => {
    setFilters(prev => ({ ...prev, [key]: val }));
  };

  const activeFiltersCount = [
    filters.q,
    filters.city,
    filters.dev,
    filters.loc,
    filters.budget,
    filters.col,
    filters.type,
    filters.bhk,
    filters.status
  ].filter(Boolean).length;

  return (
    <div className="filter-wrapper">
      {/* Top Collection Tabs */}
      <div className="collection-tabs" role="group" aria-label="Collections">
        {COLLECTIONS.map(col => (
          <button
            key={col.id}
            type="button"
            className={`col-tab-btn ${filters.col === col.id ? 'active' : ''}`}
            onClick={() => handleFilterChange('col', col.id)}
          >
            {col.label}
          </button>
        ))}
      </div>

      {/* Primary Filter Bar */}
      <div className="filter-bar">
        {/* Search */}
        <div className="fb-search-wrap">
          <Search size={16} className="fb-search-icon" />
          <input
            type="search"
            placeholder="Search projects, developers or areas…"
            value={filters.q || ''}
            onChange={(e) => handleFilterChange('q', e.target.value)}
            className="fb-search-input"
          />
          {filters.q && (
            <button
              type="button"
              className="fb-clear-q"
              onClick={() => handleFilterChange('q', '')}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Developer Dropdown */}
        <div className="fb-select-wrap">
          <select
            value={filters.dev || ''}
            onChange={(e) => handleFilterChange('dev', e.target.value)}
            className="fb-select"
          >
            <option value="">All Developers</option>
            {developers.map(d => (
              <option key={d.slug} value={d.slug}>{d.name}</option>
            ))}
          </select>
        </div>

        {/* Location Dropdown */}
        <div className="fb-select-wrap">
          <select
            value={filters.loc || ''}
            onChange={(e) => handleFilterChange('loc', e.target.value)}
            className="fb-select"
          >
            <option value="">All Locations</option>
            {locations.map(l => (
              <option key={l.slug} value={l.name}>{l.name}</option>
            ))}
          </select>
        </div>

        {/* Budget Dropdown */}
        <div className="fb-select-wrap">
          <select
            value={filters.budget || ''}
            onChange={(e) => handleFilterChange('budget', e.target.value)}
            className="fb-select"
          >
            {BUDGET_OPTIONS.map(b => (
              <option key={b.val} value={b.val}>{b.label}</option>
            ))}
          </select>
        </div>

        {/* Sort Dropdown */}
        <div className="fb-select-wrap sort-wrap">
          <select
            value={filters.sort || 'featured'}
            onChange={(e) => handleFilterChange('sort', e.target.value)}
            className="fb-select sort-select"
          >
            {SORT_OPTIONS.map(s => (
              <option key={s.val} value={s.val}>{s.label}</option>
            ))}
          </select>
        </div>

        {/* More Filters Toggle */}
        <button
          type="button"
          className={`fb-more-btn ${drawerOpen ? 'open' : ''}`}
          onClick={() => setDrawerOpen(!drawerOpen)}
          aria-expanded={drawerOpen}
        >
          <SlidersHorizontal size={15} />
          <span>Filters</span>
          {activeFiltersCount > 0 && (
            <span className="filter-count-badge">{activeFiltersCount}</span>
          )}
        </button>
      </div>

      {/* Advanced Filter Drawer */}
      {drawerOpen && (
        <div className="advanced-filter-drawer">
          <div className="drawer-grid">
            {/* BHK / Configuration */}
            <div className="drawer-col">
              <label>Configuration</label>
              <select
                value={filters.bhk || ''}
                onChange={(e) => handleFilterChange('bhk', e.target.value)}
              >
                <option value="">Any Configuration</option>
                <option value="3">3 BHK</option>
                <option value="4">4 BHK</option>
                <option value="5">5 BHK+ & Penthouses</option>
              </select>
            </div>

            {/* Project Status */}
            <div className="drawer-col">
              <label>Project Status</label>
              <select
                value={filters.status || ''}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <option value="">Any Status</option>
                <option value="New Launch">New Launch</option>
                <option value="Under Construction">Under Construction</option>
                <option value="Ready to Move">Ready to Move</option>
              </select>
            </div>

            {/* Property Type / Segment */}
            <div className="drawer-col">
              <label>Asset Category</label>
              <div className="type-toggle-group">
                <button
                  type="button"
                  className={`type-btn ${filters.type === '' ? 'active' : ''}`}
                  onClick={() => handleFilterChange('type', '')}
                >
                  All
                </button>
                <button
                  type="button"
                  className={`type-btn ${filters.type === 'Residential' ? 'active' : ''}`}
                  onClick={() => handleFilterChange('type', 'Residential')}
                >
                  Residential
                </button>
                <button
                  type="button"
                  className={`type-btn ${filters.type === 'Commercial' ? 'active' : ''}`}
                  onClick={() => handleFilterChange('type', 'Commercial')}
                >
                  Commercial
                </button>
              </div>
            </div>

            {/* Reset */}
            <div className="drawer-col drawer-actions">
              <button type="button" className="v-btn ghost reset-btn" onClick={onReset}>
                <RotateCcw size={14} />
                <span>Reset All</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results Header Bar */}
      <div className="results-header">
        <p className="results-count">
          Showing <strong>{totalMatches}</strong> luxury {totalMatches === 1 ? 'property' : 'properties'}
        </p>

        {activeFiltersCount > 0 && (
          <button type="button" className="clear-all-link" onClick={onReset}>
            Clear all filters ({activeFiltersCount})
          </button>
        )}
      </div>
    </div>
  );
}
