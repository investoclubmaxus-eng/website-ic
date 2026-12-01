import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import './CitiesSection.css';

const CITIES_DATA = [
  {
    city: 'Gurgaon',
    state: 'National Capital Region',
    avgRate: '₹21,500/sq.ft',
    growth: '+14.8% YoY',
    desc: 'The corporate powerhouse of North India. Home to DLF Golf Course Road, Dwarka Expressway, and premier branded sky mansions.',
    img: '/assets/cities/gurgaon.jpg',
    tags: ['Golf Course Rd', 'Dwarka Exp', 'SPR']
  },
  {
    city: 'Noida',
    state: 'Uttar Pradesh (NCR)',
    avgRate: '₹18,200/sq.ft',
    growth: '+15.2% YoY',
    desc: 'Rapidly appreciating corridor powered by the upcoming Jewar International Airport, Sector 94 ultra-luxury towers, and golf communities.',
    img: '/assets/cities/noida.jpg',
    tags: ['Sector 94', 'Noida Expressway', 'Sector 150']
  },
  {
    city: 'Mumbai',
    state: 'Maharashtra',
    avgRate: '₹55,000/sq.ft',
    growth: '+8.6% YoY',
    desc: 'India’s financial capital and pinnacle of prestige. Iconic sea-facing estates in Worli, Bandra, and boutique châteaux in Alibaug.',
    img: '/assets/cities/mumbai.jpg',
    tags: ['Worli Sea Face', 'Bandra West', 'Alibaug']
  },
  {
    city: 'Delhi',
    state: 'National Capital Territory',
    avgRate: '₹62,000/sq.ft',
    growth: '+7.4% YoY',
    desc: 'Bespoke builder floors, bungalows, and embassy-belt residences across Lutyens, Golf Links, Vasant Vihar, and Greater Kailash.',
    img: '/assets/cities/delhi.jpg',
    tags: ['Golf Links', 'Vasant Vihar', 'Defence Colony']
  },
  {
    city: 'Bangalore',
    state: 'Karnataka',
    avgRate: '₹16,400/sq.ft',
    growth: '+12.1% YoY',
    desc: 'India’s silicon capital. Ultra-luxury penthouses on Vittal Mallya Road and expansive villa enclaves in Hebbal and Whitefield.',
    img: '/assets/cities/bangalore.jpg',
    tags: ['Vittal Mallya', 'Hebbal', 'Whitefield']
  },
  {
    city: 'Goa',
    state: 'Goa Coast',
    avgRate: '₹28,000/sq.ft',
    growth: '+16.5% YoY',
    desc: 'The premier holiday and second-home haven. Private designer Portuguese villas in Assagao, Siolim, Candolim, and Dona Paula.',
    img: '/assets/cities/goa.jpg',
    tags: ['Assagao Villas', 'Siolim', 'Candolim']
  }
];

export default function CitiesSection() {
  return (
    <section className="v-sec v-ivory cities-section" id="cities">
      <div className="v-wrap">
        <div className="v-head">
          <div>
            <p className="v-eyebrow">Prime Real Estate Corridors</p>
            <h2 className="v-h2">
              Explore India's <em>top luxury</em> markets
            </h2>
          </div>
          <Link to="/projects" className="v-link">
            <span>View all inventory</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="cities-grid">
          {CITIES_DATA.map(c => (
            <Link
              key={c.city}
              to={`/projects?city=${c.city}`}
              className="city-card"
            >
              <div className="city-img-wrap">
                <img
                  src={c.img}
                  alt={c.city}
                  className="city-img"
                  loading="lazy"
                  onError={(e) => { e.target.src = '/assets/cities/delhi.jpg'; }}
                />
                <div className="city-gradient" />
                <span className="city-growth-badge">{c.growth}</span>
              </div>

              <div className="city-info">
                <div className="city-header-row">
                  <div>
                    <h3 className="city-name">{c.city}</h3>
                    <small className="city-state">{c.state}</small>
                  </div>
                  <span className="city-rate">{c.avgRate}</span>
                </div>

                <p className="city-desc">{c.desc}</p>

                <div className="city-tags">
                  {c.tags.map(t => (
                    <span key={t} className="city-subtag">
                      <MapPin size={10} /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
