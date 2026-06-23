"use client";

import React from 'react';
import { Nav } from '@/components/shared/Nav';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { Marquee } from '@/components/landing/Marquee';
import { PricingSection } from '@/components/landing/PricingSection';
import { CTA } from '@/components/landing/CTA';
import { Footer } from '@/components/landing/Footer';

export default function HomePage() {
  return (
    <main>
      <Nav />
      <Hero />
      <Features />
      <Marquee />
      <PricingSection />
      <CTA />
      <Footer />
    </main>
  );
}
