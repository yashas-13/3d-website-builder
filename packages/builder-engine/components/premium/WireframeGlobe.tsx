"use client";

import React from 'react';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';

interface WireframeGlobeProps {
  color?: string;
  size?: number;
}

export function WireframeGlobe({ color = '#ff4d2e', size = 2 }: WireframeGlobeProps) {
  return (
    <Sphere args={[size, 32, 32]}>
      <MeshDistortMaterial
        color={color}
        wireframe
        roughness={0.3}
        metalness={0.8}
        distort={0.1}
        speed={1}
      />
    </Sphere>
  );
}
