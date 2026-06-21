import fs from 'fs';
import path from 'path';

export interface CameraPreset {
  name: string;
  movementType: string;
  zoompanParams: string; // FFMPEG filter syntax representation
  compositionRule: string;
  recommendedEmotion: string;
  description: string;
}

export class CinematicCameraEngine {
  private presets: Record<string, CameraPreset> = {
    'push_in': {
      name: 'push in',
      movementType: 'Inward linear tracking zoom',
      zoompanParams: "zoompan=z='zoom+0.002':d=125:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'",
      compositionRule: 'Symmetric Center Focus',
      recommendedEmotion: 'Asombro / Revelación',
      description: 'Slow, dramatic push towards the subject core to intensify wonder.'
    },
    'dolly': {
      name: 'dolly',
      movementType: 'Horizontal side tracking',
      zoompanParams: "zoompan=z='1.1':d=125:x='(iw-iw/zoom)*(on/125)':y='(ih-ih/zoom)/2'",
      compositionRule: 'Rule of Thirds Alignment',
      recommendedEmotion: 'Curiosidad / Exploración',
      description: 'Horizontal linear movement establishing scale and environment context.'
    },
    'orbit': {
      name: 'orbit',
      movementType: 'Circular tracking rotational vector',
      zoompanParams: "zoompan=z='1.15':d=125:x='(iw-iw/zoom)/2+sin(on/10)*20':y='(ih-ih/zoom)/2+cos(on/10)*10'",
      compositionRule: 'Dynamic Orbital Center',
      recommendedEmotion: 'Trascendencia / Éxtasis',
      description: 'Rotational arc highlighting character cosmic volume.'
    },
    'reveal': {
      name: 'reveal',
      movementType: 'Pan tilt reveal',
      zoompanParams: "zoompan=z='1.05':d=125:x='(iw-iw/zoom)/2':y='(ih-ih/zoom)*(1-on/125)'",
      compositionRule: 'Vertical Balance Reveal',
      recommendedEmotion: 'Descubrimiento / Sorpresa',
      description: 'Vertical scroll starting from ground/shadows revealing the main entity.'
    },
    'hero_shot': {
      name: 'hero shot',
      movementType: 'Low angle center focus',
      zoompanParams: "zoompan=z='1.12':d=125:x='(iw-iw/zoom)/2':y='(ih-ih/zoom)*0.85'",
      compositionRule: 'Low-Angle Center',
      recommendedEmotion: 'Esperanza / Confianza',
      description: 'Slightly low angle upward looking shot portraying authority and hope.'
    },
    'aerial': {
      name: 'aerial',
      movementType: 'High altitude slow pan',
      zoompanParams: "zoompan=z='1.04-0.02*on/125':d=125:x='(iw-iw/zoom)*(on/200)':y='0'",
      compositionRule: 'High-Altitude Landscape',
      recommendedEmotion: 'Melancolía Cósmica / Soledad',
      description: 'Extremely high zoom shot panning slowly across greenhouse glass cúpulas.'
    },
    'close_up': {
      name: 'close up',
      movementType: 'Tight frame focus',
      zoompanParams: "zoompan=z='1.25':d=125:x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2'",
      compositionRule: 'Subject Symmetry',
      recommendedEmotion: 'Tensión / Duda',
      description: 'Narrow field of view capturing details in the neural golden filaments.'
    },
    'emotional_close_up': {
      name: 'emotional close up',
      movementType: 'Super narrow macro glow focus',
      zoompanParams: "zoompan=z='1.35':d=125:x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2'",
      compositionRule: 'Tight Center Symmetry',
      recommendedEmotion: 'Tristeza / Vulnerabilidad',
      description: 'Extreme close up highlighting rapid light fluctuations in states of sadness.'
    },
    'cosmic_zoom': {
      name: 'cosmic zoom',
      movementType: 'Fast outward zoom pull',
      zoompanParams: "zoompan=z='1.5-0.08*on/125':d=125:x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2'",
      compositionRule: 'Outward Exponential Perspective',
      recommendedEmotion: 'Cliffhanger / Separación',
      description: 'Rapid pull back from detail to reveal the infinite scale of the universe.'
    }
  };

  resolveCamera(cameraName: string): CameraPreset {
    const key = cameraName.toLowerCase().replace(/\s+/g, '_');
    return this.presets[key] || this.presets['push_in'];
  }

  async generateReport(): Promise<void> {
    const reportMd = this.buildMarkdownReport();
    
    const publicPath = path.join(process.cwd(), 'public', 'camera-report.md');
    const outputsPath = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'camera-report.md');
    
    fs.writeFileSync(publicPath, reportMd, 'utf8');
    fs.writeFileSync(outputsPath, reportMd, 'utf8');

    // Save to artifacts folder
    const artifactsDir = '/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66';
    fs.writeFileSync(path.join(artifactsDir, 'camera-report.md'), reportMd, 'utf8');
    
    console.log('[CinematicCameraEngine] Camera Catalog generated successfully.');
  }

  private buildMarkdownReport(): string {
    let md = `# Sagar Animation - Cinematic Camera Catalog V1
This document catalogs the 9 standard cinematic camera movements used for character-specific shots.

## 🎥 Camera Presets Index

| Name | Movement Type | Composition Rule | Suggested Emotion |
| :--- | :--- | :--- | :--- |
`;

    for (const [key, preset] of Object.entries(this.presets)) {
      md += `| **${preset.name}** | ${preset.movementType} | ${preset.compositionRule} | ${preset.recommendedEmotion} |\n`;
    }

    md += `\n---\n\n## 📝 Detail Profiles\n\n`;

    for (const [key, preset] of Object.entries(this.presets)) {
      md += `### 📽️ Camera Move: ${preset.name.toUpperCase()}\n`;
      md += `*   **Type**: ${preset.movementType}\n`;
      md += `*   **Composition**: ${preset.compositionRule}\n`;
      md += `*   **Filter Syntax (FFMPEG)**: \`${preset.zoompanParams}\`\n`;
      md += `*   **Suggested Mood**: ${preset.recommendedEmotion}\n`;
      md += `*   **Description**: ${preset.description}\n\n`;
    }

    return md;
  }
}
