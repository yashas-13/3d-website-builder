"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { SceneRenderer } from '@/components/3d';
import type { SceneConfig } from '@/components/3d/types';
import { createDefaultScene } from '@/components/3d';

export default function SitePage() {
  const params = useParams();
  const [scene, setScene] = useState<SceneConfig>(createDefaultScene());
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const loadSite = async () => {
      try {
        // Fetch published site by slug
        const res = await fetch(`/api/site/${params.slug}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            setScene(data.data.sceneConfig);
          } else {
            setNotFound(true);
          }
        } else {
          setNotFound(true);
        }
      } catch {
        setNotFound(true);
      }
      setLoading(false);
    };
    loadSite();
  }, [params.slug]);

  if (loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="h-screen bg-black flex items-center justify-center flex-col gap-4">
        <h1 className="text-white text-4xl font-heading">Site Not Found</h1>
        <p className="text-[#9a9a9a]">This 3D website does not exist.</p>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-black">
      <SceneRenderer scene={scene} controls={false} />
    </div>
  );
}
