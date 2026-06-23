"use client";

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import { Button } from '@/components/ui/button';
import { AnimatedText } from '@/components/shared/AnimatedText';
import Link from 'next/link';

function ParticleField() {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    position: [
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10 - 2,
    ] as [number, number, number],
    size: Math.random() * 0.05 + 0.02,
  }));

  return (
    <>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[p.size, 8, 8]} />
          <meshBasicMaterial color="#ff4d2e" opacity={0.6} transparent />
        </mesh>
      ))}
    </>
  );
}

export function CTA() {
  return (
    <section className="relative bg-black py-32 px-3 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ParticleField />
          <Float speed={1.5} floatIntensity={1}>
            <mesh position={[0, 0, 0]}>
              <torusGeometry args={[1.5, 0.05, 16, 100]} />
              <MeshDistortMaterial color="#ff4d2e" roughness={0.3} metalness={0.5} distort={0.2} />
            </mesh>
          </Float>
        </Canvas>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <h2 className="text-white text-4xl md:text-5xl font-heading mb-6">
          <AnimatedText text="Ready to build something amazing?" />
        </h2>
        <p className="text-[#9a9a9a] text-lg mb-8 max-w-xl mx-auto">
          Join creators who are already building stunning 3D websites. Start free, no credit card required.
        </p>
        <Link href="/login">
          <Button variant="primary" size="lg" showArrow>
            Start Building Free
          </Button>
        </Link>
      </div>
    </section>
  );
}
