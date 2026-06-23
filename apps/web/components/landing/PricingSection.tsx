"use client";

import React from 'react';
import { AnimatedText } from '@/components/shared/AnimatedText';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for getting started',
    features: ['1 3D Website', '5 AI Generations', 'Basic Templates', '50 Scene Nodes', 'Community Support'],
    cta: 'Get Started',
    href: '/login',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/month',
    description: 'For professionals and creators',
    features: [
      '10 3D Websites',
      '100 AI Generations',
      'All Templates',
      '200 Scene Nodes',
      'Custom Domain',
      'Code Export',
      'Priority Support',
    ],
    cta: 'Start Pro',
    href: '/api/stripe/create-checkout-session',
    featured: true,
  },
  {
    name: 'Business',
    price: '$49',
    period: '/month',
    description: 'For teams and agencies',
    features: [
      'Unlimited 3D Websites',
      'Unlimited AI Generations',
      'All + Premium Templates',
      'Unlimited Scene Nodes',
      'Custom Domains',
      'Code Export',
      'Remove Branding',
      '10 Team Seats',
      'Dedicated Support',
    ],
    cta: 'Contact Sales',
    href: '/pricing',
    featured: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="bg-black py-24 px-3">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-white text-4xl md:text-5xl font-heading mb-4 text-center">
          <AnimatedText text="Simple, transparent pricing" />
        </h2>
        <p className="text-[#9a9a9a] text-center max-w-xl mx-auto mb-12">
          Start free, upgrade when you need more power. No hidden fees.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 flex flex-col transition-transform duration-300 hover:-translate-y-1 ${
                plan.featured
                  ? 'bg-accent text-black border-2 border-accent'
                  : 'bg-[#111] border border-white/10 text-white'
              }`}
            >
              <h3 className="text-2xl font-heading mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-heading">{plan.price}</span>
                {plan.period && <span className="text-sm opacity-70">{plan.period}</span>}
              </div>
              <p className={`text-sm mb-6 ${plan.featured ? 'text-black/70' : 'text-[#9a9a9a]'}`}>
                {plan.description}
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className={`w-4 h-4 ${plan.featured ? 'text-black' : 'text-accent'}`} />
                    {f}
                  </li>
                ))}
              </ul>

              <Link href={plan.href}>
                <Button
                  variant={plan.featured ? 'secondary' : 'primary'}
                  className="w-full justify-center"
                  showArrow
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
