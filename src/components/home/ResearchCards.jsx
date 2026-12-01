import React from 'react';
import { Link } from 'react-router-dom';
import './ResearchCards.css';

const NOTES = [
  {
    tag: 'Sep 2026 · Prices',
    title: 'Where prices are rising fastest this year.',
    ask: 'Please send me your note: Where are property prices rising in 2026?',
  },
  {
    tag: 'Oct 2026 · Corridor',
    title: 'Dwarka Expressway: why it leads growth this year.',
    ask: 'Please send me your note on Dwarka Expressway and why it leads price growth this year.',
  },
  {
    tag: 'Sep 2026 · NRI',
    title: 'Buying from abroad: repatriation, tax and paperwork.',
    ask: 'Please send me your note for NRI buyers: repatriation, tax and paperwork for Indian real estate.',
  },
];

const CORRIDOR_INDEX = [
  { name: 'Dwarka Expressway', price: 17188, chg: 7.1 },
  { name: 'Golf Course Road', price: 23500, chg: 11.2 },
  { name: 'Golf Course Ext.', price: 20100, chg: 8.3 },
  { name: 'Sohna Road', price: 14200, chg: 5.8 },
  { name: 'Sector 150, Noida', price: 9800, chg: 9.4 },
];

const maxPrice = Math.max(...CORRIDOR_INDEX.map(c => c.price));

export default function ResearchCards() {
  return (
    <section className="v-sec v-paper" id="research" aria-labelledby="rsH">
      <div className="v-wrap">
        <div className="v-head">
          <h2 className="v-h2" id="rsH" data-lines="true">Research and <em>insights</em></h2>
          <p className="v-lede">Notes from our desk on where Indian luxury real estate is moving, and the corridor prices we track every month.</p>
        </div>

        <div className="rs3" id="rsMosaic">
          {/* Lead card with image */}
          <a
            className="rs3-lead"
            href="/ai"
            onClick={e => { e.preventDefault(); window.location.href = `/ai?q=${encodeURIComponent('Please send me your note: Top emerging real estate corridors in India for 2026.')}`; }}
          >
            <img src="/assets/cities/gurgaon.jpg" alt="DLF Cyber City and the Rapid Metro, Gurgaon" loading="lazy" decoding="async" />
            <span className="rs3-tag">Oct 2026 · Corridor note</span>
            <span className="rs3-cap">
              <span className="rs3-t">The emerging corridors worth owning in 2026.</span>
              <span className="rs3-go">
                Request the note{' '}
                <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </span>
            <span className="rs3-credit">Photo: Slyronit, CC BY-SA 4.0</span>
          </a>

          {/* Corridor index table */}
          <div className="rs3-idx" aria-labelledby="rsIdxH">
            <div className="rs3-idx-h">
              <h3 id="rsIdxH">Corridor index</h3>
              <span>Gurgaon luxury, ₹ per sq.ft, Oct 2026</span>
            </div>
            <ol className="rs3-rows" id="rsIdx">
              {CORRIDOR_INDEX.map(c => (
                <li key={c.name}>
                  <span className="rs3-cn">{c.name}</span>
                  <span className="rs3-bar-wrap">
                    <span className="rs3-bar" style={{ width: `${(c.price / maxPrice) * 100}%` }} />
                  </span>
                  <span className="rs3-pv">₹{c.price.toLocaleString('en-IN')}</span>
                  <span className="rs3-chg">▲{c.chg}%</span>
                </li>
              ))}
            </ol>
            <p className="rs3-fine">Bars show the yearly price change. Indicative averages from our desk, not a forecast.</p>
          </div>

          {/* Note cards */}
          <div className="rs3-notes">
            {NOTES.map(note => (
              <a
                key={note.tag}
                className="rs3-note"
                href={`/ai?q=${encodeURIComponent(note.ask)}`}
                onClick={e => { e.preventDefault(); window.location.href = `/ai?q=${encodeURIComponent(note.ask)}`; }}
              >
                <span className="rs3-k">{note.tag}</span>
                <span className="rs3-nt">{note.title}</span>
                <span className="rs3-ar">
                  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
