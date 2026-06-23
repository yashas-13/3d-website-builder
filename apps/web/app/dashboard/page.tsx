"use client";

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Nav } from '@/components/shared/Nav';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Plus, ExternalLink, Edit3, Trash2, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface Project {
  id: string;
  title: string;
  publishedUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [title, setTitle] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login');
    if (status === 'authenticated') fetchProjects();
  }, [status]);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      if (data.success) setProjects(data.data);
    } catch (e) {
      console.error('Failed to fetch projects');
    }
    setLoading(false);
  };

  const createProject = async () => {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: title || 'Untitled Project' }),
    });
    const data = await res.json();
    if (data.success) {
      router.push(`/builder/${data.data.id}`);
    }
  };

  const deleteProject = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    fetchProjects();
  };

  if (status === 'loading' || loading) {
    return (
      <main className="min-h-screen bg-black">
        <Nav />
        <div className="flex items-center justify-center h-screen">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black">
      <Nav />
      <div className="pt-24 px-3 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-white text-3xl font-heading">Dashboard</h1>
            <p className="text-[#9a9a9a] text-sm mt-1">
              Welcome back{session?.user?.name ? `, ${session.user.name}` : ''}
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setShowAI(true)} showArrow>
              <Sparkles className="w-4 h-4" />
              AI Generate
            </Button>
            <Button variant="primary" onClick={() => setShowCreate(true)} showArrow>
              <Plus className="w-4 h-4" />
              New Project
            </Button>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Edit3 className="w-8 h-8 text-[#696969]" />
            </div>
            <h3 className="text-white text-xl font-heading mb-2">No projects yet</h3>
            <p className="text-[#696969] mb-6">Create your first 3D website to get started</p>
            <div className="flex gap-3 justify-center">
              <Button variant="primary" onClick={() => setShowCreate(true)} showArrow>
                Create Blank
              </Button>
              <Button variant="secondary" onClick={() => setShowAI(true)} showArrow>
                <Sparkles className="w-4 h-4" />
                Use AI
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-[#111] border border-white/10 rounded-xl p-5 group hover:border-accent/50 transition-colors"
              >
                <div className="aspect-video bg-gradient-to-br from-accent/20 to-transparent rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-[#696969] font-mono text-sm">3D</span>
                </div>
                <h3 className="text-white font-heading mb-2 truncate">{project.title}</h3>
                <p className="text-[#696969] text-xs mb-4">
                  Updated {new Date(project.updatedAt).toLocaleDateString()}
                </p>
                <div className="flex gap-2">
                  <Link href={`/builder/${project.id}`}>
                    <Button size="sm" variant="primary" showArrow>
                      Edit
                    </Button>
                  </Link>
                  {project.publishedUrl && (
                    <a href={project.publishedUrl} target="_blank">
                      <Button size="sm" variant="ghost" showArrow>
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </a>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => deleteProject(project.id)}>
                    <Trash2 className="w-3 h-3 text-red-400" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Project Dialog */}
      <Dialog open={showCreate} onClose={() => setShowCreate(false)} title="New Project">
        <Input
          label="Project Title"
          placeholder="My Awesome 3D Site"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <div className="mt-4 flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
          <Button variant="primary" onClick={createProject} showArrow>Create</Button>
        </div>
      </Dialog>

      {/* AI Generate Dialog */}
      <Dialog open={showAI} onClose={() => setShowAI(false)} title="AI Generate Website">
        <p className="text-[#9a9a9a] text-sm mb-4">
          Describe the website you want to build. Be specific about style, content, and features.
        </p>
        <div className="space-y-4">
          <Input
            label="Project Title"
            placeholder="My 3D Site"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <div className="space-y-1">
            <label className="block text-sm font-heading text-white/70">Describe your website</label>
            <textarea
              className="w-full h-32 px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
              placeholder="A modern landing page for a tech startup with a rotating 3D globe, floating feature cards, and a contact form..."
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
            />
          </div>
        </div>
        <div className="mt-4 flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setShowAI(false)}>Cancel</Button>
          <Button variant="secondary" showArrow disabled={!aiPrompt}>
            <Sparkles className="w-4 h-4" />
            Generate
          </Button>
        </div>
      </Dialog>
    </main>
  );
}
