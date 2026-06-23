"use client";

import React from 'react';
import { Float, MeshDistortMaterial } from '@react-three/drei';

interface Hero3DProps {
  color?: string;
  position?: [number, number, number];
}

export function Hero3D({ color = '#ff4d2e', position = [0, 0, 0] }: Hero3DProps) {
  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
        <mesh>
          <torusKnotGeometry args={[1.2, 0.4, 128, 16]} />
          <MeshDistortMaterial
            color={color}
            roughness={0.3}
            metalness={0.8}
            distort={0.3}
            speed={2}
          />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.5}>
        <mesh position={[-2.5, -1.5, -1]}>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color={color} wireframe />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={1.8}>
        <mesh position={[2.5, 1.5, -0.5]}>
          <octahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial color="#ffffff" wireframe />
        </mesh>
      </Float>
    </group>
  );
}
