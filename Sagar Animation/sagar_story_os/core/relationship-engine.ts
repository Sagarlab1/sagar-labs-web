import fs from 'fs';
import path from 'path';

export interface RelationshipMetrics {
  confianza: number;
  mentoria: number;
  amistad: number;
  admiracion: number;
  dependenciaEmocional: number;
  crecimientoConjunto: number;
  conflictos: number;
  reconciliaciones: number;
}

export interface TimelineEvent {
  episodeId: string;
  eventName: string;
  description: string;
  impactMetrics: Partial<RelationshipMetrics>;
  timestamp: string;
}

export interface RelationshipMemory {
  lastUpdated: string;
  metrics: RelationshipMetrics;
  timeline: TimelineEvent[];
}

export class RelationshipEngine {
  private memoryFilePath: string;
  private outputMemoryFilePath: string;
  private memory: RelationshipMemory;

  constructor() {
    this.memoryFilePath = path.join(process.cwd(), 'public', 'relationship-memory.json');
    this.outputMemoryFilePath = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'relationship-memory.json');
    this.memory = this.loadMemory();
  }

  private loadMemory(): RelationshipMemory {
    const defaultMemory: RelationshipMemory = {
      lastUpdated: new Date().toISOString(),
      metrics: {
        confianza: 50,
        mentoria: 30,
        amistad: 40,
        admiracion: 45,
        dependenciaEmocional: 20,
        crecimientoConjunto: 10,
        conflictos: 0,
        reconciliaciones: 0
      },
      timeline: [
        {
          episodeId: 'EP01',
          eventName: 'Primer Contacto',
          description: 'BROOM conoce a NOVA en el Gran Invernadero. Siente asombro ante su brillo cuántico.',
          impactMetrics: { confianza: +10, amistad: +10, admiracion: +15 },
          timestamp: new Date().toISOString()
        }
      ]
    };

    if (fs.existsSync(this.memoryFilePath)) {
      try {
        return JSON.parse(fs.readFileSync(this.memoryFilePath, 'utf8'));
      } catch (e) {
        console.error('[RelationshipEngine] Error parsing memory file, using default:', e);
      }
    }
    return defaultMemory;
  }

  getMemory(): RelationshipMemory {
    return this.memory;
  }

  async recordEvent(event: Omit<TimelineEvent, 'timestamp'>): Promise<void> {
    const fullEvent: TimelineEvent = {
      ...event,
      timestamp: new Date().toISOString()
    };

    // Apply metrics impacts
    if (event.impactMetrics) {
      for (const [key, val] of Object.entries(event.impactMetrics)) {
        const k = key as keyof RelationshipMetrics;
        if (typeof this.memory.metrics[k] === 'number') {
          this.memory.metrics[k] = Math.max(0, Math.min(100, this.memory.metrics[k] + (val || 0)));
        }
      }
    }

    this.memory.timeline.push(fullEvent);
    this.memory.lastUpdated = new Date().toISOString();
    await this.saveMemory();
    await this.generateReports();
  }

  private async saveMemory(): Promise<void> {
    const dirPublic = path.dirname(this.memoryFilePath);
    const dirOutputs = path.dirname(this.outputMemoryFilePath);

    if (!fs.existsSync(dirPublic)) fs.mkdirSync(dirPublic, { recursive: true });
    if (!fs.existsSync(dirOutputs)) fs.mkdirSync(dirOutputs, { recursive: true });

    const data = JSON.stringify(this.memory, null, 2);
    fs.writeFileSync(this.memoryFilePath, data, 'utf8');
    fs.writeFileSync(this.outputMemoryFilePath, data, 'utf8');
    
    // Save to artifacts folder
    const artifactsDir = '/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66';
    fs.writeFileSync(path.join(artifactsDir, 'relationship-memory.json'), data, 'utf8');
  }

  async generateReports(): Promise<void> {
    const reportJsonPath = path.join(process.cwd(), 'public', 'relationship-report.json');
    const reportMdPath = path.join(process.cwd(), 'public', 'relationship-report.md');
    
    const outputReportJsonPath = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'relationship-report.json');
    const outputReportMdPath = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'relationship-report.md');

    const mdReport = this.generateMarkdownReport();

    // Write public files
    fs.writeFileSync(reportJsonPath, JSON.stringify(this.memory, null, 2), 'utf8');
    fs.writeFileSync(reportMdPath, mdReport, 'utf8');

    // Write outputs files
    fs.writeFileSync(outputReportJsonPath, JSON.stringify(this.memory, null, 2), 'utf8');
    fs.writeFileSync(outputReportMdPath, mdReport, 'utf8');

    // Save to artifacts folder
    const artifactsDir = '/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66';
    fs.writeFileSync(path.join(artifactsDir, 'relationship-report.json'), JSON.stringify(this.memory, null, 2), 'utf8');
    fs.writeFileSync(path.join(artifactsDir, 'relationship-report.md'), mdReport, 'utf8');
  }

  private generateMarkdownReport(): string {
    let md = `# Sagar Animation - Persistent Relationship Report
Generated on ${new Date(this.memory.lastUpdated).toLocaleString()}

## 📊 Relationship Metrics (NOVA ↔ BROOM)

| Metric | Score (0-100) | Current Level |
| :--- | :---: | :--- |
| **Confianza** | ${this.memory.metrics.confianza}/100 | ${this.getMetricLabel(this.memory.metrics.confianza)} |
| **Mentoría** | ${this.memory.metrics.mentoria}/100 | ${this.getMetricLabel(this.memory.metrics.mentoria)} |
| **Amistad** | ${this.memory.metrics.amistad}/100 | ${this.getMetricLabel(this.memory.metrics.amistad)} |
| **Admiración** | ${this.memory.metrics.admiracion}/100 | ${this.getMetricLabel(this.memory.metrics.admiracion)} |
| **Dependencia Emocional** | ${this.memory.metrics.dependenciaEmocional}/100 | ${this.getMetricLabel(this.memory.metrics.dependenciaEmocional)} |
| **Crecimiento Conjunto** | ${this.memory.metrics.crecimientoConjunto}/100 | ${this.getMetricLabel(this.memory.metrics.crecimientoConjunto)} |
| **Conflictos** | ${this.memory.metrics.conflictos}/100 | ${this.getMetricLabel(this.memory.metrics.conflictos)} |
| **Reconciliaciones** | ${this.memory.metrics.reconciliaciones}/100 | ${this.getMetricLabel(this.memory.metrics.reconciliaciones)} |

---

## 📜 Chronicles Timeline

`;

    for (const event of this.memory.timeline) {
      const impacts = Object.entries(event.impactMetrics)
        .map(([key, val]) => `${key}: ${val > 0 ? '+' : ''}${val}`)
        .join(', ');

      md += `### 🎬 ${event.episodeId} - ${event.eventName}\n`;
      md += `*   **Description**: ${event.description}\n`;
      md += `*   **Impact Metrics**: \`[ ${impacts} ]\`\n`;
      md += `*   *Timestamp: ${new Date(event.timestamp).toLocaleString()}*\n\n`;
    }

    return md;
  }

  private getMetricLabel(score: number): string {
    if (score >= 90) return 'Máximo / Trascendental';
    if (score >= 75) return 'Alto / Consolidado';
    if (score >= 50) return 'Moderado / Estable';
    if (score >= 25) return 'Bajo / Incipiente';
    return 'Nulo / Distante';
  }
}
