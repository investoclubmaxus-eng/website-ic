import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/projectsData';
import './DevelopersSection.css';

export default function DevelopersSection() {
  const developers = PROJECTS_DATA.developers || [];

  return (
    <section className="v-sec v-ivory dev-section" id="developers">
      <div className="v-wrap">
        <div className="v-head">
          <div>
            <p className="v-eyebrow">Institutional Partnerships</p>
            <h2 className="v-h2">
              India's premier <em>real estate</em> developers
            </h2>
          </div>
          <p className="dev-head-sub">
            We work exclusively with developers possessing unimpeachable title credentials, proven on-time delivery records, and active RERA escrow mechanisms.
          </p>
        </div>

        <div className="developers-grid">
          {developers.slice(0, 16).map(dev => {
            const logoPath = dev.slug ? `/assets/developers/${dev.slug}.png` : null;
            return (
              <Link
                key={dev.slug}
                to={`/projects?dev=${encodeURIComponent(dev.slug)}`}
                className="dev-card"
                title={`Explore ${dev.name} projects`}
              >
                <div className="dev-logo-wrap">
                  {logoPath ? (
                    <img
                      src={logoPath}
                      alt={dev.name}
                      className="dev-logo-img"
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                  ) : null}
                  <span className="dev-name-fallback" style={{ display: logoPath ? 'none' : 'block' }}>
                    {dev.name}
                  </span>
                </div>
                <div className="dev-card-foot">
                  <span className="dev-card-name">{dev.name}</span>
                  <span className="dev-verified">
                    <ShieldCheck size={12} /> Verified
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="dev-trust-bar">
          <div className="trust-item">
            <Award size={20} className="trust-icon" />
            <div>
              <strong>100% RERA Verified</strong>
              <small>Zero unapproved or litigant launches</small>
            </div>
          </div>
          <div className="trust-item">
            <ShieldCheck size={20} className="trust-icon" />
            <div>
              <strong>Direct Developer Allotment</strong>
              <small>Primary launch pricing & institutional terms</small>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-badge-symbol">₹</span>
            <div>
              <strong>Escrow Protected Capital</strong>
              <small>Statutory 70% project account ringfencing</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
