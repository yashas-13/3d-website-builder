"use client";

import React from 'react';
import { AnimatedText } from '@/components/shared/AnimatedText';
import { Sparkles, Wand2, Globe, Code2, Palette, Zap } from 'lucide-react';

const features = [
  {
    number: '01',
    icon: Sparkles,
    title: 'AI-Powered Creation',
    description: 'Describe your vision in natural language and watch AI generate a complete 3D website with unique design.',
  },
  {
    number: '02',
    icon: Wand2,
    title: 'Visual Drag & Drop',
    description: 'Fine-tune every element with our intuitive 3D editor. No coding skills needed.',
  },
  {
    number: '03',
    icon: Globe,
    title: 'One-Click Publishing',
    description: 'Publish to a custom subdomain instantly. Pro users get custom domain support.',
  },
  {
    number: '04',
    icon: Code2,
    title: 'Clean Code Export',
    description: 'Export your site as production-ready React + Three.js code.',
  },
  {
    number: '05',
    icon: Palette,
    title: 'Unique Design DNA',
    description: 'Every site gets a procedural seed — no two websites ever look the same.',
  },
  {
    number: '06',
    icon: Zap,
    title: 'Scroll Animations',
    description: 'Cinematic scroll-triggered animations, text reveals, and 3D transitions.',
  },
];

export function Features() {
  return (
    <section id="features" className="bg-white py-16 md:py-24 px-3">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-black text-4xl md:text-5xl font-heading mb-12 px-2">
          <AnimatedText text="Everything you need to build stunning 3D sites" />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {features.map((feature, i) => (
            <div
              key={feature.number}
              className="bg-[#f4f4f4] rounded-xl p-6 flex flex-col gap-4 min-h-[250px] group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="flex items-start justify-between">
                <feature.icon className="w-6 h-6 text-[#696969]" />
                <span className="font-mono text-sm text-[#696969] tracking-wider">{feature.number}</span>
              </div>
              <div className="flex flex-col gap-2 mt-auto">
                <h3 className="text-black text-2xl font-heading">{feature.title}</h3>
                <p className="text-[#696969] text-base leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
