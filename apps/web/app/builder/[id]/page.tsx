"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Toolbar } from '@/components/builder/Toolbar';
import { EditorCanvas } from '@/components/builder/EditorCanvas';
import { ComponentTree } from '@/components/builder/ComponentTree';
import { PropertiesPanel } from '@/components/builder/PropertiesPanel';
import { AIPromptDialog } from '@/components/builder/AIPromptDialog';
import type { SceneConfig, SectionConfig } from '@/components/3d/types';
import { createDefaultScene } from '@/components/3d';
import { generateSlug } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Brain } from 'lucide-react';

export default function BuilderPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session, status } = useSession();
  const [scene, setScene] = useState<SceneConfig>(createDefaultScene());
  const [title, setTitle] = useState('Untitled Project');
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const [isPreview, setIsPreview] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [showPublish, setShowPublish] = useState(false);
  const [aiMode, setAiMode] = useState<'generate' | 'edit'>('generate');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login');
    if (status === 'authenticated' && params.id) {
      loadProject(params.id as string);
    }
  }, [status, params.id]);

  const loadProject = async (id: string) => {
    try {
      const res = await fetch(`/api/projects/${id}`);
      const data = await res.json();
      if (data.success) {
        const project = data.data;
        setTitle(project.title);
        if (project.sceneConfig) {
          setScene(project.sceneConfig);
        }
      }
    } catch (e) {
      console.error('Failed to load project');
    }
    setLoading(false);
  };

  const handleSave = useCallback(async () => {
    if (!params.id) return;
    setSaving(true);
    try {
      await fetch(`/api/projects/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, sceneConfig: scene }),
      });
    } catch (e) {
      console.error('Failed to save');
    }
    setSaving(false);
  }, [params.id, title, scene]);

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(handleSave, 30000);
    return () => clearInterval(interval);
  }, [handleSave]);

  const handleAIGenerate = async (prompt: string) => {
    const res = await fetch('/api/ai/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });
    const data = await res.json();
    if (data.success) {
      setScene(data.data.scene);
      setTitle(data.data.metadata.suggestedTitle);
    }
  };

  const handleAIEdit = async (command: string) => {
    const res = await fetch('/api/ai/edit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scene, command }),
    });
    const data = await res.json();
    if (data.success) {
      setScene(data.data.scene);
    }
  };

  const handlePublish = async () => {
    if (!params.id) return;
    const slug = generateSlug();
    const url = `${window.location.origin}/site/${slug}`;
    
    await fetch(`/api/projects/${params.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ publishedSlug: slug, publishedUrl: url, sceneConfig: scene }),
    });

    setShowPublish(true);
  };

  const selectedSection = scene.sections.find(s => s.id === selectedId);

  const handleUpdateSection = (updated: SectionConfig) => {
    setScene(prev => ({
      ...prev,
      sections: prev.sections.map(s => s.id === updated.id ? updated : s),
    }));
  };

  const handleDeleteSection = (id: string) => {
    setScene(prev => ({
      ...prev,
      sections: prev.sections.filter(s => s.id !== id),
    }));
    if (selectedId === id) setSelectedId(undefined);
  };

  if (loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-screen bg-black flex flex-col">
      <Toolbar
        title={title}
        onSave={handleSave}
        onTogglePreview={() => setIsPreview(!isPreview)}
        onOpenAI={() => { setAiMode('edit'); setShowAI(true); }}
        onPublish={handlePublish}
        isPreview={isPreview}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Component Tree */}
        <div className="w-64 bg-[#0a0a0a] border-r border-white/10 flex flex-col">
          <div className="p-3 border-b border-white/10">
            <Button
              variant="secondary"
              size="sm"
              className="w-full justify-center"
              onClick={() => { setAiMode('generate'); setShowAI(true); }}
              showArrow
            >
              <span className="text-xs">+ AI Generate</span>
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <ComponentTree
              sections={scene.sections}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onReorder={() => {}}
              onDelete={handleDeleteSection}
            />
          </div>
        </div>

        {/* Center - 3D Canvas */}
        <div className="flex-1 relative">
          {isPreview ? (
            <div className="absolute inset-0 bg-black flex items-center justify-center">
              <div className="w-full h-full max-w-5xl mx-auto">
                {/* Preview is full screen */}
              </div>
            </div>
          ) : null}
          <EditorCanvas
            scene={scene}
            selectedNodeId={selectedId}
            onSelectNode={setSelectedId}
          />
        </div>

        {/* Right Panel - Properties */}
        <div className="w-72 bg-[#0a0a0a] border-l border-white/10 overflow-y-auto">
          <PropertiesPanel
            section={selectedSection || null}
            onUpdate={handleUpdateSection}
          />
        </div>
      </div>

      {/* AI Dialog */}
      <AIPromptDialog
        open={showAI}
        onClose={() => setShowAI(false)}
        onGenerate={handleAIGenerate}
        onEdit={handleAIEdit}
        mode={aiMode}
      />

      {/* Publish Dialog */}
      {showPublish && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 max-w-md w-full mx-4">
            <h3 className="text-white text-lg font-heading mb-2">Site Published!</h3>
            <p className="text-[#9a9a9a] text-sm mb-4">Your 3D website is now live at:</p>
            <div className="bg-white/5 rounded-lg p-3 mb-4">
              <a
                href={`/site/${scene.sections.length > 0 ? 'preview' : 'placeholder'}`}
                target="_blank"
                className="text-accent text-sm hover:underline break-all"
              >
                {typeof window !== 'undefined' && `${window.location.origin}/site/${generateSlug()}`}
              </a>
            </div>
            <Button variant="primary" className="w-full justify-center" onClick={() => setShowPublish(false)}>
              Done
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
