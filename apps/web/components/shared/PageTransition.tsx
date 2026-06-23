'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayChildren, setDisplayChildren] = useState(children);

  useEffect(() => {
    if (pathname) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setDisplayChildren(children);
        setIsTransitioning(false);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  return (
    <div className="relative">
      <div
        className={`transition-opacity duration-500 ${
          isTransitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {displayChildren}
      </div>
      {isTransitioning && (
        <div className="page-transition-panel">
          <div className="flex w-full h-full">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="h-full bg-accent"
                style={{
                  width: '12.5%',
                  animation: `slideDown 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.05}s forwards`,
                }}
              />
            ))}
          </div>
          <style>{`
            @keyframes slideDown {
              0% { transform: translateY(-100%); }
              100% { transform: translateY(100%); }
            }
          `}</style>
        </div>
      )}
    </div>
  );
}
