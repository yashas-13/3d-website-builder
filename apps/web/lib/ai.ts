// ================================================
// AI GENERATION ENGINE — Gemini-Powered Planner
// RAG-based: uses pre-built component registry
// ================================================

import type { SceneConfig, AIGenerationResponse } from '@/components/3d/types';

const GEMINI_KEY = () => process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = () => process.env.GEMINI_MODEL || 'gemini-2.5-flash';

async function callGemini(systemPrompt: string, userPrompt: string): Promise<string> {
  const key = GEMINI_KEY();
  if (!key) throw new Error('GEMINI_API_KEY not set in .env');

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL()}:generateContent?key=${key}`;

  const body = {
    contents: [
      { role: 'user', parts: [{ text: systemPrompt }] },
      { role: 'model', parts: [{ text: 'Understood. I will return valid JSON only.' }] },
      { role: 'user', parts: [{ text: userPrompt }] },
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 4096,
    },
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Gemini ${res.status}: ${err.slice(0, 200)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini returned empty response');
  return text;
}

function extractJSON(text: string): any {
  // Remove markdown code fences
  let cleaned = text.replace(/```(?:json)?\s*/gi, '').replace(/```\s*/g, '').trim();
  // Try direct parse
  try {
    return JSON.parse(cleaned);
  } catch {}
  // Try to find JSON object with regex
  const match = cleaned.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      return JSON.parse(match[0]);
    } catch (e) {
      // Try to fix trailing commas
      const fixed = match[0].replace(/,(\s*[}\]])/g, '$1');
      try { return JSON.parse(fixed); } catch {}
    }
  }
  throw new Error('No valid JSON found in response');
}

export async function generateScene(request: { prompt: string; seed?: number }): Promise<AIGenerationResponse> {
  const { prompt, seed = Math.floor(Math.random() * 999999) } = request;
  console.log('[AI] Planning:', prompt.slice(0, 80));

  const systemPrompt = `You are a world-class Creative Director designing 3D websites.

DESIGN RULES:
1. Hero = full viewport with 3D element + text reveal + CTA
2. Accent color: #ff4d2e
3. Alternate dark (#000) / light (#111) backgrounds
4. Unique layout per section, min 5 max 8 sections
5. Animated arrow buttons for CTAs

Available components: hero-tech, hero-minimal, features-grid, features-timeline, features-alt-rows, case-study-showcase, cta-particles, cta-split, cta-simple-centered, stats-bar, logo-cloud, testimonial-cards, wireframe-globe, floating-torus-knot, glass-button, draggable-marquee, pill-tags, hover-lift-card, text-reveal, gradient-text, particle-background

Return ONLY valid JSON (no markdown):
{"plan":{"sections":[{"type":"component-id","label":"Section","heading":"Main Heading","subtitle":"Supporting text","cta":{"text":"Button","url":"#"}}],"components":["id1","id2"],"rationale":"design explanation"},"metadata":{"suggestedTitle":"Title","colorPalette":["#ff4d2e","#000","#111","#fff"],"fonts":{"heading":"Inter","mono":"JetBrains Mono"},"vibe":"tech"}}`;

  const userPrompt = `Design a 3D website for: ${prompt}\nUse seed ${seed}. Plan which pre-built components to assemble. Return ONLY valid JSON.`;

  const text = await callGemini(systemPrompt, userPrompt);
  const plan = extractJSON(text);

  const scene: SceneConfig = {
    nodes: [],
    sections: (plan.plan?.sections || []).map((s: any, i: number) => ({
      id: `section-${i}`,
      type: s.type || 'hero-tech',
      label: s.label || `Section ${i + 1}`,
      heading: s.heading || '',
      subtitle: s.subtitle || '',
      cta: s.cta || null,
      backgroundType: i % 2 === 0 ? 'particles' : 'solid',
      animations: [{ type: 'fadeInUp', duration: 0.9, stagger: 0.1 }],
      nodes: [],
    })),
    settings: { background: '#000000', environment: 'studio', postProcessing: ['bloom', 'toneMapping'] },
  };

  return {
    scene,
    metadata: {
      suggestedTitle: plan.metadata?.suggestedTitle || 'My 3D Website',
      colorPalette: plan.metadata?.colorPalette || ['#ff4d2e', '#000', '#fff'],
      fonts: plan.metadata?.fonts || { heading: 'Inter', mono: 'JetBrains Mono' },
      seed,
    },
  };
}

export async function editScene(existingScene: any, editCommand: string): Promise<AIGenerationResponse> {
  const systemPrompt = `You edit 3D website plans. Return ONLY valid JSON.`;
  const userPrompt = `Edit this 3D website. Command: "${editCommand}"

Current sections:
${JSON.stringify(existingScene.sections?.map((s: any) => ({ type: s.type, heading: s.heading })) || [])}

Return modified plan as valid JSON.`;

  const text = await callGemini(systemPrompt, userPrompt);
  const result = extractJSON(text);

  const scene: SceneConfig = {
    nodes: [],
    sections: (result.plan?.sections || []).map((s: any, i: number) => ({
      id: existingScene.sections?.[i]?.id || `section-${i}`,
      type: s.type || 'hero-tech',
      label: s.label || `Section ${i + 1}`,
      heading: s.heading || '',
      subtitle: s.subtitle || '',
      cta: s.cta || null,
      backgroundType: i % 2 === 0 ? 'particles' : 'solid',
      animations: [{ type: 'fadeInUp', duration: 0.9 }],
      nodes: [],
    })),
    settings: existingScene.settings || { background: '#000', environment: 'studio', postProcessing: ['bloom'] },
  };

  return {
    scene,
    metadata: {
      suggestedTitle: result.metadata?.suggestedTitle || 'Edited 3D Website',
      colorPalette: result.metadata?.colorPalette || ['#ff4d2e', '#000', '#fff'],
      fonts: result.metadata?.fonts || { heading: 'Inter', mono: 'JetBrains Mono' },
      seed: Math.floor(Math.random() * 999999),
    },
  };
}
