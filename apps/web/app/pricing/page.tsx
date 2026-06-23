"use client";

import React from 'react';
import { Nav } from '@/components/shared/Nav';
import { PricingSection } from '@/components/landing/PricingSection';
import { Footer } from '@/components/landing/Footer';

export default function PricingPage() {
  return (
    <main>
      <Nav />
      <div className="pt-20">
        <PricingSection />
      </div>
      <Footer />
    </main>
  );
}
