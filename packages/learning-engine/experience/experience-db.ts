// ===============================================
// Experience Database
// Stores and retrieves past experiences for learning.
// Inspired by how LLMs store training data.
// ===============================================

interface Experience {
  id: string;
  type: 'success' | 'failure' | 'innovation';
  timestamp: number;
  prompt: string;
  result: string;
  quality: number;
  tags: string[];
  lessons: string[];
}

export class ExperienceDB {
  private experiences: Experience[] = [];
  private readonly maxEntries = 100000;

  // Store a new experience
  record(exp: Omit<Experience, 'id' | 'timestamp'>): Experience {
    const entry: Experience = {
      ...exp,
      id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: Date.now(),
    };
    this.experiences.push(entry);
    
    if (this.experiences.length > this.maxEntries) {
      this.experiences = this.experiences.slice(-this.maxEntries);
    }
    
    return entry;
  }

  // Query similar experiences
  query(prompt: string, limit: number = 10): Experience[] {
    const keywords = prompt.toLowerCase().split(' ');
    
    const scored = this.experiences.map(exp => ({
      exp,
      score: this.relevanceScore(exp, keywords),
    }));

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(s => s.exp);
  }

  // Get aggregate statistics
  getStats() {
    const total = this.experiences.length;
    const successes = this.experiences.filter(e => e.type === 'success').length;
    const failures = this.experiences.filter(e => e.type === 'failure').length;
    const innovations = this.experiences.filter(e => e.type === 'innovation').length;

    const tagFrequency: Record<string, number> = {};
    this.experiences.forEach(e => {
      e.tags.forEach(t => {
        tagFrequency[t] = (tagFrequency[t] || 0) + 1;
      });
    });

    return {
      total,
      successes,
      failures,
      innovations,
      successRate: total > 0 ? successes / total : 0,
      topTags: Object.entries(tagFrequency)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([tag, count]) => ({ tag, count })),
    };
  }

  // Get lessons learned
  getLessonsLearned(): string[] {
    const lessons = new Set<string>();
    this.experiences
      .filter(e => e.type === 'failure')
      .forEach(e => e.lessons.forEach(l => lessons.add(l)));
    return Array.from(lessons);
  }

  private relevanceScore(exp: Experience, keywords: string[]): number {
    const expWords = exp.prompt.toLowerCase().split(' ');
    const overlap = keywords.filter(k => expWords.includes(k));
    let score = overlap.length / Math.max(keywords.length, 1);
    
    // Bonus for recent experiences
    const ageHours = (Date.now() - exp.timestamp) / (1000 * 60 * 60);
    score *= Math.max(0.1, 1 - ageHours / (24 * 30)); // Decay over 30 days
    
    // Bonus for successful experiences
    if (exp.type === 'success') score *= 1.2;
    if (exp.quality > 0.8) score *= 1.1;
    
    return score;
  }
}

export const globalExperienceDB = new ExperienceDB();
