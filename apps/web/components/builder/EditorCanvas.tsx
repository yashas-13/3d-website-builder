"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
// Post-processing removed for build compatibility
// import removed - used inline
// import removed - used inline
import type { SceneConfig } from '@/components/3d/types';

interface EditorCanvasProps {
  scene: SceneConfig;
  selectedNodeId?: string;
  onSelectNode?: (id: string) => void;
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

export function EditorCanvas({ scene, selectedNodeId, onSelectNode }: EditorCanvasProps) {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, toneMapping: 3, toneMappingExposure: 1.2 }}
      >
        <Suspense fallback={null}>
          <SceneContent scene={scene} />
          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            minDistance={2}
            maxDistance={20}
          />

        </Suspense>
      </Canvas>
    </div>
  );
}
