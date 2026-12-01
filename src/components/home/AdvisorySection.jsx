import React from 'react';
import { ShieldCheck, Globe2, Scale, KeyRound, MessageCircle, Phone } from 'lucide-react';
import { WA_LINK } from '../../services/aiEngine';
import './AdvisorySection.css';

const ADVISORY_PILLARS = [
  {
    icon: Globe2,
    title: 'Dedicated NRI & Global Wealth Desk',
    desc: 'Specialized transaction support for NRIs across USA, UK, Singapore, and UAE. Seamless handling of NRE/NRO accounts, RBI/FEMA regulations, digital documentation, and remote site video walkthroughs.'
  },
  {
    icon: Scale,
    title: 'Zero Buyer Brokerage on Primary Launches',
    desc: 'Our advisory fees are institutional and absorbed directly by the master developers. You receive objective, fiduciary-level counsel, comparative financial models, and negotiation support at zero cost.'
  },
  {
    icon: KeyRound,
    title: 'VIP Floor & Penthouse Allocations',
    desc: 'Through our executive developer relationships, our clients access preferential high-floor units, panoramic park/golf-facing residences, and private pre-booking windows before general public releases.'
  },
  {
    icon: ShieldCheck,
    title: 'Rigorous 4-Point Due Diligence',
    desc: 'Every listed property is audited against municipal town planning sanctions, registered RERA filings, encumbrance certificates, and developer financial liquidity before recommendation.'
  }
];

export default function AdvisorySection() {
  return (
    <section className="v-sec v-paper advisory-sec" id="research">
      <div className="v-wrap">
        <div className="v-head">
          <div>
            <p className="v-eyebrow">The InvestoClub Distinction</p>
            <h2 className="v-h2">
              Private wealth advisory for <em>luxury acquisitions</em>
            </h2>
          </div>
          <p className="advisory-sub">
            We operate as your personal real estate family office, protecting your capital and securing prime generational assets across India's top metropolitan cities.
          </p>
        </div>

        <div className="pillars-grid">
          {ADVISORY_PILLARS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div key={idx} className="pillar-card">
                <div className="pillar-icon-wrap">
                  <Icon size={24} />
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="advisory-cta-banner">
          <div className="cta-banner-text">
            <h3>Speak directly with a Senior Portfolio Director</h3>
            <p>Schedule a confidential portfolio review or arrange an escorted private site inspection.</p>
          </div>
          <div className="cta-banner-actions">
            <a href="tel:+917292002003" className="v-btn ghost" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>
              <Phone size={16} />
              <span>+91 72920 02003</span>
            </a>
            <a
              href={WA_LINK("Hello, I would like to schedule a confidential luxury portfolio consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="v-btn gold"
            >
              <MessageCircle size={16} />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
