import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import StatsSection from '@/components/StatsSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent">
      <Header />
      <HeroSection />
      
      <ScrollReveal direction="up" duration={1.0}>
        <FeaturesSection />
      </ScrollReveal>
      
      <ScrollReveal direction="up" delay={0.2} duration={1.0}>
        <StatsSection />
      </ScrollReveal>
      
      <ScrollReveal direction="up" delay={0.1} duration={1.0}>
        <CTASection />
      </ScrollReveal>

      <Footer />
    </main>
  );
}
