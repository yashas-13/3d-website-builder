"use client";

import React from 'react';
import type { SectionConfig } from '@/components/3d/types';
import { LayoutDashboard, LayoutGrid, FileText, Tags, Images, BarChart3, CreditCard, MousePointerClick, Copyright, Type } from 'lucide-react';

const SECTION_ICONS: Record<string, React.ReactNode> = {
  hero: <LayoutDashboard className="w-4 h-4" />,
  features: <LayoutGrid className="w-4 h-4" />,
  'case-study': <FileText className="w-4 h-4" />,
  marquee: <Type className="w-4 h-4" />,
  'pill-tags': <Tags className="w-4 h-4" />,
  gallery: <Images className="w-4 h-4" />,
  stats: <BarChart3 className="w-4 h-4" />,
  pricing: <CreditCard className="w-4 h-4" />,
  cta: <MousePointerClick className="w-4 h-4" />,
  footer: <Copyright className="w-4 h-4" />,
};

interface ComponentTreeProps {
  sections: SectionConfig[];
  selectedId?: string;
  onSelect: (id: string) => void;
  onReorder: (sections: SectionConfig[]) => void;
  onDelete: (id: string) => void;
}

export function ComponentTree({ sections, selectedId, onSelect, onReorder, onDelete }: ComponentTreeProps) {
  return (
    <div className="p-3 space-y-1">
      <h3 className="text-white/50 text-xs font-heading uppercase tracking-wider mb-3">Sections</h3>
      {sections.map((section, i) => (
        <div
          key={section.id}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors group ${
            selectedId === section.id
              ? 'bg-accent/20 border border-accent/50'
              : 'hover:bg-white/5 border border-transparent'
          }`}
          onClick={() => onSelect(section.id)}
        >
          <span className="text-[#696969] font-mono text-xs w-5">{String(i + 1).padStart(2, '0')}</span>
          <span className="text-white/70">{SECTION_ICONS[section.type] || <LayoutGrid className="w-4 h-4" />}</span>
          <span className="text-white text-sm truncate flex-1">{section.label || section.type}</span>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(section.id); }}
            className="opacity-0 group-hover:opacity-100 text-red-400 text-xs transition-opacity"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
