import React, { useState } from 'react';
import { TrendingUp, BarChart3, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { AREAS } from '../../services/aiEngine';
import './MarketIntel.css';

const DRIVERS = {
  'Golf Course Road': 'Home to Fortune 500 India HQs, DLF Golf Club, and India\'s highest average residential rental yields.',
  'Golf Course Ext.': 'Rapidly maturing high-density luxury corridor with upcoming cyber corridors and rapid metro expansion.',
  'Dwarka Expressway': 'Direct 15-minute access to IGI Airport Terminal 3, Yashobhoomi Convention Centre, and Diplomatic Enclave II.',
  'Southern Peripheral': 'Strategic link between NH-48 and Sohna Road; high concentration of new integrated luxury townships.',
  'Sohna Road': 'Aravalli foothill corridor with elevated expressway connectivity and premium villa communities.',
  'Sector 94': 'Noida\'s ultra-luxury epicenter adjacent to South Delhi via Okhla Bird Sanctuary and Kalindi Kunj.',
  'Noida Expressway': 'Institutional IT hub corridor with expansive golf-facing communities and wide multi-lane boulevards.',
  'Sector 150': 'Low-density green sports city corridor with direct access to the upcoming Jewar International Airport.',
  'Worli': 'Mumbai’s pinnacle luxury belt directly enhanced by the Mumbai Coastal Road and Bandra-Worli Sea Link.',
  'Bandra West': 'Elite Bollywood and high-net-worth enclaves with perpetual capital appreciation and zero land supply.'
};

export default function MarketIntel() {
  const [selectedCity, setSelectedCity] = useState('Gurgaon');

  const corridors = AREAS[selectedCity] || [];

  return (
    <section className="v-sec v-navy intel-sec" id="intel">
      <div className="v-wrap">
        <div className="v-head">
          <div>
            <p className="v-eyebrow" style={{ color: 'var(--champ)' }}>Proprietary Market Data</p>
            <h2 className="v-h2">
              Corridor <em>intelligence</em> & capital growth
            </h2>
          </div>

          <div className="city-toggle-bar">
            {Object.keys(AREAS).map(c => (
              <button
                key={c}
                type="button"
                className={`city-toggle-btn ${selectedCity === c ? 'active' : ''}`}
                onClick={() => setSelectedCity(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="intel-grid">
          <div className="intel-table-card">
            <div className="intel-card-head">
              <span className="card-tag">INDICATIVE CORRIDOR METRICS</span>
              <span className="source-note">Updated Q1 2026 · Source: InvestoClub Desk</span>
            </div>

            <div className="table-responsive">
              <table className="intel-table">
                <thead>
                  <tr>
                    <th>Micro-market / Corridor</th>
                    <th>Average Luxury Rate</th>
                    <th>1-Year Growth</th>
                    <th>Primary Growth Driver</th>
                  </tr>
                </thead>
                <tbody>
                  {corridors.map(([name, rate, yoy]) => (
                    <tr key={name}>
                      <td className="corridor-name">
                        <strong>{name}</strong>
                        <small>{selectedCity}</small>
                      </td>
                      <td className="rate-num">
                        ₹{rate.toLocaleString('en-IN')}<small>/sq.ft</small>
                      </td>
                      <td className="growth-num">
                        <span className="growth-pill">
                          <TrendingUp size={12} /> ▲ {yoy}%
                        </span>
                      </td>
                      <td className="driver-note">
                        {DRIVERS[name] || 'High institutional demand, infrastructure upgrades, and tight ready supply.'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="intel-summary-col">
            <div className="intel-metric-box">
              <BarChart3 className="metric-box-icon" size={24} />
              <h4>Institutional Advisory Standards</h4>
              <p>
                Every project tracked in our database undergoes an independent four-point evaluation before publication: Title verification, RERA escrow confirmation, developer balance sheet solvency, and secondary market liquidity.
              </p>
            </div>

            <div className="intel-metric-box gold-border">
              <ShieldCheck className="metric-box-icon gold" size={24} />
              <h4>Private Off-Market Allocations</h4>
              <p>
                Premier developers reserve up to 30% of high-floor inventory and signature penthouses exclusively for wealth advisory channels prior to public launch events.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
