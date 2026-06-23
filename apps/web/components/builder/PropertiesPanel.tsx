"use client";

import React from 'react';
import type { SectionConfig } from '@/components/3d/types';
import { Button } from '@/components/ui/button';

interface PropertiesPanelProps {
  section?: SectionConfig | null;
  onUpdate?: (section: SectionConfig) => void;
}

export function PropertiesPanel({ section, onUpdate }: PropertiesPanelProps) {
  if (!section) {
    return (
      <div className="p-4">
        <p className="text-[#696969] text-sm">Select a section to edit its properties</p>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <h3 className="text-white font-heading text-sm">Properties</h3>
      
      <div className="space-y-3">
        <div className="space-y-1">
          <label className="text-white/50 text-xs">Type</label>
          <p className="text-white text-sm capitalize">{section.type}</p>
        </div>

        <div className="space-y-1">
          <label className="text-white/50 text-xs">Label</label>
          <input
            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-accent"
            value={section.label || ''}
            onChange={(e) => onUpdate?.({ ...section, label: e.target.value })}
          />
        </div>

        <div className="space-y-1">
          <label className="text-white/50 text-xs">Heading</label>
          <input
            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-accent"
            value={section.heading || ''}
            onChange={(e) => onUpdate?.({ ...section, heading: e.target.value })}
          />
        </div>

        <div className="space-y-1">
          <label className="text-white/50 text-xs">Subtitle</label>
          <textarea
            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-accent resize-none"
            rows={3}
            value={section.subtitle || ''}
            onChange={(e) => onUpdate?.({ ...section, subtitle: e.target.value })}
          />
        </div>

        <div className="space-y-1">
          <label className="text-white/50 text-xs">Background</label>
          <select
            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-accent"
            value={section.backgroundType || 'solid'}
            onChange={(e) => onUpdate?.({ ...section, backgroundType: e.target.value as any })}
          >
            <option value="solid">Solid</option>
            <option value="gradient">Gradient</option>
            <option value="particles">Particles</option>
            <option value="3dScene">3D Scene</option>
          </select>
        </div>
      </div>
    </div>
  );
}
