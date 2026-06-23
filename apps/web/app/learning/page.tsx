"use client";

import React, { useState, useEffect } from 'react';
import { Nav } from '@/components/shared/Nav';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Brain, Activity, Target, BookOpen, TrendingUp, RefreshCw, AlertTriangle } from 'lucide-react';

interface LearningStatus {
  experienceStats: {
    total: number;
    successes: number;
    failures: number;
    successRate: number;
    topTags: { tag: string; count: number }[];
  };
  currentLoss: number;
  currentAccuracy: number;
  skillsGenerated: number;
  lessonsLearned: string[];
  activePracticeSessions: number;
  recentMistakes: { prompt: string; error: string; analysis: string }[];
  isResearching: boolean;
}

export default function LearningPage() {
  const [status, setStatus] = useState<LearningStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [researching, setResearching] = useState(false);

  const fetchStatus = async () => {
    try {
      const res = await fetch('/api/learning/research-cycle');
      const data = await res.json();
      if (data.success) setStatus(data.data);
    } catch (e) {
      console.error('Failed to fetch learning status');
    }
    setLoading(false);
  };

  const triggerResearch = async () => {
    setResearching(true);
    try {
      const res = await fetch('/api/learning/research-cycle', { method: 'POST' });
      const data = await res.json();
      if (data.success) setStatus(data.data.status);
    } catch (e) {
      console.error('Research cycle failed');
    }
    setResearching(false);
  };

  useEffect(() => { fetchStatus(); }, []);

  return (
    <main className="min-h-screen bg-black">
      <Nav />
      <div className="pt-24 px-3 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-white text-3xl font-heading">Auto-Research Engine</h1>
            <p className="text-[#9a9a9a] text-sm mt-1">Continuous self-improvement through learning</p>
          </div>
          <Button 
            variant="secondary" 
            onClick={triggerResearch} 
            disabled={researching}
            showArrow
          >
            <RefreshCw className={'w-4 h-4 ' + (researching ? 'animate-spin' : '')} />
            Run Research Cycle
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          </div>
        ) : status ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <motion.div className="bg-[#111] border border-white/10 rounded-xl p-5"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Activity className="w-5 h-5 text-accent mb-3" />
                <div className="text-2xl text-white font-heading">{status.experienceStats.total}</div>
                <div className="text-[#696969] text-sm">Total Experiences</div>
              </motion.div>
              <motion.div className="bg-[#111] border border-white/10 rounded-xl p-5"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <Target className="w-5 h-5 text-green-400 mb-3" />
                <div className="text-2xl text-white font-heading">{(status.currentAccuracy * 100).toFixed(1)}%</div>
                <div className="text-[#696969] text-sm">Accuracy</div>
              </motion.div>
              <motion.div className="bg-[#111] border border-white/10 rounded-xl p-5"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Brain className="w-5 h-5 text-blue-400 mb-3" />
                <div className="text-2xl text-white font-heading">{status.skillsGenerated}</div>
                <div className="text-[#696969] text-sm">Skills Generated</div>
              </motion.div>
              <motion.div className="bg-[#111] border border-white/10 rounded-xl p-5"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <BookOpen className="w-5 h-5 text-purple-400 mb-3" />
                <div className="text-2xl text-white font-heading">{status.lessonsLearned.length}</div>
                <div className="text-[#696969] text-sm">Lessons Learned</div>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div className="bg-[#111] border border-white/10 rounded-xl p-5"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                <h3 className="text-white font-heading mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-accent" />
                  Learning Curve
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#9a9a9a]">Accuracy</span>
                      <span className="text-white">{(status.currentAccuracy * 100).toFixed(1)}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div className="h-full bg-green-400 rounded-full"
                        initial={{ width: 0 }} animate={{ width: status.currentAccuracy * 100 + '%' }}
                        transition={{ duration: 1, ease: 'easeOut' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#9a9a9a]">Loss (Failure Rate)</span>
                      <span className="text-white">{(status.currentLoss * 100).toFixed(1)}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div className="h-full bg-accent rounded-full"
                        initial={{ width: 0 }} animate={{ width: status.currentLoss * 100 + '%' }}
                        transition={{ duration: 1, ease: 'easeOut' }} />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div className="bg-[#111] border border-white/10 rounded-xl p-5"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                <h3 className="text-white font-heading mb-4 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-purple-400" />
                  Lessons Learned
                </h3>
                {status.lessonsLearned.length === 0 ? (
                  <p className="text-[#696969] text-sm">No lessons yet. Complete more tasks to build experience.</p>
                ) : (
                  <ul className="space-y-2">
                    {status.lessonsLearned.map((lesson, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-green-400 mt-0.5">{'●'}</span>
                        <span className="text-[#e0e0e0]">{lesson}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </div>

            {status.recentMistakes.length > 0 && (
              <motion.div className="bg-[#111] border border-white/10 rounded-xl p-5"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                <h3 className="text-white font-heading mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-400" />
                  Recent Mistakes (Learning Opportunities)
                </h3>
                <div className="space-y-3">
                  {status.recentMistakes.map((mistake, i) => (
                    <div key={i} className="bg-white/5 rounded-lg p-3">
                      <div className="flex items-start justify-between mb-1">
                        <span className="text-white text-sm font-medium">{mistake.prompt}</span>
                        <span className="text-red-400 text-xs">{mistake.error}</span>
                      </div>
                      <p className="text-[#696969] text-xs">{mistake.analysis}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {status.experienceStats.topTags.length > 0 && (
              <motion.div className="bg-[#111] border border-white/10 rounded-xl p-5"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
                <h3 className="text-white font-heading mb-4">Top Learning Patterns</h3>
                <div className="flex flex-wrap gap-2">
                  {status.experienceStats.topTags.map((tag, i) => (
                    <span key={i} className="px-3 py-1.5 bg-accent/10 border border-accent/30 rounded-full text-accent text-sm">
                      {tag.tag} ({tag.count})
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        ) : (
          <div className="text-center py-24">
            <Brain className="w-12 h-12 text-[#696969] mx-auto mb-4" />
            <h3 className="text-white text-xl font-heading mb-2">Learning Engine Ready</h3>
            <p className="text-[#696969] mb-6">Start using the 3D builder to collect experiences</p>
            <Button variant="primary" onClick={triggerResearch} showArrow disabled={researching}>
              Initialize Research
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
