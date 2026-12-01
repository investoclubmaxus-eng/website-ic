import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Scale, Share2, Check, ExternalLink } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  const { isFavorite, toggleFavorite, isInCompare, addToCompare, removeFromCompare } = useFavorites();
  const [copied, setCopied] = useState(false);

  if (!project) return null;

  const photo1 = project.photos && project.photos[0] ? `/${project.photos[0]}` : '/assets/projects/sobha-crescent.webp';
  const photo2 = project.photos && project.photos[1] ? `/${project.photos[1]}` : null;
  const devLogo = project.developerSlug ? `/assets/developers/${project.developerSlug}.png` : null;

  const handleShare = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/projects/${project.slug}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${project.name} | InvestoClub`,
          text: `Explore luxury property ${project.name} by ${project.developer} in ${project.location || project.city}`,
          url
        });
        return;
      } catch (err) {
        if (err.name !== 'AbortError') console.error(err);
      }
    }
    // Fallback: Copy to clipboard
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInCompare(project.slug)) {
      removeFromCompare(project.slug);
    } else {
      addToCompare(project.slug);
    }
  };

  const handleHeart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(project.slug);
  };

  const inComp = isInCompare(project.slug);
  const inFav = isFavorite(project.slug);

  return (
    <article className="pj-card" data-slug={project.slug}>
      <div className="pj-visual">
        <Link to={`/projects/${project.slug}`} className="pj-img-link" tabIndex={-1}>
          <img
            src={photo1}
            alt={project.name}
            className="pj-img main-img"
            loading="lazy"
            onError={(e) => {
              e.target.src = '/assets/projects/trump-residences.webp';
            }}
          />
          {photo2 && (
            <img
              src={photo2}
              alt=""
              aria-hidden="true"
              className="pj-img hover-img"
              loading="lazy"
            />
          )}
        </Link>

        {project.status && (
          <span className={`pj-tag ${project.status === 'Ready to Move' ? 'rtm' : ''}`}>
            {project.status}
          </span>
        )}

        <div className="pj-actions">
          <button
            type="button"
            className={`pj-action-btn ${copied ? 'active' : ''}`}
            onClick={handleShare}
            aria-label={`Share ${project.name}`}
            title="Share"
          >
            {copied ? <Check size={14} /> : <Share2 size={14} />}
          </button>

          <button
            type="button"
            className={`pj-action-btn ${inComp ? 'active' : ''}`}
            onClick={handleCompare}
            aria-label={`Compare ${project.name}`}
            title={inComp ? "Remove from comparison" : "Add to comparison"}
          >
            <Scale size={14} />
          </button>

          <button
            type="button"
            className={`pj-action-btn ${inFav ? 'fav' : ''}`}
            onClick={handleHeart}
            aria-label={`Save ${project.name} to wishlist`}
            title={inFav ? "Saved" : "Save project"}
          >
            <Heart size={14} fill={inFav ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      <div className="pj-body">
        <div className="pj-meta-row">
          <div className="pj-dev-wrap">
            {devLogo ? (
              <img
                src={devLogo}
                alt={project.developer}
                className="pj-dev-logo"
                loading="lazy"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            ) : null}
            <span className="pj-dev-name">{project.developer}</span>
          </div>

          {project.score && (
            <div className="pj-score-badge" title="InvestoScore: Institutional rating of location, developer, pricing & liquidity">
              <span className="score-dot" />
              <strong>{project.score.toFixed(1)}</strong>
              <small>InvestoScore</small>
            </div>
          )}
        </div>

        <h3 className="pj-title">
          <Link to={`/projects/${project.slug}`}>
            {project.name}
          </Link>
        </h3>

        <p className="pj-location">
          {project.location || project.sector || project.city}
        </p>

        <div className="pj-footer">
          <div className="pj-configs">
            <span>{project.configLabel || (project.configurations ? project.configurations.join(', ') : 'Luxury Residences')}</span>
            {project.area && project.area !== 'On request' && (
              <span className="pj-sqft">{project.area}</span>
            )}
          </div>

          <div className="pj-pricing">
            <span className="price-label">{project.priceLabel || (project.priceFromCr ? `₹${project.priceFromCr} Cr*` : 'Price on request')}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
