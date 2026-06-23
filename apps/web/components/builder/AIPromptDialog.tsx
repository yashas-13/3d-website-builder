"use client";

import React, { useState } from 'react';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles } from 'lucide-react';

interface AIPromptDialogProps {
  open: boolean;
  onClose: () => void;
  onGenerate: (prompt: string) => Promise<void>;
  onEdit?: (command: string) => Promise<void>;
  mode: 'generate' | 'edit';
}

export function AIPromptDialog({ open, onClose, onGenerate, onEdit, mode }: AIPromptDialogProps) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      if (mode === 'generate') {
        await onGenerate(prompt);
      } else {
        await onEdit?.(prompt);
      }
      setPrompt('');
      onClose();
    } catch (e) {
      console.error('AI action failed:', e);
    }
    setLoading(false);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={mode === 'generate' ? 'AI Generate Website' : 'AI Edit Command'}
    >
      <p className="text-[#9a9a9a] text-sm mb-4">
        {mode === 'generate'
          ? 'Describe the 3D website you want to create. Be specific about style, content, and features.'
          : 'Tell the AI how to modify the current scene.'}
      </p>
      <div className="space-y-1">
        <textarea
          className="w-full h-32 px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
          placeholder={
            mode === 'generate'
              ? 'A modern landing page for a tech startup with a rotating 3D globe, floating feature cards, animated text reveals, and a particle background...'
              : 'Make it more futuristic with neon colors and faster animations...'
          }
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
      </div>
      <div className="flex gap-3 justify-end mt-4">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button
          variant="secondary"
          onClick={handleSubmit}
          disabled={!prompt.trim() || loading}
          showArrow
        >
          <Sparkles className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Generating...' : mode === 'generate' ? 'Generate' : 'Apply'}
        </Button>
      </div>
    </Dialog>
  );
}
