import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles, Send, Mic, Copy, Share2, RefreshCw,
  Plus, History, Trash2, ArrowRight, MessageCircle, Phone, X, Check
} from 'lucide-react';
import { answer, plan, formatCurrency, WA_LINK, AREAS } from '../services/aiEngine';
import './AIPage.css';

const HEADLINES = [
  'Where should you invest next?',
  'Find the right property for your budget.',
  'Compare projects before you commit.',
  'Check the price per sq.ft before you buy.'
];

const TICKER_RATES = [
  ['Golf Course Road', 28500, 11.2],
  ['Golf Course Ext.', 19800, 15.4],
  ['Dwarka Expressway', 13100, 18.6],
  ['Southern Peripheral', 15800, 14.3],
  ['Sector 94, Noida', 24500, 13.8],
  ['Worli, Mumbai', 65000, 9.3],
  ['Vasant Vihar, Delhi', 62000, 7.4]
];

export default function AIPage() {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [inputText, setInputText] = useState('');
  const [thread, setThread] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('ic-ai-history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [historyOpen, setHistoryOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const threadEndRef = useRef(null);

  // Typewriter rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setHeadlineIndex(prev => (prev + 1) % HEADLINES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Save history
  useEffect(() => {
    try {
      localStorage.setItem('ic-ai-history', JSON.stringify(history.slice(0, 30)));
    } catch (e) {
      console.error(e);
    }
  }, [history]);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [thread, isSearching]);

  const handleQuery = (textToRun) => {
    const q = (textToRun || inputText).trim();
    if (!q || isSearching) return;

    setInputText('');
    const newTurn = {
      id: Date.now().toString(36),
      query: q,
      steps: plan(q),
      time: '0.8',
      result: null
    };

    setThread(prev => [...prev, newTurn]);
    setIsSearching(true);

    // Save to history list
    setHistory(prev => {
      const exists = prev.find(h => h.title.toLowerCase() === q.toLowerCase());
      if (exists) return prev;
      return [{ id: newTurn.id, title: q }, ...prev.slice(0, 20)];
    });

    setTimeout(() => {
      const res = answer(q);
      setIsSearching(false);
      setThread(prev =>
        prev.map(t => (t.id === newTurn.id ? { ...t, result: res } : t))
      );
    }, 600);
  };

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleShare = async (title, text) => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: window.location.href });
        return;
      } catch (err) {
        if (err.name !== 'AbortError') console.error(err);
      }
    }
    handleCopy('share', `${title}\n\n${text}`);
  };

  const clearThread = () => {
    setThread([]);
  };

  const deleteHistoryItem = (id, e) => {
    e.stopPropagation();
    setHistory(prev => prev.filter(h => h.id !== id));
  };

  const hasMessages = thread.length > 0;

  return (
    <div className="ai-page-root">
      {/* Top Navbar Brand */}
      <header className="ai-top-bar">
        <Link to="/" className="ai-brand-link">
          Investo<span className="logo-accent">Club</span> <span className="ai-badge-pill">AI</span>
        </Link>

        <div className="ai-top-actions">
          <button
            type="button"
            className="ai-action-btn"
            onClick={clearThread}
            title="Start new research"
          >
            <Plus size={16} />
            <span>New Research</span>
          </button>
          <button
            type="button"
            className={`ai-action-btn ${historyOpen ? 'active' : ''}`}
            onClick={() => setHistoryOpen(!historyOpen)}
            title="Recent research"
          >
            <History size={16} />
            <span>History</span>
          </button>
          <Link to="/projects" className="ai-action-btn ghost">
            Browse Projects →
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <div className="ai-layout">
        {/* Left History Sidebar */}
        {historyOpen && (
          <aside className="ai-history-rail">
            <div className="history-head">
              <h4>Recent Research</h4>
              <button type="button" onClick={() => setHistoryOpen(false)}>
                <X size={16} />
              </button>
            </div>
            {history.length > 0 ? (
              <ul className="history-list">
                {history.map(item => (
                  <li key={item.id} onClick={() => handleQuery(item.title)}>
                    <span>{item.title}</span>
                    <button
                      type="button"
                      className="hist-del"
                      onClick={(e) => deleteHistoryItem(item.id, e)}
                      title="Delete"
                    >
                      <Trash2 size={13} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-history-p">No past research threads yet.</p>
            )}
          </aside>
        )}

        {/* Central Chat & Research Stage */}
        <main className={`ai-main-stage ${!hasMessages ? 'empty-stage' : ''}`}>
          {!hasMessages && (
            <div className="ai-hero-greet">
              <span className="ai-giant-orb">
                <Sparkles size={32} />
              </span>
              <h1 className="ai-typed-h1">{HEADLINES[headlineIndex]}</h1>
              <p className="ai-sub-p">
                Your private property intelligence engine. Query honest numbers, prices per sq.ft, launch comparisons, and EMIs across India's premier luxury corridors.
              </p>

              <div className="ai-try-prompts">
                <p className="try-kicker">Recommended Research Questions</p>
                <div className="try-grid">
                  <button type="button" onClick={() => handleQuery('Best investment in Gurgaon under ₹5 Cr')}>
                    <span>Best investment in Gurgaon under ₹5 Cr</span>
                    <ArrowRight size={14} />
                  </button>
                  <button type="button" onClick={() => handleQuery('Compare Trump Residences and Oberoi Three Sixty North')}>
                    <span>Compare Trump Residences vs Oberoi 360 North</span>
                    <ArrowRight size={14} />
                  </button>
                  <button type="button" onClick={() => handleQuery('Price per sq.ft on Dwarka Expressway')}>
                    <span>Price per sq.ft on Dwarka Expressway</span>
                    <ArrowRight size={14} />
                  </button>
                  <button type="button" onClick={() => handleQuery('EMI on ₹5 Cr')}>
                    <span>Work out EMI on ₹5 Cr over 20 years</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Conversation Thread */}
          {hasMessages && (
            <div className="ai-thread-container">
              {thread.map(turn => (
                <div key={turn.id} className="ai-turn-block">
                  {/* User Query */}
                  <div className="ai-user-bubble">
                    <p>{turn.query}</p>
                  </div>

                  {/* AI Response Box */}
                  <div className="ai-response-box">
                    <div className="ai-assistant-header">
                      <span className="orb-avatar">
                        <Sparkles size={14} />
                      </span>
                      <strong>InvestoAI Property Analyst</strong>
                    </div>

                    {/* Step Reasoning Trace */}
                    {turn.steps && turn.steps.length > 0 && (
                      <div className="ai-trace-box">
                        <small className="trace-title">
                          ✦ Researched in {turn.time}s · {turn.steps.length} analytical steps
                        </small>
                        <ul className="trace-steps">
                          {turn.steps.map((st, i) => (
                            <li key={i}>✓ {st}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {turn.result ? (
                      <div className="ai-result-content">
                        <p className="ai-ans-text">{turn.result.text}</p>

                        {/* Data Table */}
                        {turn.result.table && turn.result.table.length > 0 && (
                          <div className="ai-table-wrap">
                            <table className={`ai-table ${turn.result.kv ? 'kv' : ''} ${turn.result.grid ? 'grid' : ''}`}>
                              <tbody>
                                {turn.result.table.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx} className={cIdx === 0 && turn.result.kv ? 'tbl-label' : ''}>
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {/* Property Cards */}
                        {turn.result.cards && turn.result.cards.length > 0 && (
                          <div className="ai-cards-row">
                            {turn.result.cards.map(c => (
                              <div key={c.slug} className="ai-mini-card">
                                <img
                                  src={c.photo ? `/${c.photo}` : '/assets/projects/trump-residences.webp'}
                                  alt={c.n}
                                  className="mini-card-img"
                                  onError={(e) => { e.target.src = '/assets/projects/trump-residences.webp'; }}
                                />
                                <div className="mini-card-pad">
                                  <h4>{c.n}</h4>
                                  <small>{c.area || c.sector}, {c.city}</small>
                                  <strong className="card-pr">{c.p ? `₹${c.p} Cr*` : 'Price on request'}</strong>
                                  <Link to={`/projects/${c.slug}`} className="v-btn ghost card-link">
                                    Full Specs →
                                  </Link>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Advisory CTA */}
                        {turn.result.form && (
                          <div className="ai-handoff-banner">
                            <p>Direct consult with our Senior Acquisitions Desk:</p>
                            <div className="handoff-actions">
                              <a
                                href={WA_LINK(`I would like to speak to an InvestoClub advisor regarding: ${turn.query}`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="v-btn gold"
                              >
                                <MessageCircle size={15} />
                                <span>WhatsApp Senior Advisor</span>
                              </a>
                              <a href="tel:+917292002003" className="v-btn ghost" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}>
                                <Phone size={15} />
                                <span>+91 72920 02003</span>
                              </a>
                            </div>
                          </div>
                        )}

                        {/* Suggested Chips */}
                        {turn.result.chips && turn.result.chips.length > 0 && (
                          <div className="ai-chips-wrap">
                            <span className="chips-title">Related Research:</span>
                            <div className="chips-list">
                              {turn.result.chips.map((chip, ci) => (
                                <button
                                  key={ci}
                                  type="button"
                                  className="ai-chip"
                                  onClick={() => handleQuery(chip)}
                                >
                                  {chip}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Action buttons */}
                        <div className="ai-turn-actions">
                          <button
                            type="button"
                            className="ai-turn-btn"
                            onClick={() => handleCopy(turn.id, turn.result.text)}
                            title="Copy response"
                          >
                            {copiedId === turn.id ? <Check size={14} /> : <Copy size={14} />}
                            <span>{copiedId === turn.id ? 'Copied' : 'Copy'}</span>
                          </button>
                          <button
                            type="button"
                            className="ai-turn-btn"
                            onClick={() => handleShare(turn.query, turn.result.text)}
                            title="Share research"
                          >
                            <Share2 size={14} />
                            <span>Share</span>
                          </button>
                          <button
                            type="button"
                            className="ai-turn-btn"
                            onClick={() => handleQuery(turn.query)}
                            title="Re-run analysis"
                          >
                            <RefreshCw size={14} />
                            <span>Re-run</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="ai-typing-indicator">
                        <span className="typing-dot" />
                        <span className="typing-dot" />
                        <span className="typing-dot" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={threadEndRef} />
            </div>
          )}

          {/* Bottom Dock Composer */}
          <div className="ai-composer-dock">
            <form
              className="ai-composer-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleQuery();
              }}
            >
              <textarea
                rows={1}
                placeholder="Ask InvestoAI about luxury properties, budgets, or EMIs…"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleQuery();
                  }
                }}
                className="ai-dock-input"
              />
              <button
                type="submit"
                className="ai-dock-send"
                disabled={!inputText.trim() || isSearching}
                aria-label="Send query"
              >
                <Send size={16} />
              </button>
            </form>
            <p className="ai-dock-disclaimer">
              Research, not financial advice. Verify property title, pricing, and state RERA certifications prior to booking.
            </p>
          </div>
        </main>
      </div>

      {/* Luxury Rates Ticker */}
      <div className="ai-ticker-bar" aria-label="Indicative luxury corridor benchmarks">
        <div className="ticker-track">
          {[...TICKER_RATES, ...TICKER_RATES].map(([corridor, rate, yoy], idx) => (
            <button
              key={idx}
              type="button"
              className="ticker-item"
              onClick={() => handleQuery(`Price per sq.ft in ${corridor}`)}
            >
              <span className="ticker-name">{corridor}</span>
              <span className="ticker-price">₹{rate.toLocaleString('en-IN')}/sq.ft</span>
              <span className="ticker-yoy">▲ {yoy}%</span>
              <span className="ticker-sep">/</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
