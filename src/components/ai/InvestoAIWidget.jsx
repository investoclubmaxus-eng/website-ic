import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, X, Send, Phone, MessageCircle, User } from 'lucide-react';
import { answer, plan, WA_LINK } from '../../services/aiEngine';
import './InvestoAIWidget.css';

export default function InvestoAIWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hello! I'm InvestoAI, your private property analyst. Ask me about luxury launches, price per sq.ft, EMIs, or project comparisons across Gurgaon, Noida, Mumbai, and Delhi.",
      chips: [
        'Best investment in Gurgaon under ₹5 Cr',
        'Compare Trump Residences and Oberoi Three Sixty North',
        'Price per sq.ft on Dwarka Expressway',
        'EMI on ₹5 Cr'
      ]
    }
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingSteps, setThinkingSteps] = useState([]);
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: '', phone: '', city: 'Gurgaon' });
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const logEndRef = useRef(null);

  const scrollToBottom = () => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isThinking]);

  const handleSend = async (queryText) => {
    const q = (queryText || input).trim();
    if (!q || isThinking) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: q }]);

    setIsThinking(true);
    const steps = plan(q);
    setThinkingSteps(steps);

    setTimeout(() => {
      const res = answer(q);
      setIsThinking(false);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: res.text,
          cards: res.cards,
          table: res.table,
          kv: res.kv,
          grid: res.grid,
          chips: res.chips,
          form: res.form
        }
      ]);
    }, 650);
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone) return;
    setLeadSubmitted(true);
    setTimeout(() => {
      setLeadOpen(false);
      setLeadSubmitted(false);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: `Thank you, ${leadForm.name}! An advisor will contact you at ${leadForm.phone} within one business day.`,
          chips: ['Explore more projects', 'Calculate an EMI']
        }
      ]);
    }, 1200);
  };

  return (
    <div className={`iai ${isOpen ? 'open' : ''}`}>
      {/* Exact Floating Pill matching Screenshot bottom-right */}
      {!isOpen && (
        <button
          type="button"
          className="iai-open"
          id="iaiOpen"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
        >
          <span className="iai-ava">
            <span className="orb2" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
              </svg>
            </span>
            <span className="iai-dot" aria-hidden="true" />
          </span>
          <span className="iai-lab">
            <b>Talk with InvestoAI</b>
            <small>Your wealth assistant · online</small>
          </span>
        </button>
      )}

      {/* Slide-up Dialogue Panel */}
      {isOpen && (
        <section className="iai-panel" role="dialog" aria-modal="false" aria-label="InvestoAI Conversation">
          <header className="iai-head">
            <div className="iai-hrow">
              <span className="orb2" style={{ width: '42px', height: '42px' }}>
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '16px', height: '16px' }}>
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                </svg>
              </span>
              <div className="iai-id">
                <h2>InvestoAI</h2>
                <p><i aria-hidden="true" />Online · replies instantly</p>
              </div>
              <button
                type="button"
                className="iai-x"
                onClick={() => setIsOpen(false)}
                aria-label="Close InvestoAI"
              >
                ✕
              </button>
            </div>
            <div className="iai-team">
              <Phone size={13} />
              <span>
                Backed by InvestoClub's advisory desk · <a href="tel:+917292002003">+91 72920 02003</a>
              </span>
            </div>
          </header>

          <div className="iai-log" role="log">
            {messages.map((m, idx) => (
              <div key={idx} className={`iai-msg-row ${m.role}`}>
                <div className="msg-bubble">
                  <p>{m.text}</p>

                  {/* Optional Table */}
                  {m.table && m.table.length > 0 && (
                    <div className="tbl-wrap">
                      <table className={`tbl ${m.kv ? 'kv' : ''} ${m.grid ? 'grid' : ''}`}>
                        <tbody>
                          {m.table.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={cIdx === 0 && m.kv ? 'tbl-label' : ''}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Cards */}
                  {m.cards && m.cards.length > 0 && (
                    <div className="mini-cards-track">
                      {m.cards.map((c, ci) => (
                        <div key={ci} className="m-card">
                          <img
                            src={c.photo ? `/${c.photo}` : '/assets/projects/trump-residences.webp'}
                            alt={c.n}
                            onError={(e) => { e.target.src = '/assets/projects/trump-residences.webp'; }}
                          />
                          <div className="m-card-body">
                            <h4>{c.n}</h4>
                            <small>{c.area || c.sector}, {c.city}</small>
                            <strong>{c.p ? `₹${c.p} Cr*` : 'Price on request'}</strong>
                            <Link to={`/projects/${c.slug}`} onClick={() => setIsOpen(false)}>
                              View details →
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Lead form button */}
                  {m.form && (
                    <div className="form-handoff">
                      <p>Connect with a senior luxury property analyst:</p>
                      <div className="handoff-btns">
                        <button
                          type="button"
                          className="v-btn gold"
                          style={{ padding: '6px 14px', fontSize: '12px' }}
                          onClick={() => setLeadOpen(true)}
                        >
                          Request Call Back
                        </button>
                        <a
                          href={WA_LINK("Hello, I would like to speak to an InvestoClub advisor.")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="v-btn ghost"
                          style={{ padding: '6px 14px', fontSize: '12px' }}
                        >
                          <MessageCircle size={13} /> WhatsApp
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Suggestion Chips */}
                  {m.chips && m.chips.length > 0 && (
                    <div className="chips-row">
                      {m.chips.map((chip, chipIdx) => (
                        <button
                          key={chipIdx}
                          type="button"
                          className="chip-btn"
                          onClick={() => handleSend(chip)}
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="thinking-row">
                <span className="spinner" />
                <span>{thinkingSteps.length > 0 ? `${thinkingSteps[thinkingSteps.length - 1]}…` : 'InvestoAI is researching…'}</span>
              </div>
            )}

            <div ref={logEndRef} />
          </div>

          {/* Callback Lead Drawer */}
          {leadOpen && (
            <div className="lead-drawer">
              <div className="ld-head">
                <h4>Let an advisor call you</h4>
                <button type="button" onClick={() => setLeadOpen(false)}>✕</button>
              </div>
              {leadSubmitted ? (
                <p className="ld-ok">✓ Received! An advisor will call within one working day.</p>
              ) : (
                <form onSubmit={handleLeadSubmit} className="ld-form">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={leadForm.name}
                    onChange={e => setLeadForm({ ...leadForm, name: e.target.value })}
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone or WhatsApp Number"
                    value={leadForm.phone}
                    onChange={e => setLeadForm({ ...leadForm, phone: e.target.value })}
                  />
                  <select
                    value={leadForm.city}
                    onChange={e => setLeadForm({ ...leadForm, city: e.target.value })}
                  >
                    <option value="Gurgaon">Gurgaon</option>
                    <option value="Noida">Noida</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Mumbai">Mumbai</option>
                  </select>
                  <button type="submit" className="v-btn gold" style={{ width: '100%', padding: '10px' }}>
                    Request Call Back
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Form Composer */}
          <form
            className="iai-foot"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <textarea
              rows={1}
              placeholder="Ask anything about properties, rates, or EMIs…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            <button
              type="submit"
              className="send-btn"
              disabled={!input.trim() || isThinking}
              aria-label="Send query"
            >
              <Send size={15} />
            </button>
          </form>
          <p className="fine-note">Research, not financial advice. Verify pricing and RERA before investing.</p>
        </section>
      )}
    </div>
  );
}
