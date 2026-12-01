import React, { useEffect, useRef, useState } from 'react';
import './KpiStatsRow.css';

const WEALTH_DATA = {
  2019: { mult: 1.13, pct: 18 },
  2021: { mult: 1.57, pct: 57 },
  2023: { mult: 2.14, pct: 114 },
  2026: { mult: 2.31, pct: 131 },
};

const RATE_CARDS = [
  { area: 'Golf Course Road', city: 'GURGAON', val: 23500, chg: 11.2, pts: [18000, 19200, 20800, 21500, 22400, 23500] },
  { area: 'Dwarka Expressway', city: 'GURGAON', val: 17188, chg: 7.1, pts: [13000, 13800, 14700, 15400, 16200, 17188] },
  { area: 'Sohna Road', city: 'GURGAON', val: 14200, chg: 5.8, pts: [11200, 11800, 12400, 13000, 13600, 14200] },
  { area: 'Sector 150', city: 'NOIDA', val: 9800, chg: 9.4, pts: [7200, 7800, 8200, 8700, 9200, 9800] },
  { area: 'Golf Course Ext.', city: 'GURGAON', val: 20100, chg: 8.3, pts: [15500, 16400, 17300, 18200, 19100, 20100] },
];

function countUp(el, target, duration = 1800, decimals = 0) {
  if (!el) return;
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    const val = ease * target;
    el.textContent = decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString('en-IN');
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function sparklinePath(pts) {
  const W = 200, H = 40;
  const min = Math.min(...pts), max = Math.max(...pts);
  const range = max - min || 1;
  const coords = pts.map((p, i) => ({
    x: (i / (pts.length - 1)) * W,
    y: H - ((p - min) / range) * (H - 6) - 3,
  }));
  const line = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x},${c.y}`).join(' ');
  const fill = `${line} L${W},${H} L0,${H} Z`;
  return { line, fill };
}

export default function KpiStatsRow() {
  const [activeYear, setActiveYear] = useState(2026);
  const [rateIdx, setRateIdx] = useState(0);
  const odoRef = useRef(null);
  const irrRef = useRef(null);
  const wealthRef = useRef(null);
  const rateValRef = useRef(null);
  const sectionRef = useRef(null);
  const animatedRef = useRef(false);

  const curRate = RATE_CARDS[rateIdx];
  const { line, fill } = sparklinePath(curRate.pts);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          countUp(odoRef.current, 2400, 2000);
          countUp(irrRef.current, 18.6, 2000, 1);
          const wd = WEALTH_DATA[activeYear];
          setTimeout(() => countUp(wealthRef.current, wd.mult, 1800, 2), 400);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // Cycle rate cards
  useEffect(() => {
    const timer = setInterval(() => {
      setRateIdx(i => (i + 1) % RATE_CARDS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  // Animate rate value on change
  useEffect(() => {
    countUp(rateValRef.current, curRate.val, 800);
  }, [rateIdx]);

  const handleYearClick = (yr) => {
    setActiveYear(yr);
    const wd = WEALTH_DATA[yr];
    countUp(wealthRef.current, wd.mult, 1200, 2);
  };

  const wd = WEALTH_DATA[activeYear];
  const yearLabel = activeYear === 2026 ? 'today →' : `by ${activeYear} →`;

  return (
    <div className="kpis" id="kpis" ref={sectionRef}>
      <div className="notch">
        <div className="stat">
          <div className="num">
            <span className="cur-sym">₹</span>
            <span className="odo" ref={odoRef}>0</span>
            <small>Cr</small>
            <sup>+</sup>
          </div>
          <div className="lbl">Capital deployed by <b>3,200+ members</b></div>
        </div>
        <div className="stat">
          <div className="num">
            <span className="odo" ref={irrRef}>0</span>
            <sup>%</sup>
          </div>
          <div className="lbl">Avg. annual returns <b>(IRR)</b></div>
        </div>
      </div>

      <div className="calc" id="calc" aria-live="polite">
        <div className="calc-top">
          Your wealth, by year
          <span className="yrs" id="yrs">
            {[2019, 2021, 2023, 2026].map(yr => (
              <button
                key={yr}
                type="button"
                className={activeYear === yr ? 'now' : ''}
                onClick={() => handleYearClick(yr)}
              >
                {yr === 2026 ? <>2026 <span className="now-badge">NOW</span></> : yr}
              </button>
            ))}
          </span>
        </div>
        <div className="calc-val">
          <span className="from">{yearLabel}</span>
          <span className="to">
            <span className="odo" ref={wealthRef}>{wd.mult.toFixed(2)}</span>×
          </span>
          <span className="mult">▲ {wd.pct}%</span>
        </div>
        <div className="calc-foot">*Illustrative average multiple on a 2018 entry. Not a guarantee.</div>
      </div>

      <div className="rate" id="rate" aria-label="Indicative price per square foot">
        <small>
          <span className="rd" />
          <span id="rtArea">{curRate.city} · {curRate.area}</span>
        </small>
        <div className="rt-val">
          ₹<span ref={rateValRef} id="rtVal">{curRate.val.toLocaleString('en-IN')}</span>
          <span className="u">/sq.ft</span>
        </div>
        <em id="rtChg">▲ {curRate.chg}% YoY</em>
        <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="rtg" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#a6f5c0" stopOpacity=".4" />
              <stop offset="1" stopColor="#a6f5c0" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path id="rtFill" fill="url(#rtg)" d={fill} />
          <path id="rtLine" fill="none" stroke="#a6f5c0" strokeWidth="2" d={line} />
        </svg>
        <div className="rt-dots" id="rtDots">
          {RATE_CARDS.map((_, i) => (
            <button
              key={i}
              type="button"
              className={i === rateIdx ? 'on' : ''}
              onClick={() => setRateIdx(i)}
              aria-label={`Rate card ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
