'use client';

import React, { useEffect, useRef, useState } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

export function AnimatedText({ text, className = '', delay = 0, stagger = 0.03 }: AnimatedTextProps) {
  const words = text.split(' ');
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay * 1000);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`text-reveal ${className}`}>
      {words.map((word, i) => (
        <span
          key={i}
          className="word"
          style={{
            animationDelay: visible ? `${delay + i * stagger}s` : '-1s',
            animationPlayState: visible ? 'running' : 'paused',
          }}
        >
          {word}{' '}
        </span>
      ))}
    </div>
  );
}
