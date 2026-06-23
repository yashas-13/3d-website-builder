"use client";

import React, { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import { TextReveal } from '@/components/shared/MotionWrap';
import { GlassButton } from '@/components/3d';

function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
        <mesh position={[0, 0, 0]}>
          <torusKnotGeometry args={[1.2, 0.4, 128, 16]} />
          <MeshDistortMaterial
            color="#ff4d2e"
            roughness={0.3}
            metalness={0.8}
            distort={0.3}
            speed={2}
          />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.5}>
        <mesh position={[-3, -1.5, -2]}>
          <icosahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial color="#ff4d2e" wireframe />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={1.8}>
        <mesh position={[3, 1.5, -1]}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="#ffffff" wireframe />
        </mesh>
      </Float>
    </>
  );
}

export function Hero() {
  return (
    <section className="relative h-screen w-full bg-black overflow-hidden flex items-center">
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <Scene3D />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <motion.h1
          className="text-white text-[clamp(3rem,7vw,6rem)] font-heading leading-none mb-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <TextReveal text="Create Stunning" />
          <br />
          <span className="text-accent">
            <TextReveal text="3D Websites" delay={0.4} />
          </span>
          <TextReveal text="With AI" delay={0.8} />
        </motion.h1>
        <motion.p
          className="text-[#e0e0e0] max-w-xl mb-8 text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Describe your vision. Our AI builds a unique, interactive 3D website. No coding required.
        </motion.p>
        <motion.div
          className="flex gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
        >
          <GlassButton href="/login" variant="primary">
            Start Building Free
          </GlassButton>
          <GlassButton href="/pricing" variant="glass">
            View Pricing
          </GlassButton>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full animate-bounce mt-2" />
        </div>
      </motion.div>
    </section>
  );
}
