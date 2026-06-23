"use client";

import React from 'react';
import { Float, MeshDistortMaterial } from '@react-three/drei';

interface FloatingTorusKnotProps {
  color?: string;
  position?: [number, number, number];
  size?: number;
}

export function FloatingTorusKnot({ color = '#ff4d2e', position = [0, 0, 0], size = 1.2 }: FloatingTorusKnotProps) {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
      <mesh position={position}>
        <torusKnotGeometry args={[size, size * 0.33, 128, 16]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.3}
          metalness={0.8}
          distort={0.3}
          speed={2}
        />
      </mesh>
    </Float>
  );
}
