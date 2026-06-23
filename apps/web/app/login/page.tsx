"use client";

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Nav } from '@/components/shared/Nav';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [isSignup, setIsSignup] = useState(false);
  const [identifier, setIdentifier] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await signIn('credentials', {
      identifier,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError('Invalid username/email or password');
      setLoading(false);
    } else {
      router.push('/dashboard');
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await res.json();

      if (data.success) {
        // Auto-login after signup
        const result = await signIn('credentials', {
          identifier: username,
          password,
          redirect: false,
        });
        if (result?.ok) router.push('/dashboard');
      } else {
        setError(data.error || 'Signup failed');
      }
    } catch (e) {
      setError('Connection failed');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-black">
      <Nav />
      <div className="flex items-center justify-center min-h-screen px-3">
        <div className="w-full max-w-md">
          <h1 className="text-white text-4xl font-heading mb-2 text-center">
            {isSignup ? 'Create Account' : 'Sign In'}
          </h1>
          <p className="text-[#9a9a9a] text-center mb-8">
            {isSignup 
              ? 'Create your account and start building 3D websites'
              : 'Sign in to your account to continue'}
          </p>

          {isSignup ? (
            <form onSubmit={handleSignup} className="space-y-4">
              <Input
                label="Username"
                type="text"
                placeholder="cooluser"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                label="Password"
                type="password"
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <Button type="submit" className="w-full justify-center" showArrow disabled={loading}>
                {loading ? 'Creating...' : 'Create Account'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                label="Username or Email"
                type="text"
                placeholder="cooluser or you@example.com"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <Button type="submit" className="w-full justify-center" showArrow disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          )}

          <p className="text-[#696969] text-center mt-6 text-sm">
            {isSignup ? (
              <>Already have an account?{' '}
                <button onClick={() => setIsSignup(false)} className="text-accent hover:underline bg-transparent border-none cursor-pointer">
                  Sign in
                </button>
              </>
            ) : (
              <>Don&apos;t have an account?{' '}
                <button onClick={() => setIsSignup(true)} className="text-accent hover:underline bg-transparent border-none cursor-pointer">
                  Create one
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </main>
  );
}
