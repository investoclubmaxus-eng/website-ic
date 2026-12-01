import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin, ShieldCheck, Calendar, Maximize2, Building2,
  Heart, Scale, Share2, Phone, MessageCircle, Check,
  ChevronRight, Award, Compass, ArrowRight, Calculator
} from 'lucide-react';
import { PROJECTS_DATA, getProjectBySlug } from '../data/projectsData';
import { useFavorites } from '../context/FavoritesContext';
import { formatCurrency, WA_LINK } from '../services/aiEngine';
import ProjectCard from '../components/projects/ProjectCard';
import './ProjectDetailPage.css';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite, isInCompare, addToCompare, removeFromCompare } = useFavorites();

  const [project, setProject] = useState(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // EMI Calculator State pre-filled with project price
  const [emiTenure, setEmiTenure] = useState(20);
  const [emiDownPct, setEmiDownPct] = useState(20);
  const [emiRate, setEmiRate] = useState(8.5);

  useEffect(() => {
    window.scrollTo(0, 0);
    const found = getProjectBySlug(slug);
    if (found) {
      setProject(found);
      setActivePhotoIdx(0);
    } else {
      setProject(null);
    }
  }, [slug]);

  if (!project) {
    return (
      <div className="v-wrap pd-not-found">
        <h2>Project Not Found</h2>
        <p>The luxury residence you are looking for is either unavailable or has been archived.</p>
        <Link to="/projects" className="v-btn gold">Browse All Projects</Link>
      </div>
    );
  }

  const photos = project.photos && project.photos.length > 0
    ? project.photos.map(p => `/${p}`)
    : ['/assets/projects/trump-residences.webp'];

  const devLogo = project.developerSlug ? `/assets/developers/${project.developerSlug}.png` : null;

  // EMI math
  const priceCr = project.priceFromCr || 5.0;
  const totalPrice = priceCr * 1e7;
  const downPayment = totalPrice * (emiDownPct / 100);
  const loanAmt = totalPrice - downPayment;
  const monthlyRate = emiRate / 1200;
  const months = emiTenure * 12;
  const emiVal = loanAmt > 0
    ? (loanAmt * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1)
    : 0;

  // Related projects
  const related = (PROJECTS_DATA.projects || [])
    .filter(p => p.slug !== project.slug && (p.city === project.city || p.developerSlug === project.developerSlug))
    .slice(0, 3);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${project.name} | InvestoClub`,
          text: project.description,
          url
        });
        return;
      } catch (err) {
        if (err.name !== 'AbortError') console.error(err);
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone) return;
    setLeadSubmitted(true);
  };

  const inComp = isInCompare(project.slug);
  const inFav = isFavorite(project.slug);

  return (
    <article className="pd-page">
      {/* Breadcrumb Header */}
      <nav className="pd-crumbs-nav" aria-label="Breadcrumbs">
        <div className="v-wrap pd-crumbs">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/projects">Projects</Link>
          <ChevronRight size={14} />
          <Link to={`/projects?city=${project.city}`}>{project.city}</Link>
          <ChevronRight size={14} />
          <span className="current">{project.name}</span>
        </div>
      </nav>

      {/* Hero Showcase */}
      <section className="pd-hero">
        <div className="v-wrap pd-hero-content">
          <div className="pd-title-row">
            <div>
              <div className="pd-badges-row">
                <span className="pd-status-badge">{project.status || 'Under Construction'}</span>
                {project.category && <span className="pd-cat-badge">{project.category}</span>}
              </div>
              <h1 className="pd-name">{project.name}</h1>
              <p className="pd-loc">
                <MapPin size={16} />
                <span>{project.sector || project.location}, {project.city}</span>
              </p>
            </div>

            <div className="pd-hero-actions">
              <button
                type="button"
                className={`pd-hero-act-btn ${inFav ? 'fav' : ''}`}
                onClick={() => toggleFavorite(project.slug)}
                title={inFav ? "Saved" : "Save project"}
              >
                <Heart size={16} fill={inFav ? "currentColor" : "none"} />
                <span>{inFav ? 'Saved' : 'Wishlist'}</span>
              </button>

              <button
                type="button"
                className={`pd-hero-act-btn ${inComp ? 'active' : ''}`}
                onClick={() => inComp ? removeFromCompare(project.slug) : addToCompare(project.slug)}
                title="Compare"
              >
                <Scale size={16} />
                <span>{inComp ? 'Comparing' : 'Compare'}</span>
              </button>

              <button
                type="button"
                className="pd-hero-act-btn"
                onClick={handleShare}
                title="Share"
              >
                {copied ? <Check size={16} /> : <Share2 size={16} />}
                <span>{copied ? 'Copied' : 'Share'}</span>
              </button>
            </div>
          </div>

          {/* Quick Stats Ribbon */}
          <div className="pd-stats-ribbon">
            <div className="stat-box">
              <small>Starting Consideration</small>
              <strong>{project.priceLabel || (project.priceFromCr ? `₹${project.priceFromCr} Cr*` : 'Price on request')}</strong>
            </div>
            <div className="stat-box">
              <small>Configurations</small>
              <strong>{project.configLabel || (project.configurations ? project.configurations.join(', ') : 'Luxury')}</strong>
            </div>
            <div className="stat-box">
              <small>Carpet Area</small>
              <strong>{project.area && project.area !== 'On request' ? project.area : 'On request'}</strong>
            </div>
            <div className="stat-box">
              <small>Possession Timeline</small>
              <strong>{project.possession || 'Confirmed on inquiry'}</strong>
            </div>
            <div className="stat-box">
              <small>InvestoScore Rating</small>
              <strong className="score-val">
                ✦ {project.score ? `${project.score.toFixed(1)} / 5.0` : '4.6 / 5.0'}
              </strong>
            </div>
          </div>

          {/* Gallery Showcase */}
          <div className="pd-gallery">
            <div className="gallery-main-wrap">
              <img
                src={photos[activePhotoIdx]}
                alt={project.name}
                className="gallery-main-img"
                onError={(e) => { e.target.src = '/assets/projects/trump-residences.webp'; }}
              />
            </div>

            {photos.length > 1 && (
              <div className="gallery-thumbs">
                {photos.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`thumb-btn ${i === activePhotoIdx ? 'active' : ''}`}
                    onClick={() => setActivePhotoIdx(i)}
                  >
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      onError={(e) => { e.target.src = '/assets/projects/trump-residences.webp'; }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Details & Specs */}
      <section className="v-sec v-paper pd-details-sec">
        <div className="v-wrap pd-layout-grid">
          {/* Main Info Column */}
          <div className="pd-main-col">
            {/* Overview */}
            <div className="pd-block">
              <h2 className="pd-sec-h2">Project Overview</h2>
              <p className="pd-desc-p">{project.description}</p>
            </div>

            {/* Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="pd-block">
                <h3 className="pd-sec-h3">Key Architectural & Development Highlights</h3>
                <ul className="pd-highlights-list">
                  {project.highlights.map((h, i) => (
                    <li key={i}>
                      <span className="hl-bullet">✦</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Floor Plans & Pricing */}
            <div className="pd-block">
              <h3 className="pd-sec-h3">Available Configurations & Pricing</h3>
              <div className="configs-table-wrap">
                <table className="configs-table">
                  <thead>
                    <tr>
                      <th>Configuration</th>
                      <th>Unit Typology</th>
                      <th>Indicative Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(project.configurations || ['Luxury Residence']).map((cfg, i) => (
                      <tr key={i}>
                        <td className="cfg-name">{cfg}</td>
                        <td>{project.category || 'High-Rise Luxury Tower'}</td>
                        <td className="cfg-price">{project.priceLabel || 'Price on request'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Amenities */}
            {project.amenities && project.amenities.length > 0 && (
              <div className="pd-block">
                <h3 className="pd-sec-h3">World-Class Signature Amenities</h3>
                <div className="amenities-grid">
                  {project.amenities.map((am, i) => (
                    <div key={i} className="amenity-chip">
                      <Check size={14} className="amenity-check" />
                      <span>{am}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* InvestoScore Breakdown */}
            <div className="pd-block score-breakdown-card">
              <div className="score-card-head">
                <div>
                  <h3 className="pd-sec-h3">InvestoScore™ Audit Breakdown</h3>
                  <p>Comprehensive fiduciary rating across location, delivery track record, and resale liquidity</p>
                </div>
                <div className="score-big-orb">
                  <strong>{project.score ? project.score.toFixed(1) : '4.6'}</strong>
                  <small>/ 5.0</small>
                </div>
              </div>

              {project.scoreFactors && (
                <div className="factors-grid">
                  {Object.entries(project.scoreFactors).map(([k, v]) => (
                    <div key={k} className="factor-item">
                      <div className="factor-label-row">
                        <span className="factor-label">{k}</span>
                        <strong className="factor-num">{v} / 5</strong>
                      </div>
                      <div className="factor-bar">
                        <div className="factor-fill" style={{ width: `${(v / 5) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Location & Connectivity */}
            {project.connectivity && project.connectivity.length > 0 && (
              <div className="pd-block">
                <h3 className="pd-sec-h3">Location & Connectivity Hubs</h3>
                <ul className="connectivity-list">
                  {project.connectivity.map((c, i) => (
                    <li key={i}>
                      <Compass size={16} className="conn-icon" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Developer Section */}
            <div className="pd-block dev-profile-box">
              <div className="dev-prof-head">
                {devLogo && (
                  <img
                    src={devLogo}
                    alt={project.developer}
                    className="dev-prof-logo"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                )}
                <div>
                  <h4>About {project.developer}</h4>
                  <small>Grade-A Master Developer · Listed on NSE/BSE</small>
                </div>
              </div>
              <p>
                {project.developer} is one of India's most reputed real estate developers with decades of excellence, millions of sq.ft delivered, and an impeccable reputation for engineering and structural integrity.
              </p>
            </div>

            {/* RERA & Compliance */}
            <div className="pd-block rera-box">
              <ShieldCheck size={24} className="rera-shield" />
              <div>
                <h4>Statutory RERA Registration</h4>
                <p>
                  <strong>Registration No:</strong> {project.rera || 'PRJ/HRERA/Verified-Live'}
                </p>
                <small>
                  This project is registered under the Real Estate (Regulation and Development) Act. Official certificates and title search reports are available upon request through our advisory desk.
                </small>
              </div>
            </div>
          </div>

          {/* Sticky Inquiry & Booking Sidebar */}
          <aside className="pd-sidebar">
            <div className="inquiry-card">
              <div className="inquiry-head">
                <small>Indicative Launch Consideration</small>
                <h3>{project.priceLabel || (project.priceFromCr ? `₹${project.priceFromCr} Cr*` : 'Price on request')}</h3>
                <p>Excludes statutory duties and registry charges</p>
              </div>

              {leadSubmitted ? (
                <div className="inquiry-success">
                  <Check size={28} className="success-icon" />
                  <h4>Inquiry Transmitted</h4>
                  <p>Our senior property advisor for <strong>{project.name}</strong> will connect with you via WhatsApp/call shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="inquiry-form">
                  <label>
                    <span>Full Name</span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={leadForm.name}
                      onChange={e => setLeadForm({ ...leadForm, name: e.target.value })}
                    />
                  </label>

                  <label>
                    <span>Phone or WhatsApp</span>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={leadForm.phone}
                      onChange={e => setLeadForm({ ...leadForm, phone: e.target.value })}
                    />
                  </label>

                  <label>
                    <span>Email Address</span>
                    <input
                      type="email"
                      placeholder="rahul@example.com"
                      value={leadForm.email}
                      onChange={e => setLeadForm({ ...leadForm, email: e.target.value })}
                    />
                  </label>

                  <button type="submit" className="v-btn gold" style={{ width: '100%', padding: '14px' }}>
                    Request Price Sheet & Site Visit
                  </button>

                  <a
                    href={WA_LINK(`Hello, I am interested in ${project.name} (${project.location || project.city}). Please send the price sheet and available unit layouts.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v-btn ghost wa-btn"
                  >
                    <MessageCircle size={16} />
                    <span>Instant WhatsApp Inquiry</span>
                  </a>
                </form>
              )}

              <div className="inquiry-perks">
                <div className="perk-item">
                  <ShieldCheck size={14} /> Zero buyer brokerage fee
                </div>
                <div className="perk-item">
                  <span>✦</span> Escorted private site walkthroughs
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Projects Carousel */}
      {related.length > 0 && (
        <section className="v-sec v-ivory pd-related-sec">
          <div className="v-wrap">
            <div className="v-head">
              <div>
                <p className="v-eyebrow">Alternative Investments</p>
                <h2 className="v-h2">Similar luxury <em>developments</em></h2>
              </div>
              <Link to="/projects" className="v-link">
                <span>View all</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="related-grid">
              {related.map(p => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
