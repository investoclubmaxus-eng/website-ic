import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './IntelligenceSection.css';

const DEMO_PROJECT = {
  name: 'Oberoi Three Sixty North',
  location: 'Golf Course Ext.',
  image: '/assets/projects/oberoi-three-sixty-north.jpg',
  scores: {
    location: 4.8,
    developerRecord: 4.9,
    launchPricing: 4.2,
    resaleLiquidity: 4.5,
  },
  overall: 4.6,
};

const STEPS = ['InvestoScore', 'Location', 'Market', 'Investment'];

const THINK_MSGS = [
  'Running 47-point InvestoScore check…',
  'Mapping metro proximity and drive times…',
  'Analysing corridor price trends vs benchmark…',
  'Evaluating developer track record and payment schedule…',
];

function countUpDecimal(setter, target, duration = 1200) {
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    setter(parseFloat((ease * target).toFixed(1)));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function IntelligenceSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [thinkMsg, setThinkMsg] = useState('');
  const [scores, setScores] = useState({ location: 0, developerRecord: 0, launchPricing: 0, resaleLiquidity: 0, overall: 0 });
  const [started, setStarted] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          runAnimation();
        }
      },
      { threshold: 0.25 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, [started]);

  function runAnimation() {
    const delays = [0, 1600, 3200, 4800];
    STEPS.forEach((_, i) => {
      setTimeout(() => {
        setActiveStep(i);
        setThinkMsg(THINK_MSGS[i]);
        if (i === 0) {
          countUpDecimal(v => setScores(s => ({ ...s, overall: v })), DEMO_PROJECT.overall, 1200);
        } else if (i === 1) {
          countUpDecimal(v => setScores(s => ({ ...s, location: v })), DEMO_PROJECT.scores.location, 1200);
        } else if (i === 2) {
          countUpDecimal(v => setScores(s => ({ ...s, developerRecord: v })), DEMO_PROJECT.scores.developerRecord, 1200);
        } else if (i === 3) {
          countUpDecimal(v => setScores(s => ({ ...s, launchPricing: v })), DEMO_PROJECT.scores.launchPricing, 1200);
          setTimeout(() => {
            countUpDecimal(v => setScores(s => ({ ...s, resaleLiquidity: v })), DEMO_PROJECT.scores.resaleLiquidity, 1200);
          }, 600);
        }
      }, delays[i]);
    });
  }

  const handleAsk = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/ai?q=${encodeURIComponent(query)}`);
    } else {
      navigate('/ai');
    }
  };

  // Circular dial path
  const radius = 54;
  const circ = 2 * Math.PI * radius;
  const fraction = scores.overall / 5;
  const dashoffset = circ * (1 - fraction);

  return (
    <section className="ixs" id="intel" aria-labelledby="ixH" ref={sectionRef}>
      <div className="ixs-stage">
        <div className="v-wrap ixs-in">
          <header className="ixs-head">
            <h2 className="ixs-h" id="ixH">InvestoClub <em>Intelligence</em></h2>
            <p className="ixs-sub">Scroll, and watch InvestoAI run the four checks our desk runs on every project.</p>
          </header>

          <div className="ixs-grid">
            {/* Left: AI steps */}
            <aside className="ixs-ai">
              <button type="button" className="ixs-me" id="iaChip" aria-label="Talk with InvestoAI">
                <span className="orb2" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                  </svg>
                </span>
                <span className="live" aria-hidden="true" />
                <span className="who">
                  <b>Investo<em>AI</em></b>
                  <small>Analysing <span id="ixWho">{DEMO_PROJECT.name}</span></small>
                </span>
              </button>

              <ol className="ixs-rail" id="ixRail" aria-label="The four checks">
                {STEPS.map((step, i) => (
                  <li key={step}>
                    <button
                      type="button"
                      data-step={i}
                      className={activeStep >= i ? 'active' : ''}
                      onClick={() => setActiveStep(i)}
                    >
                      <span className={`tk ${activeStep >= i ? 'done' : ''}`} aria-hidden="true" />
                      {step}
                      <i className="bar"><s style={{ width: activeStep >= i ? '100%' : '0%' }} /></i>
                    </button>
                  </li>
                ))}
              </ol>

              {thinkMsg && (
                <div className="ixs-think" id="ixThink" aria-live="polite">
                  {thinkMsg}
                </div>
              )}
            </aside>

            {/* Right: Score dossier */}
            <div className="ixs-dz" id="ixDz">
              <div className="dz-pane" data-pane="0" id="dzScore">
                {/* Project header */}
                <div className="dz-proj">
                  <img
                    src={DEMO_PROJECT.image}
                    alt={DEMO_PROJECT.name}
                    onError={e => { e.target.style.display = 'none'; }}
                  />
                  <div className="dz-proj-info">
                    <div className="dz-tag">INVESTOSCORE</div>
                    <div className="dz-name">{DEMO_PROJECT.name}</div>
                    <div className="dz-loc">{DEMO_PROJECT.location}</div>
                  </div>
                </div>

                {/* Score dial */}
                <div className="dz-dial-wrap">
                  <svg className="dz-dial" viewBox="0 0 128 128" aria-hidden="true">
                    <circle cx="64" cy="64" r={radius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                    <circle
                      cx="64" cy="64" r={radius}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={circ}
                      strokeDashoffset={dashoffset}
                      transform="rotate(-90 64 64)"
                      style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                    />
                  </svg>
                  <div className="dz-score-num">
                    <span>{scores.overall.toFixed(1)}</span>
                    <small>out of 5</small>
                  </div>
                </div>

                {/* Factor rows */}
                <div className="dz-factors">
                  {[
                    { label: 'LOCATION', val: scores.location },
                    { label: 'DEVELOPER RECORD', val: scores.developerRecord },
                    { label: 'LAUNCH PRICING', val: scores.launchPricing },
                    { label: 'RESALE LIQUIDITY', val: scores.resaleLiquidity },
                  ].map(({ label, val }) => (
                    <div className="dz-row" key={label}>
                      <span className="dz-label">{label}</span>
                      <span className="dz-bar-wrap">
                        <span className="dz-bar" style={{ width: `${(val / 5) * 100}%` }} />
                      </span>
                      <span className="dz-val">{val.toFixed(1)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom ask bar */}
          <div className="ixs-end">
            <form className="ixs-ask" id="ixAsk" role="search" autoComplete="off" onSubmit={handleAsk}>
              <span className="orb2 sm" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                </svg>
              </span>
              <label className="vh" htmlFor="ixQ">Ask InvestoAI</label>
              <input
                id="ixQ"
                type="text"
                placeholder="Ask InvestoAI about any project, corridor or budget…"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
              <button type="submit" aria-label="Ask InvestoAI">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </form>
            <p className="ixs-foot">
              Sample figures for illustration: InvestoScores are our own ratings, prices are indicative October 2026 averages, drive times are typical off-peak. Not a forecast or a guarantee.{' '}
              <a id="ixAll" href="/ai">Get the full report</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
