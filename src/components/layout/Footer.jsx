import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { WA_LINK } from '../../services/aiEngine';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="ftx" id="contact">
      <div className="ftx-skyline" aria-hidden="true">
        <img src="/assets/footer-skyline.png" alt="" className="skyline-img" />
      </div>

      <div className="v-wrap ftx-content">
        <div className="ftx-top">
          <div className="ftx-brand">
            <Link to="/" className="ftx-logo">
              Investo<span className="logo-accent">Club</span>
            </Link>
            <p className="ftx-tagline">
              India's premier real estate wealth advisory and luxury property platform. We provide institutional-grade due diligence, exclusive launch allocations, and private negotiation for high-net-worth investors and family offices.
            </p>
            <div className="ftx-badges">
              <span className="ftx-badge">
                <ShieldCheck size={14} /> RERA Verified Portfolios
              </span>
              <span className="ftx-badge">
                <span>✦</span> Zero Buyer Advisory Fees
              </span>
            </div>
          </div>

          <div className="ftx-col">
            <h4 className="ftx-h4">Key Markets</h4>
            <ul className="ftx-nav">
              <li><Link to="/projects?city=Gurgaon">Gurgaon Luxury Homes</Link></li>
              <li><Link to="/projects?city=Noida">Noida Golf & Expressways</Link></li>
              <li><Link to="/projects?city=Mumbai">Mumbai Prime & South Bombay</Link></li>
              <li><Link to="/projects?city=Delhi">Delhi South & Lutyens</Link></li>
              <li><Link to="/projects?loc=Golf+Course+Road">Golf Course Road Corridor</Link></li>
              <li><Link to="/projects?loc=Dwarka+Expressway">Dwarka Expressway Enclaves</Link></li>
            </ul>
          </div>

          <div className="ftx-col">
            <h4 className="ftx-h4">Collections</h4>
            <ul className="ftx-nav">
              <li><Link to="/projects?col=new">New Developer Launches</Link></li>
              <li><Link to="/projects?col=ultra">₹10 Cr+ Ultra Luxury</Link></li>
              <li><Link to="/projects?col=brand">Branded Residences</Link></li>
              <li><Link to="/projects?cat=Penthouses">Sky Villas & Penthouses</Link></li>
              <li><Link to="/ai">InvestoAI Property Analyst</Link></li>
              <li><Link to="/#calc2">Investment & EMI Calculator</Link></li>
            </ul>
          </div>

          <div className="ftx-col">
            <h4 className="ftx-h4">Private Advisory Desk</h4>
            <div className="ftx-contacts">
              <a href="tel:+917292002003" className="ftx-contact-item">
                <Phone size={15} />
                <span>+91 72920 02003</span>
              </a>
              <a
                href={WA_LINK("Hello InvestoClub team, I would like to consult with an advisor.")}
                target="_blank"
                rel="noopener noreferrer"
                className="ftx-contact-item"
              >
                <MessageCircle size={15} />
                <span>WhatsApp Senior Desk</span>
              </a>
              <div className="ftx-contact-item">
                <MapPin size={15} />
                <span>Golf Course Road, Gurgaon, NCR</span>
              </div>
            </div>
            <p className="ftx-hours">
              Advisors available Monday to Saturday: 9:30 AM – 7:30 PM IST. NRI dedicated desk available for US, UK & UAE timezones.
            </p>
          </div>
        </div>

        <div className="ftx-disclaimer">
          <p>
            <strong>Disclaimer & Compliance:</strong> InvestoClub is a real estate research and consulting platform. All property specifications, floor plans, dimensions, launch pricing, and completion timelines are indicative and subject to change by respective developers. Buyers are advised to independently verify RERA certificates, title documents, and state approvals before entering into agreements.
          </p>
        </div>

        <div className="ftx-bottom">
          <p>© {new Date().getFullYear()} InvestoClub Advisory LLP. All rights reserved.</p>
          <div className="ftx-legal-links">
            <Link to="/#intel">Market Intel</Link>
            <Link to="/ai">AI Engine</Link>
            <Link to="/projects">All Projects</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
