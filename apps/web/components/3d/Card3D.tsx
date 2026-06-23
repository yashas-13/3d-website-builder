"use client";

import React from 'react';
import { Float } from '@react-three/drei';

interface Card3DProps {
  position?: [number, number, number];
  color?: string;
  width?: number;
  height?: number;
  children?: React.ReactNode;
}

export function Card3D({ position = [0, 0, 0], color = '#ffffff', width = 2, height = 3 }: Card3DProps) {
  return (
    <Float speed={1} floatIntensity={0.5}>
      <mesh position={position}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          color={color}
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  );
}
