"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Save, Eye, Sparkles, Globe, Undo2, Redo2, Plus, Monitor,
  Tablet, Smartphone, ChevronLeft,
} from 'lucide-react';
import Link from 'next/link';

interface ToolbarProps {
  title: string;
  onSave: () => void;
  onTogglePreview: () => void;
  onOpenAI: () => void;
  onPublish: () => void;
  isPreview: boolean;
}

export function Toolbar({ title, onSave, onTogglePreview, onOpenAI, onPublish, isPreview }: ToolbarProps) {
  return (
    <div className="flex items-center justify-between px-4 py-2 bg-black border-b border-white/10">
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm">
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </Link>
        <span className="text-white font-heading text-sm truncate max-w-[200px]">{title}</span>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={onSave}>
          <Save className="w-4 h-4" />
          <span className="hidden sm:inline ml-1">Save</span>
        </Button>
        <Button variant="ghost" size="sm" onClick={onTogglePreview}>
          <Eye className="w-4 h-4" />
          <span className="hidden sm:inline ml-1">{isPreview ? 'Edit' : 'Preview'}</span>
        </Button>
        <Button variant="secondary" size="sm" onClick={onOpenAI} showArrow>
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">AI</span>
        </Button>
        <Button variant="primary" size="sm" onClick={onPublish} showArrow>
          <Globe className="w-4 h-4" />
          <span className="hidden sm:inline">Publish</span>
        </Button>
      </div>
    </div>
  );
}
