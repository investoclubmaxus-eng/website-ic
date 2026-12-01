import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { PROJECTS_DATA } from '../../data/projectsData';
import './HeroBanner.css';

const SLIDES = [
  { img: '/assets/hero/Y2A7OAm.jpg', word: 'RESEARCH' },
  { img: '/assets/hero/2.jpg', word: 'INTELLIGENCE' },
  { img: '/assets/hero/Y2A7OAm.jpg', word: 'ADVISORY' }
];

const CITIES = ['Gurgaon', 'Noida', 'Mumbai', 'Delhi'];

const TRENDING_QUERIES = [
  'Sobha Aranya',
  'M3M Elie Saab',
  'Golf Course Ext.',
  'Under ₹5 Cr'
];

const RATE_ITEMS = [
  { city: 'NOIDA', area: 'SECTOR 94', price: 13500, change: '13.8% YoY' },
  { city: 'GURGAON', area: 'GOLF COURSE ROAD', price: 28500, change: '11.2% YoY' },
  { city: 'GURGAON', area: 'DWARKA EXPRESSWAY', price: 13100, change: '18.6% YoY' },
  { city: 'MUMBAI', area: 'WORLI', price: 65000, change: '9.3% YoY' }
];

export default function HeroBanner() {
  const navigate = useNavigate();
  const [slideIdx, setSlideIdx] = useState(0);
  const [selectedCity, setSelectedCity] = useState('Gurgaon');
  const [cityOpen, setCityOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [drawSwash, setDrawSwash] = useState(true);
  const [activeRateIdx, setActiveRateIdx] = useState(0);
  const [suggestions, setSuggestions] = useState([]);
  const cityPopRef = useRef(null);

  // Background slides crossfade & word change
  useEffect(() => {
    const timer = setInterval(() => {
      setDrawSwash(false);
      setTimeout(() => {
        setSlideIdx(prev => (prev + 1) % SLIDES.length);
        setDrawSwash(true);
      }, 400);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  // Rates cycler
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveRateIdx(prev => (prev + 1) % RATE_ITEMS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Suggestions search
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    const q = query.toLowerCase();
    const hits = (PROJECTS_DATA.projects || [])
      .filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.developer.toLowerCase().includes(q) ||
        (p.location && p.location.toLowerCase().includes(q))
      )
      .slice(0, 5);
    setSuggestions(hits);
  }, [query]);

  // Click outside to close city dropdown
  useEffect(() => {
    const handleOutside = (e) => {
      if (cityPopRef.current && !cityPopRef.current.contains(e.target)) {
        setCityOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (query.trim()) {
      navigate(`/projects?q=${encodeURIComponent(query.trim())}&city=${selectedCity}`);
    } else {
      navigate(`/projects?city=${selectedCity}`);
    }
  };

  const currentSlide = SLIDES[slideIdx];
  const currentRate = RATE_ITEMS[activeRateIdx];

  return (
    <section className="banner ready" id="banner" aria-label="InvestoClub Hero Banner">
      {/* Background Slides */}
      <div id="slides" aria-hidden="true">
        {SLIDES.map((s, idx) => (
          <div
            key={idx}
            className={`slide ${idx === slideIdx ? 'cur' : ''}`}
            style={{ backgroundImage: `url(${s.img})` }}
          />
        ))}
      </div>

      <div className="b-inner">
        <div className="b-copy">
          {/* Exact Headline from Screenshot */}
          <h1>
            <span className="ln">
              <span className="w"><i>India's</i></span>{' '}
              <span className="w"><i>Real</i></span>{' '}
              <span className="w"><i>Estate</i></span>{' '}
              <span className="word" aria-live="polite">
                <span id="bWord" role="text">
                  {[...currentSlide.word].map((char, i) => (
                    <span key={`${currentSlide.word}-${i}`} className="ch" style={{ '--i': i }}>
                      {char}
                    </span>
                  ))}
                </span>
                <svg
                  className={`swash ${drawSwash ? 'draw' : ''}`}
                  id="bSwash"
                  viewBox="0 0 200 14"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="swashGold" x1="0" x2="1">
                      <stop offset="0" stopColor="#C99C62" stopOpacity=".2" />
                      <stop offset=".35" stopColor="#E8C995" />
                      <stop offset="1" stopColor="#F2754E" />
                    </linearGradient>
                  </defs>
                  <path d="M1 7 L199 7" pathLength="1" />
                </svg>
              </span>
            </span>
            <span className="ln">
              <span className="w"><i className="amp">&amp;</i></span>{' '}
              <span className="w"><i>Investment</i></span>{' '}
              <span className="w"><i>Platform</i></span>
            </span>
          </h1>

          {/* Exact Search Bar Pill */}
          <div className="finder" id="finder">
            <div className="sb">
              <form className="pill" id="sbar" role="search" onSubmit={handleSearchSubmit} autoComplete="off">
                {/* Location Picker */}
                <div className="p-loc" ref={cityPopRef}>
                  <span className="p-k" id="locK">SELECT LOCATION</span>
                  <button
                    type="button"
                    className="loc-btn"
                    id="locBtn"
                    aria-haspopup="listbox"
                    aria-expanded={cityOpen}
                    onClick={() => setCityOpen(!cityOpen)}
                  >
                    <span id="locName">{selectedCity}</span>
                    <svg viewBox="0 0 10 10" aria-hidden="true">
                      <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                    </svg>
                  </button>

                  {cityOpen && (
                    <ul className="menu-pop open" id="cityPop" role="listbox">
                      {CITIES.map(c => (
                        <li
                          key={c}
                          className={c === selectedCity ? 'on' : ''}
                          onClick={() => {
                            setSelectedCity(c);
                            setCityOpen(false);
                          }}
                        >
                          <b>{c}</b>
                          {c === selectedCity && <span className="ck">✓</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Divider Line */}
                <span className="p-div" aria-hidden="true" />

                {/* Search Input */}
                <div className="p-q">
                  <span className="p-k" id="qLabel">SEARCH</span>
                  <input
                    id="q"
                    type="search"
                    placeholder="4 BHK on Golf Course Road"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    autoComplete="off"
                  />
                  {suggestions.length > 0 && (
                    <div className="menu-pop open" id="sugPop">
                      <div className="sg-h">Matching Projects & Corridors</div>
                      {suggestions.map(p => (
                        <div
                          key={p.slug}
                          className="sg"
                          onClick={() => navigate(`/projects/${p.slug}`)}
                        >
                          <div>
                            <b>{p.name}</b>
                            <small>{p.developer} · {p.location || p.city}</small>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Ask InvestoAI Button */}
                <button
                  type="button"
                  className="talk"
                  id="aiBtn"
                  onClick={() => navigate('/ai')}
                  title="Ask InvestoAI"
                >
                  <span className="orb2" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                    </svg>
                  </span>
                  <span className="live" aria-hidden="true" />
                  <span className="t-ask">
                    Ask Investo<em>AI</em>
                  </span>
                </button>

                {/* Search Go Button */}
                <button type="submit" className="go" aria-label="Search">
                  <svg className="go-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-3.5-3.5" />
                  </svg>
                  <span className="go-t">Search</span>
                </button>
              </form>
            </div>

            {/* Trending Tags */}
            <div className="trend" id="trend">
              <span>Trending</span>
              {TRENDING_QUERIES.map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setQuery(t);
                    navigate(`/projects?q=${encodeURIComponent(t)}`);
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Glass Corridor Rate Card (bottom-right in screenshot) */}
        <div className="rate-card-glass" id="rate" aria-label="Indicative price per square foot">
          <small>
            <span className="rd-dot" />
            <span>• {currentRate.city} • {currentRate.area}</span>
          </small>
          <div className="rt-val">
            ₹{currentRate.price.toLocaleString('en-IN')}<span className="u">/sq.ft</span>
          </div>
          <em className="rt-chg">▲ {currentRate.change}</em>
          <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true" className="spark-svg">
            <defs>
              <linearGradient id="rtg" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#a6f5c0" stopOpacity=".4" />
                <stop offset="1" stopColor="#a6f5c0" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,36 L20,32 L40,30 L60,25 L80,26 L100,20 L120,18 L140,12 L160,14 L180,8 L200,4" fill="none" stroke="#a6f5c0" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </section>
  );
}
