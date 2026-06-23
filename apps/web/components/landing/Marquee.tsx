"use client";

import React, { useRef, useEffect, useState } from 'react';

const logos = [
  '3D Websites', 'AI Generated', 'Custom Domains', 'No Code',
  'Scroll Magic', 'Procedural', 'Unique Designs', 'Fast Hosting',
  '3D Websites', 'AI Generated', 'Custom Domains', 'No Code',
  'Scroll Magic', 'Procedural', 'Unique Designs', 'Fast Hosting',
];

export function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (trackRef.current?.offsetLeft || 0));
    setScrollLeft(trackRef.current?.scrollLeft || 0);
  };

  const handleMouseUp = () => setIsDragging(false);
  const handleMouseLeave = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (trackRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (trackRef.current) trackRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="bg-black py-12 overflow-hidden">
      <div
        ref={trackRef}
        className="marquee-container no-scrollbar"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
      >
        <div className="marquee-track">
          {logos.map((logo, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-6 py-3 border border-white/10 rounded-full text-white/70 font-heading text-sm hover:border-accent hover:text-accent transition-colors cursor-default"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
