import fs from 'fs';
import path from 'path';
import { RelationshipEngine } from './relationship-engine.js';
import { UniverseMemoryEngine } from './universe-memory-engine.js';

export interface ContinuityAuditIssue {
  type: 'emotional' | 'narrative' | 'relationship' | 'universe';
  severity: 'WARNING' | 'ERROR';
  description: string;
  suggestion: string;
}

export interface ContinuityAuditReport {
  timestamp: string;
  isValid: boolean;
  score: number;
  issues: ContinuityAuditIssue[];
}

export class UniverseContinuityValidator {
  private relEngine: RelationshipEngine;
  private uniEngine: UniverseMemoryEngine;

  constructor() {
    this.relEngine = new RelationshipEngine();
    this.uniEngine = new UniverseMemoryEngine();
  }

  auditScene(sceneText: string, speaker: string, emotion: string): ContinuityAuditReport {
    const issues: ContinuityAuditIssue[] = [];
    const relMemory = this.relEngine.getMemory();
    const uniMemory = this.uniEngine.getMemory();
    const textLower = sceneText.toLowerCase();

    // 1. Relationship Alignment Check
    if (speaker.toLowerCase() === 'broom') {
      if (textLower.includes('nova') && relMemory.metrics.conflictos > 60 && relMemory.metrics.reconciliaciones < 1) {
        if (textLower.includes('te quiero') || textLower.includes('abrazo') || textLower.includes('confío plenamente')) {
          issues.push({
            type: 'relationship',
            severity: 'WARNING',
            description: 'BROOM expresa afecto intenso a NOVA a pesar de que hay un nivel alto de conflictos pendientes sin reconciliar.',
            suggestion: 'Añadir tensión o desconfianza en el diálogo, o registrar un evento de reconciliación previo.'
          });
        }
      }
    }

    // 2. Season Goal Alignment (Character Evolution)
    const charState = uniMemory.charactersEvolution[speaker.toLowerCase()];
    if (charState) {
      const currentGoal = charState.seasonGoals[charState.currentSeason];
      if (charState.currentSeason === 1 && speaker.toLowerCase() === 'nova') {
        if (textLower.includes('entiendo el amor') || textLower.includes('me sacrificaré') || textLower.includes('amor incondicional')) {
          issues.push({
            type: 'emotional',
            severity: 'WARNING',
            description: `NOVA expresa conceptos de amor/sacrificio avanzados (metas de Temporadas 3 y 4) estando en la Temporada 1 (${currentGoal}).`,
            suggestion: 'Reescribir el diálogo para reflejar curiosidad intelectual en lugar de comprensión empática profunda.'
          });
        }
      }
    }

    // 3. Universe Rules Consistency
    const location = uniMemory.locations['gran_invernadero'];
    if (location) {
      if (textLower.includes('destruye la cúpula') || textLower.includes('escapó del invernadero')) {
        issues.push({
          type: 'universe',
          severity: 'ERROR',
          description: 'La escena intenta modificar o violar la regla de estabilidad de las cúpulas del Gran Invernadero.',
          suggestion: 'Limitar la acción al interior del invernadero o adaptar las cúpulas para una descompresión controlada.'
        });
      }
    }

    const score = Math.max(0, 100 - (issues.filter(i => i.severity === 'WARNING').length * 10) - (issues.filter(i => i.severity === 'ERROR').length * 25));
    const isValid = issues.filter(i => i.severity === 'ERROR').length === 0;

    const report: ContinuityAuditReport = {
      timestamp: new Date().toISOString(),
      isValid,
      score,
      issues
    };

    // Save report to disk
    const reportMd = this.generateMarkdownReport(report, sceneText, speaker);
    const publicDir = path.join(process.cwd(), 'public');
    const outputsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs');

    if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });
    if (!fs.existsSync(outputsDir)) fs.mkdirSync(outputsDir, { recursive: true });

    fs.writeFileSync(path.join(publicDir, 'universe-continuity-report.md'), reportMd, 'utf8');
    fs.writeFileSync(path.join(outputsDir, 'universe-continuity-report.md'), reportMd, 'utf8');

    // Save to artifacts folder
    const artifactsDir = '/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66';
    fs.writeFileSync(path.join(artifactsDir, 'universe-continuity-report.md'), reportMd, 'utf8');

    return report;
  }

  private generateMarkdownReport(report: ContinuityAuditReport, text: string, speaker: string): string {
    let md = `# Universe Continuity Report (V2 Validator)
Generated on ${new Date(report.timestamp).toLocaleString()}

## 📊 Overview

| Attribute | Status / Value |
| :--- | :--- |
| **Continuity Score** | **${report.score}/100** |
| **Status** | ${report.isValid ? '✅ PASSED' : '❌ FAILED'} |
| **Active Speaker** | ${speaker.toUpperCase()} |
| **Proposed Scene Draft** | *"${text}"* |

---

## ⚠️ Issues Detected (${report.issues.length})

`;

    if (report.issues.length === 0) {
      md += `*No continuity violations detected. The scene aligns perfectly with characters evolution, relationships, and universe memory.*`;
    } else {
      for (const issue of report.issues) {
        md += `### ${issue.severity === 'ERROR' ? '🚨 ERROR' : '⚠️ WARNING'} - [${issue.type.toUpperCase()}]\n`;
        md += `*   **Description**: ${issue.description}\n`;
        md += `*   **Suggestion**: ${issue.suggestion}\n\n`;
      }
    }

    return md;
  }
}
