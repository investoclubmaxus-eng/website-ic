import React, { useState } from 'react';
import { Calculator, MessageCircle, ArrowRight } from 'lucide-react';
import { formatCurrency, WA_LINK } from '../../services/aiEngine';
import './InvestmentCalc.css';

export default function InvestmentCalc() {
  const [propertyPriceCr, setPropertyPriceCr] = useState(5.0);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [tenureYears, setTenureYears] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);

  const propertyPrice = propertyPriceCr * 1e7;
  const downPayment = propertyPrice * (downPaymentPct / 100);
  const loanAmount = propertyPrice - downPayment;

  // Monthly EMI Formula: E = P * r * (1 + r)^n / ((1 + r)^n - 1)
  const monthlyRate = interestRate / 1200;
  const numMonths = tenureYears * 12;
  const emi =
    loanAmount > 0
      ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numMonths)) /
        (Math.pow(1 + monthlyRate, numMonths) - 1)
      : 0;

  const totalPayable = emi * numMonths;
  const totalInterest = totalPayable - loanAmount;
  const principalShare = Math.round((loanAmount / totalPayable) * 100) || 50;
  const interestShare = 100 - principalShare;

  return (
    <section className="v-sec v-paper calc-section" id="calc2">
      <div className="v-wrap">
        <div className="v-head">
          <div>
            <p className="v-eyebrow">Financial Planning Tool</p>
            <h2 className="v-h2">
              Luxury acquisition <em>EMI & cash-flow</em> calculator
            </h2>
          </div>
          <p className="calc-head-desc">
            Model capital requirements, down payment ratios, and monthly amortisation for premium residential purchases.
          </p>
        </div>

        <div className="calc-container">
          {/* Sliders Column */}
          <div className="calc-controls">
            <div className="control-group">
              <div className="control-label-row">
                <label htmlFor="propPrice">Property Consideration</label>
                <span className="control-val">₹{propertyPriceCr.toFixed(1)} Cr</span>
              </div>
              <input
                id="propPrice"
                type="range"
                min="1.0"
                max="30.0"
                step="0.5"
                value={propertyPriceCr}
                onChange={(e) => setPropertyPriceCr(parseFloat(e.target.value))}
                className="calc-range"
              />
              <div className="range-bounds">
                <span>₹1 Cr</span>
                <span>₹15 Cr</span>
                <span>₹30 Cr</span>
              </div>
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <label htmlFor="downPay">Down Payment</label>
                <span className="control-val">
                  {downPaymentPct}% ({formatCurrency(downPayment)})
                </span>
              </div>
              <input
                id="downPay"
                type="range"
                min="10"
                max="50"
                step="5"
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(parseInt(e.target.value, 10))}
                className="calc-range"
              />
              <div className="range-bounds">
                <span>10%</span>
                <span>25%</span>
                <span>50%</span>
              </div>
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <label htmlFor="tenure">Repayment Tenure</label>
                <span className="control-val">{tenureYears} Years</span>
              </div>
              <input
                id="tenure"
                type="range"
                min="5"
                max="30"
                step="5"
                value={tenureYears}
                onChange={(e) => setTenureYears(parseInt(e.target.value, 10))}
                className="calc-range"
              />
              <div className="range-bounds">
                <span>5 Years</span>
                <span>15 Years</span>
                <span>30 Years</span>
              </div>
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <label htmlFor="interest">Interest Rate (Indicative)</label>
                <span className="control-val">{interestRate.toFixed(1)}% p.a.</span>
              </div>
              <input
                id="interest"
                type="range"
                min="7.0"
                max="12.0"
                step="0.25"
                value={interestRate}
                onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                className="calc-range"
              />
              <div className="range-bounds">
                <span>7.0%</span>
                <span>9.0%</span>
                <span>12.0%</span>
              </div>
            </div>
          </div>

          {/* Results Summary Card */}
          <div className="calc-results-card">
            <div className="results-badge">
              <Calculator size={16} /> Live Monthly Schedule
            </div>

            <div className="emi-highlight-box">
              <small>Estimated Monthly Outflow</small>
              <h3>{formatCurrency(emi)}</h3>
              <span>per month for {tenureYears} years</span>
            </div>

            <div className="breakdown-list">
              <div className="breakdown-item">
                <span>Loan Required (Principal)</span>
                <strong>{formatCurrency(loanAmount)}</strong>
              </div>
              <div className="breakdown-item">
                <span>Total Interest Payable</span>
                <strong>{formatCurrency(totalInterest)}</strong>
              </div>
              <div className="breakdown-item total">
                <span>Total Financial Outflow</span>
                <strong>{formatCurrency(totalPayable)}</strong>
              </div>
            </div>

            {/* Proportion Bar */}
            <div className="proportion-wrap">
              <div className="proportion-bar">
                <div
                  className="bar-principal"
                  style={{ width: `${principalShare}%` }}
                  title={`Principal: ${principalShare}%`}
                />
                <div
                  className="bar-interest"
                  style={{ width: `${interestShare}%` }}
                  title={`Interest: ${interestShare}%`}
                />
              </div>
              <div className="proportion-labels">
                <span className="lbl-principal">■ Principal: {principalShare}%</span>
                <span className="lbl-interest">■ Interest: {interestShare}%</span>
              </div>
            </div>

            <a
              href={WA_LINK(
                `Hello, I calculated an EMI of ${formatCurrency(emi)}/mo on a property of ₹${propertyPriceCr} Cr. Please share matching projects and mortgage terms.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="v-btn gold calc-cta"
            >
              <MessageCircle size={16} />
              <span>Discuss Loan & Match Homes</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
