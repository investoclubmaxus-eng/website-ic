import React, { useState } from 'react';
import { Mail, CheckCircle2, ShieldCheck } from 'lucide-react';
import './NewsletterSection.css';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="v-sec v-ivory nl-sec" id="newsletter">
      <div className="v-wrap">
        <div className="nl-card">
          <div className="nl-text">
            <span className="nl-kicker">✦ PRIVATE INVESTOR INTELLIGENCE</span>
            <h2 className="nl-title">
              The Quarterly <em>Luxury Real Estate</em> Memorandum
            </h2>
            <p className="nl-desc">
              Curated market intelligence, unpublished launch allocations, capital appreciation indices, and institutional yield analysis delivered directly to your inbox once every quarter. Strictly no spam.
            </p>
            <div className="nl-badges">
              <span><ShieldCheck size={13} /> Strict Fiduciary Privacy</span>
              <span>✦ Read by 4,200+ HNW Investors & Family Offices</span>
            </div>
          </div>

          <div className="nl-form-col">
            {submitted ? (
              <div className="nl-success">
                <CheckCircle2 size={32} className="success-icon" />
                <h4>Welcome to the InvestoClub Private Circulation</h4>
                <p>We've sent a confirmation link to <strong>{email}</strong>.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="nl-form">
                <div className="nl-input-wrap">
                  <Mail size={16} className="nl-icon" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your private email address…"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="nl-input"
                  />
                </div>
                <button type="submit" className="v-btn gold nl-submit">
                  <span>Subscribe to Memorandum</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
