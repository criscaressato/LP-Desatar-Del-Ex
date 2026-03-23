/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Concept } from './components/Concept';
import { Unlock } from './components/Unlock';
import { ForWhom } from './components/ForWhom';
import { Expectations } from './components/Expectations';
import { Bonuses } from './components/Bonuses';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { StickyCTA } from './components/StickyCTA';
import { ExitIntentPopup } from './components/ExitIntentPopup';

export default function App() {
  const [showStickyCTA, setShowStickyCTA] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Mostra o botão flutuante quando passar da seção de preço ou ela estiver visível
        setShowStickyCTA(entry.isIntersecting || entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );

    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      observer.observe(pricingSection);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToPremium = () => {
    const element = document.getElementById('premium-card');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-brand-red/30 selection:text-white">
      <Navbar onCtaClick={scrollToPremium} />
      
      <main>
        <Hero onCtaClick={scrollToPremium} />
        <Problem />
        <Concept />
        <Unlock />
        <ForWhom />
        <Expectations />
        <Bonuses />
        <Pricing />
        <Testimonials />
        <FAQ />
        <FinalCTA onCtaClick={scrollToPremium} />
      </main>

      <Footer />
      <StickyCTA show={showStickyCTA} onClick={() => scrollToPremium()} />
      <ExitIntentPopup />
    </div>
  );
}
