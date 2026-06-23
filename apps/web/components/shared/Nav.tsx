'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';

export function Nav() {
  const { data: session } = useSession();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-3 py-3 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <span className="text-black font-bold text-sm">3D</span>
          </div>
          <span className="text-white font-heading font-medium hidden sm:block">3D Forge</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/pricing" className="text-white/70 hover:text-white text-sm transition-colors">
            Pricing
          </Link>
          {session?.user ? (
            <>
              <Link href="/dashboard" className="text-white/70 hover:text-white text-sm transition-colors">
                Dashboard
              </Link>
              <Button variant="ghost" size="sm" onClick={() => signOut()}>
                Sign Out
              </Button>
            </>
          ) : (
            <Link href="/login">
              <Button variant="primary" size="sm" showArrow>
                Sign In
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
