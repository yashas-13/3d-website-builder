// ===============================================
// Continuous Skill Generation Engine
// Analyzes successful patterns and generates
// new Codex skills automatically.
// ===============================================

export interface SkillSpec {
  name: string;
  description: string;
  triggerPhrases: string[];
  instructions: string;
  template: string;
  category: 'builder' | 'analysis' | 'optimization' | 'learning';
  version: string;
}

interface SkillGenerationRequest {
  fromMistake?: MistakePattern;
  fromSuccess?: SuccessPattern;
  fromTrend?: TrendAnalysis;
  userRequest?: string;
}

interface MistakePattern {
  errorType: string;
  frequency: number;
  context: string;
}

interface SuccessPattern {
  technique: string;
  successRate: number;
  applicableTo: string[];
}

interface TrendAnalysis {
  risingErrors: string[];
  decliningPerformance: string[];
  newPatterns: string[];
}

export class SkillGenerator {
  private generatedSkills: SkillSpec[] = [];
  private readonly skillDir = '/root/.codex/skills';

  // Generate a new skill from experience
  async generateSkill(request: SkillGenerationRequest): Promise<SkillSpec> {
    if (request.fromMistake) {
      return this.generateFromMistake(request.fromMistake);
    }
    if (request.fromSuccess) {
      return this.generateFromSuccess(request.fromSuccess);
    }
    if (request.userRequest) {
      return this.generateFromRequest(request.userRequest);
    }
    throw new Error('No generation source provided');
  }

  private generateFromMistake(mistake: MistakePattern): SkillSpec {
    const name = `auto-fix-${mistake.errorType.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
    return {
      name,
      description: `Self-generated fix for recurring error: ${mistake.errorType}`,
      triggerPhrases: [mistake.errorType, ...mistake.context.split(' ')],
      instructions: `When encountering "${mistake.errorType}", apply the following fix pattern:\n1. Detect the error signature\n2. Log the occurrence for learning\n3. Apply the known fix\n4. Verify the fix worked\n5. Report success/failure back to learning engine`,
      template: this.generateTemplate(mistake),
      category: 'optimization',
      version: '1.0.0',
    };
  }

  private generateFromSuccess(success: SuccessPattern): SkillSpec {
    return {
      name: `pattern-${success.technique.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
      description: `Reusable pattern for ${success.technique} (${(success.successRate * 100).toFixed(0)}% success rate)`,
      triggerPhrases: success.applicableTo,
      instructions: `Apply the ${success.technique} pattern:\n1. Validate prerequisites\n2. Execute pattern steps\n3. Verify outcome\n4. Log result for learning`,
      template: this.generateSuccessTemplate(success),
      category: 'builder',
      version: '1.0.0',
    };
  }

  private generateFromRequest(request: string): SkillSpec {
    return {
      name: `custom-${Date.now()}`,
      description: `AI-generated skill for: ${request.slice(0, 100)}`,
      triggerPhrases: request.toLowerCase().split(' ').slice(0, 10),
      instructions: request,
      template: '# Auto-generated skill\n\n## Purpose\n' + request + '\n\n## Usage\nFollow the generated instructions.',
      category: 'learning',
      version: '1.0.0',
    };
  }

  private generateTemplate(mistake: MistakePattern): string {
    return `
# Auto-generated Fix Skill
## Error Pattern: ${mistake.errorType}
## Frequency: ${mistake.frequency} occurrences

### Detection
\`\`\`typescript
if (error.includes('${mistake.errorType}')) {
  // Apply fix
}
\`\`\`

### Resolution Steps
1. Identify the error context
2. Apply the proven fix
3. Validate the solution
4. Report back to learning engine
`;
  }

  private generateSuccessTemplate(success: SuccessPattern): string {
    return `
# Auto-generated Pattern Skill
## Technique: ${success.technique}
## Success Rate: ${(success.successRate * 100).toFixed(0)}%

### Implementation
\`\`\`typescript
// Apply the ${success.technique} pattern
\`\`\`

### Validation
- Check prerequisites
- Execute steps in order
- Verify expected outcome
`;
  }

  getGeneratedSkills(): SkillSpec[] {
    return this.generatedSkills;
  }
}

export const globalSkillGenerator = new SkillGenerator();
