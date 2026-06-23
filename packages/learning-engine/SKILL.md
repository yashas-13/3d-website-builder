---
name: auto-research
description: >
  Continuous self-improvement engine inspired by Karpathy's training methodology.
  Use when the user wants autonomous research, skill generation, learning from mistakes,
  practice-perfect execution, or any self-improvement/self-learning capability.
  Triggers on: "auto research", "self improve", "learn from mistakes", "continuous learning",
  "skill generation", "practice execution", "train yourself", "get better at".
---

# Auto-Research Engine — Continuous Self-Improvement

Integrates Karpathy-style training loops into Codex for continuous learning,
skill generation, and perfect execution practice.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Auto-Research Engine                          │
├─────────────────────────────────────────────────────────────────┤
│  Training Loop (train_gpt2.c inspired)                          │
│  ┌──────────┐  ┌──────────────┐  ┌────────────┐  ┌──────────┐  │
│  │ Record   │  │ Analyze      │  │ Calculate  │  │ Predict  │  │
│  │ Step     │→│ Mistakes     │→│ Loss       │→│ Success  │  │
│  └──────────┘  └──────────────┘  └────────────┘  └──────────┘  │
├─────────────────────────────────────────────────────────────────┤
│  Skill Generator                                                │
│  ┌──────────────┐  ┌────────────────┐  ┌──────────────────┐    │
│  │ From Mistakes│  │ From Successes │  │ From Requests    │    │
│  └──────────────┘  └────────────────┘  └──────────────────┘    │
├─────────────────────────────────────────────────────────────────┤
│  Practice Loop (Training Epochs)                                │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │ Epoch 1  │→│ Epoch 2  │→│ Epoch N  │→│ Converge │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
├─────────────────────────────────────────────────────────────────┤
│  Experience Database (Vector-like)                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐      │
│  │ Store        │  │ Query        │  │ Lessons Learned  │      │
│  └──────────────┘  └──────────────┘  └──────────────────┘      │
└─────────────────────────────────────────────────────────────────┘
```

## Quick Start

```typescript
import { autoResearch } from './packages/learning-engine';

// Start the continuous research cycle
autoResearch.startAutoResearch();

// Check learning status
const status = autoResearch.getStatus();
console.log(`Accuracy: ${status.currentAccuracy}`);
console.log(`Skills generated: ${status.skillsGenerated}`);

// Run one research cycle manually
const report = await autoResearch.runResearchCycle();
console.log(`Mistakes analyzed: ${report.mistakesFound}`);
console.log(`Skills created: ${report.skillsGenerated}`);
```

## Training Loop (Inspired by train_gpt2.c)

Every execution is treated as a **training step**:

| Concept | Karpathy's LLM.c | Auto-Research Engine |
|---|---|---|
| Forward pass | Compute logits | Execute task |
| Backward pass | Compute gradients | Analyze mistakes |
| Loss | Cross-entropy | Failure rate |
| Checkpoint | Save weights | Save learning state |
| Epoch | Full data pass | Practice iteration |
| Convergence | Loss < threshold | Accuracy > 95% |

## Skill Generation

The engine automatically generates new Codex skills from:

1. **Mistakes**: When patterns of failure are detected, a fix-skill is auto-generated
2. **Successes**: When techniques prove highly effective, pattern-skills are created
3. **User Requests**: Direct requests generate custom skills on-demand

Generated skills are stored in `~/.codex/skills/` for automatic discovery.

## Practice-Perfect Execution

The practice loop implements iterative refinement:

```
Session: Build 3D Hero Section
  Epoch 1: Basic hero with text     → Score: 0.45 (errors: missing animations)
  Epoch 2: Added fade-in animation  → Score: 0.62 (errors: slow load)
  Epoch 3: Optimized with Lenis     → Score: 0.78 (errors: no 3D element)
  Epoch 4: Added wireframe globe    → Score: 0.91 (errors: none)
  Epoch 5: Refined timing           → Score: 0.97 ✓ CONVERGED
  → Pattern stored for reuse
```

## Integration with the 3D Builder

The auto-research engine is pre-integrated into the 3D website builder:

- **API Route**: `POST /api/learning/record-step` — Logs each builder action as a training step
- **API Route**: `GET /api/learning/status` — Returns current learning metrics
- **API Route**: `POST /api/learning/research-cycle` — Triggers a research cycle
- **API Route**: `GET /api/learning/predict?prompt=...` — Predicts success probability

## Auto-Research Cycle (Runs Hourly)

1. Analyze last 100 executions for mistake patterns
2. Generate fix-skills for recurring errors
3. Evaluate successful patterns for reuse
4. Make predictions about future tasks
5. Practice and refine new skills
6. Store research report as experience

## Usage Examples

```bash
# Check learning status
curl http://localhost:3000/api/learning/status

# Log an execution
curl -X POST http://localhost:3000/api/learning/record-step \
  -H 'Content-Type: application/json' \
  -d '{"prompt": "build hero section", "success": true, "latency": 2500}'

# Trigger research cycle
curl -X POST http://localhost:3000/api/learning/research-cycle

# Predict success
curl http://localhost:3000/api/learning/predict?prompt=build%203D%20globe
```

## Files

- `packages/learning-engine/training-loop.ts` — Core training loop (train_gpt2.c inspired)
- `packages/learning-engine/skill-generator.ts` — Generates new Codex skills
- `packages/learning-engine/practice-loop.ts` — Practice-perfect execution
- `packages/learning-engine/experience/experience-db.ts` — Vector-like storage
- `packages/learning-engine/index.ts` — Main AutoResearchEngine
