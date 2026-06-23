// ===============================================
// Karpathy-Inspired Training Loop for Codex Skills
// Each execution is a "training step" that improves
// future performance through gradient-like feedback.
// ===============================================

export interface TrainingStep {
  id: string;
  timestamp: number;
  input: {
    prompt: string;
    context: Record<string, unknown>;
  };
  output: {
    result: unknown;
    success: boolean;
    error?: string;
  };
  metrics: {
    latency: number;
    tokensUsed: number;
    confidence: number;
  };
  feedback?: {
    userRating?: number;
    selfCritique?: string;
    improvements?: string[];
  };
}

export interface LearningCheckpoint {
  step: number;
  loss: number;
  accuracy: number;
  timestamp: number;
  skillsGenerated: number;
  mistakesLearned: number;
}

export class TrainingLoop {
  private steps: TrainingStep[] = [];
  private checkpoints: LearningCheckpoint[] = [];
  private readonly maxHistory = 10000;
  private stepCounter = 0;

  // Record a training step (like a forward pass)
  recordStep(step: TrainingStep): void {
    this.steps.push(step);
    this.stepCounter++;
    
    // Trim history to prevent memory issues
    if (this.steps.length > this.maxHistory) {
      this.steps = this.steps.slice(-this.maxHistory);
    }

    // Auto-checkpoint every 100 steps
    if (this.stepCounter % 100 === 0) {
      this.createCheckpoint();
    }
  }

  // Analyze mistakes and generate corrections (like backward pass)
  analyzeMistakes(): MistakeReport[] {
    const mistakes = this.steps.filter(s => !s.output.success);
    return mistakes.map(m => ({
      id: m.id,
      prompt: m.input.prompt,
      error: m.output.error || 'Unknown error',
      context: m.input.context,
      timestamp: m.timestamp,
      analysis: this.analyzeError(m.output.error),
      suggestedFix: this.generateFix(m),
    }));
  }

  // Calculate current "loss" based on failure rate
  calculateLoss(): number {
    if (this.steps.length === 0) return 0;
    const recent = this.steps.slice(-100);
    const failures = recent.filter(s => !s.output.success).length;
    return failures / recent.length; // 0 = perfect, 1 = all failing
  }

  // Calculate accuracy
  calculateAccuracy(): number {
    if (this.steps.length === 0) return 0;
    const recent = this.steps.slice(-100);
    const successes = recent.filter(s => s.output.success).length;
    return successes / recent.length;
  }

  // Generate a checkpoint (like saving model weights)
  private createCheckpoint(): LearningCheckpoint {
    const cp: LearningCheckpoint = {
      step: this.stepCounter,
      loss: this.calculateLoss(),
      accuracy: this.calculateAccuracy(),
      timestamp: Date.now(),
      skillsGenerated: 0,
      mistakesLearned: this.steps.filter(s => !s.output.success).length,
    };
    this.checkpoints.push(cp);
    return cp;
  }

  // Get learning curve data
  getLearningCurve(): LearningCheckpoint[] {
    return this.checkpoints;
  }

  // Predict success probability for a new prompt (inference)
  predictSuccess(prompt: string): Prediction {
    const similar = this.findSimilarPrompts(prompt);
    if (similar.length === 0) {
      return { probability: 0.5, confidence: 0.1, similarCases: 0 };
    }
    const successRate = similar.filter(s => s.output.success).length / similar.length;
    return {
      probability: successRate,
      confidence: similar.length / 100, // More examples = higher confidence
      similarCases: similar.length,
    };
  }

  private findSimilarPrompts(prompt: string): TrainingStep[] {
    const keywords = prompt.toLowerCase().split(' ');
    return this.steps.filter(s => {
      const promptWords = s.input.prompt.toLowerCase().split(' ');
      const overlap = keywords.filter(k => promptWords.includes(k));
      return overlap.length > 2; // At least 3 words in common
    });
  }

  private analyzeError(error?: string): string {
    if (!error) return 'No error provided';
    if (error.includes('timeout') || error.includes('TIMEOUT')) return 'Operation timed out - consider optimization';
    if (error.includes('rate') || error.includes('limit')) return 'Rate limit hit - implement backoff';
    if (error.includes('auth') || error.includes('401') || error.includes('403')) return 'Authentication error - check credentials';
    if (error.includes('not found') || error.includes('404')) return 'Resource not found - update references';
    return 'Unknown error pattern - log for analysis';
  }

  private generateFix(step: TrainingStep): string {
    const error = step.output.error || '';
    if (error.includes('timeout')) return 'Add retry logic with exponential backoff';
    if (error.includes('rate')) return 'Implement request queuing';
    if (error.includes('auth')) return 'Refresh authentication token';
    if (error.includes('not found')) return 'Update API endpoint paths';
    return 'Review and add error handling';
  }
}

export interface MistakeReport {
  id: string;
  prompt: string;
  error: string;
  context: Record<string, unknown>;
  timestamp: number;
  analysis: string;
  suggestedFix: string;
}

export interface Prediction {
  probability: number;
  confidence: number;
  similarCases: number;
}

// Singleton instance
export const globalTrainingLoop = new TrainingLoop();
