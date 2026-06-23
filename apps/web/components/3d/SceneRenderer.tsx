"use client";

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
// Post-processing removed
import type { SceneConfig } from '@/components/3d/types';

interface SceneRendererProps {
  scene: SceneConfig;
  controls?: boolean;
  cameraPosition?: [number, number, number];
}

function SceneContent({ scene }: { scene: SceneConfig }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <directionalLight position={[-5, -5, -5]} intensity={0.5} />
      <Environment preset={scene.settings.environment} />
      
      {scene.nodes.map((node) => {
        switch (node.type) {
          case 'mesh':
            return (
              <mesh
                key={node.id}
                position={node.position}
                rotation={node.rotation}
                scale={node.scale}
              >
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial
                  color={(node.properties.color as string) || '#ff4d2e'}
                  roughness={(node.properties.roughness as number) || 0.3}
                  metalness={(node.properties.metalness as number) || 0.5}
                />
              </mesh>
            );
          default:
            return null;
        }
      })}
    </>
  );
}

export function SceneRenderer({ scene, controls = true, cameraPosition = [0, 0, 5] }: SceneRendererProps) {
  return (
    <Canvas camera={{ position: cameraPosition, fov: 45 }}>
      <SceneContent scene={scene} />
      {controls && <OrbitControls />}

    </Canvas>
  );
}
