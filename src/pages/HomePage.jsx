import React, { useEffect } from 'react';
import HeroBanner from '../components/home/HeroBanner';
import CitiesSection from '../components/home/CitiesSection';
import FeaturedProjects from '../components/home/FeaturedProjects';
import MarketIntel from '../components/home/MarketIntel';
import AdvisorySection from '../components/home/AdvisorySection';
import InvestmentCalc from '../components/home/InvestmentCalc';
import DevelopersSection from '../components/home/DevelopersSection';
import NewsletterSection from '../components/home/NewsletterSection';
import './HomePage.css';

export default function HomePage() {
  useEffect(() => {
    // Handle anchor links when loaded with #hash
    if (window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, []);

  return (
    <div className="home-page">
      <HeroBanner />
      <CitiesSection />
      <FeaturedProjects />
      <MarketIntel />
      <AdvisorySection />
      <InvestmentCalc />
      <DevelopersSection />
      <NewsletterSection />
    </div>
  );
}
