import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Scale, ArrowRight, ShieldCheck } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import { PROJECTS_DATA } from '../../data/projectsData';
import './CompareDrawer.css';

export default function CompareDrawer() {
  const { compareList, removeFromCompare, clearCompare } = useFavorites();
  const [modalOpen, setModalOpen] = useState(false);

  if (!compareList.length) return null;

  const projects = compareList
    .map(slug => (PROJECTS_DATA.projects || []).find(p => p.slug === slug))
    .filter(Boolean);

  return (
    <>
      {/* Bottom Floating Bar */}
      <aside className="cmp-tray" aria-label="Project Comparison Tray">
        <div className="v-wrap cmp-tray-inner">
          <div className="cmp-tray-info">
            <Scale size={18} className="cmp-icon" />
            <div>
              <strong>Compare Projects</strong>
              <span>({projects.length} of 4 selected)</span>
            </div>
          </div>

          <div className="cmp-thumbs">
            {projects.map(p => (
              <div key={p.slug} className="cmp-thumb-chip">
                <img
                  src={p.photos && p.photos[0] ? `/${p.photos[0]}` : '/assets/projects/sobha-crescent.webp'}
                  alt={p.name}
                  className="cmp-thumb-img"
                  onError={(e) => { e.target.src = '/assets/projects/trump-residences.webp'; }}
                />
                <span className="cmp-thumb-name">{p.name}</span>
                <button
                  type="button"
                  className="cmp-thumb-del"
                  onClick={() => removeFromCompare(p.slug)}
                  aria-label={`Remove ${p.name}`}
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>

          <div className="cmp-tray-actions">
            <button type="button" className="v-btn ghost cmp-clear" onClick={clearCompare}>
              Clear
            </button>
            <button
              type="button"
              className="v-btn gold cmp-launch"
              disabled={projects.length < 2}
              onClick={() => setModalOpen(true)}
            >
              <span>Compare Now</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </aside>

      {/* Comparison Modal Dialog */}
      {modalOpen && (
        <div className="cmp-modal-overlay" onClick={() => setModalOpen(false)}>
          <div
            className="cmp-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cmpModalTitle"
            onClick={e => e.stopPropagation()}
          >
            <div className="cmp-modal-header">
              <div>
                <h2 id="cmpModalTitle">Project Comparison</h2>
                <p>Side-by-side institutional breakdown of selected luxury residences</p>
              </div>
              <button
                type="button"
                className="cmp-modal-close"
                onClick={() => setModalOpen(false)}
                aria-label="Close Comparison"
              >
                <X size={20} />
              </button>
            </div>

            <div className="cmp-table-wrap">
              <table className="cmp-table">
                <thead>
                  <tr>
                    <th>Specification</th>
                    {projects.map(p => (
                      <th key={p.slug} className="cmp-proj-header">
                        <img
                          src={p.photos && p.photos[0] ? `/${p.photos[0]}` : '/assets/projects/sobha-crescent.webp'}
                          alt={p.name}
                          className="cmp-modal-proj-img"
                          onError={(e) => { e.target.src = '/assets/projects/trump-residences.webp'; }}
                        />
                        <Link to={`/projects/${p.slug}`} className="cmp-modal-proj-name" onClick={() => setModalOpen(false)}>
                          {p.name}
                        </Link>
                        <span className="cmp-modal-proj-dev">{p.developer}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Starting Price</td>
                    {projects.map(p => (
                      <td key={p.slug} className="cmp-highlight">
                        {p.priceLabel || (p.priceFromCr ? `₹${p.priceFromCr} Cr*` : 'Price on request')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>City & Corridor</td>
                    {projects.map(p => (
                      <td key={p.slug}>
                        {p.location || p.sector}, {p.city}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Configurations</td>
                    {projects.map(p => (
                      <td key={p.slug}>
                        {p.configLabel || (p.configurations ? p.configurations.join(', ') : 'Luxury units')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Unit Sizes / Carpet Area</td>
                    {projects.map(p => (
                      <td key={p.slug}>
                        {p.area && p.area !== 'On request' ? p.area : 'Available upon request'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Construction Status</td>
                    {projects.map(p => (
                      <td key={p.slug}>
                        <span className={`status-pill ${p.status === 'Ready to Move' ? 'rtm' : ''}`}>
                          {p.status || 'Under Construction'}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Expected Possession</td>
                    {projects.map(p => (
                      <td key={p.slug}>
                        {p.possession && p.possession !== 'On request' ? p.possession : 'Confirmed on inquiry'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>InvestoScore Rating</td>
                    {projects.map(p => (
                      <td key={p.slug}>
                        <strong className="score-num">{p.score ? `${p.score.toFixed(1)} / 5.0` : '4.6 / 5.0'}</strong>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>RERA Registration</td>
                    {projects.map(p => (
                      <td key={p.slug} className="rera-cell">
                        <ShieldCheck size={14} className="rera-icon" />
                        <span>{p.rera || 'Verified by InvestoClub'}</span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Key Highlights</td>
                    {projects.map(p => (
                      <td key={p.slug} className="highlights-cell">
                        <ul className="cmp-highlights-list">
                          {(p.highlights || []).slice(0, 3).map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Action</td>
                    {projects.map(p => (
                      <td key={p.slug}>
                        <Link
                          to={`/projects/${p.slug}`}
                          className="v-btn ghost"
                          style={{ padding: '8px 16px', fontSize: '12px' }}
                          onClick={() => setModalOpen(false)}
                        >
                          View Full Details
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
