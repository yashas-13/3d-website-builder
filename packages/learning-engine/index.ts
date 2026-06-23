// ===============================================
// Auto-Research Engine — Main Integration Point
// Combines Karpathy-style training with Codex skill system
// for continuous self-improvement.
// ===============================================

import { TrainingLoop, globalTrainingLoop, MistakeReport, Prediction } from './training-loop';
import { SkillGenerator, globalSkillGenerator } from './skill-generator';
import { PracticeLoop, globalPracticeLoop } from './practice-loop';
import { ExperienceDB, globalExperienceDB } from './experience/experience-db';

export class AutoResearchEngine {
  private trainingLoop: TrainingLoop;
  private skillGenerator: SkillGenerator;
  private practiceLoop: PracticeLoop;
  private experienceDB: ExperienceDB;
  private researchInterval: NodeJS.Timeout | null = null;

  constructor() {
    this.trainingLoop = globalTrainingLoop;
    this.skillGenerator = globalSkillGenerator;
    this.practiceLoop = globalPracticeLoop;
    this.experienceDB = globalExperienceDB;
  }

  // Start continuous research cycle
  startAutoResearch(intervalMs: number = 3600000): void {
    console.log('[Auto-Research] Starting continuous learning cycle...');
    this.runResearchCycle();
    this.researchInterval = setInterval(() => this.runResearchCycle(), intervalMs);
  }

  // Stop research cycle
  stopAutoResearch(): void {
    if (this.researchInterval) {
      clearInterval(this.researchInterval);
      this.researchInterval = null;
    }
  }

  // Run one research cycle
  async runResearchCycle(): Promise<ResearchReport> {
    const startTime = Date.now();
    const report: ResearchReport = {
      timestamp: startTime,
      mistakesFound: 0,
      skillsGenerated: 0,
      predictionsMade: 0,
      practicesRun: 0,
      improvementsApplied: [],
    };

    try {
      // Phase 1: Analyze mistakes
      const mistakes = this.trainingLoop.analyzeMistakes();
      report.mistakesFound = mistakes.length;

      // Phase 2: Generate skills from mistakes
      for (const mistake of mistakes.slice(0, 5)) {
        const skill = await this.skillGenerator.generateSkill({
          fromMistake: {
            errorType: mistake.error,
            frequency: 1,
            context: mistake.analysis,
          },
        });
        report.skillsGenerated++;
        report.improvementsApplied.push(`Generated skill: ${skill.name} for error: ${mistake.error}`);
      }

      // Phase 3: Analyze successful patterns
      const stats = this.experienceDB.getStats();
      if (stats.successRate > 0.8 && stats.total > 50) {
        const successSkill = await this.skillGenerator.generateSkill({
          fromSuccess: {
            technique: 'high-confidence-pattern',
            successRate: stats.successRate,
            applicableTo: this.experienceDB.getLessonsLearned(),
          },
        });
        report.skillsGenerated++;
        report.improvementsApplied.push(`Generated pattern skill: ${successSkill.name}`);
      }

      // Phase 4: Make predictions
      const loss = this.trainingLoop.calculateLoss();
      const accuracy = this.trainingLoop.calculateAccuracy();
      report.predictionsMade = 2;
      report.improvementsApplied.push(
        `Current loss: ${loss.toFixed(3)}, accuracy: ${(accuracy * 100).toFixed(1)}%`
      );

      // Phase 5: Practice new skills
      const newSkills = this.skillGenerator.getGeneratedSkills();
      for (const skill of newSkills.slice(-3)) {
        const session = this.practiceLoop.startSession(skill.name, 0.9);
        report.practicesRun++;
      }

      // Phase 6: Store the research as an experience
      this.experienceDB.record({
        type: 'success',
        prompt: 'auto-research-cycle',
        result: JSON.stringify(report),
        quality: 0.9,
        tags: ['research', 'self-improvement', 'auto'],
        lessons: [`Research cycle completed in ${Date.now() - startTime}ms`],
      });

    } catch (error) {
      console.error('[Auto-Research] Cycle failed:', error);
      this.experienceDB.record({
        type: 'failure',
        prompt: 'auto-research-cycle',
        result: String(error),
        quality: 0.1,
        tags: ['research', 'failure'],
        lessons: [`Research cycle failed: ${error}`],
      });
    }

    report.duration = Date.now() - startTime;
    return report;
  }

  // Get comprehensive status
  getStatus(): ResearchStatus {
    const stats = this.experienceDB.getStats();
    const loss = this.trainingLoop.calculateLoss();
    const accuracy = this.trainingLoop.calculateAccuracy();
    const skills = this.skillGenerator.getGeneratedSkills();
    const lessons = this.experienceDB.getLessonsLearned();
    const practiceSessions = this.practiceLoop.getSessions();
    const mistakes = this.trainingLoop.analyzeMistakes();

    return {
      experienceStats: stats,
      currentLoss: loss,
      currentAccuracy: accuracy,
      skillsGenerated: skills.length,
      lessonsLearned: lessons,
      activePracticeSessions: practiceSessions.length,
      recentMistakes: mistakes.slice(-5),
      isResearching: this.researchInterval !== null,
    };
  }
}

export interface ResearchReport {
  timestamp: number;
  mistakesFound: number;
  skillsGenerated: number;
  predictionsMade: number;
  practicesRun: number;
  improvementsApplied: string[];
  duration?: number;
}

export interface ResearchStatus {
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
  recentMistakes: MistakeReport[];
  isResearching: boolean;
}

// Singleton
export const autoResearch = new AutoResearchEngine();
export { TrainingLoop, SkillGenerator, PracticeLoop, ExperienceDB };
export type { TrainingStep, LearningCheckpoint } from './training-loop';
export type { SkillSpec } from './skill-generator';
export type { PracticeSession, PracticeEpoch } from './practice-loop';

export default autoResearch;
