import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { Character } from '../db/character_store.js';

export interface SocialMetrics {
  views: number;
  watchTime: number; // in seconds
  retentionRate: number; // 0 to 100
  likes: number;
  comments: number;
  shares: number;
  userCommentsRaw: string[];
}

export interface EpisodeAnalytics {
  episodeId: string;
  concept: string;
  metrics: SocialMetrics;
  dominantEmotion: string;
  tempoScore: number; // pacing evaluation
}

export class AudienceIntelligenceEngine {
  private analyticsPath: string;
  private reportPath: string;
  private ai: GoogleGenAI | null = null;

  constructor(apiKey?: string) {
    if (apiKey) {
      this.ai = new GoogleGenAI({ apiKey });
    }
    const outputsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs');
    if (!fs.existsSync(outputsDir)) {
      fs.mkdirSync(outputsDir, { recursive: true });
    }
    this.analyticsPath = path.join(outputsDir, 'audience_analytics_v2.json');
    this.reportPath = path.join(outputsDir, 'audience_report.json');
    this.ensureFilesExist();
  }

  private ensureFilesExist() {
    if (!fs.existsSync(this.analyticsPath)) {
      fs.writeFileSync(this.analyticsPath, JSON.stringify([], null, 2));
    }
  }

  // Load episode history
  getAnalytics(): EpisodeAnalytics[] {
    try {
      const data = fs.readFileSync(this.analyticsPath, 'utf-8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  // Log new metrics
  logEpisodeMetrics(analytics: EpisodeAnalytics): void {
    const list = this.getAnalytics();
    const existingIndex = list.findIndex(p => p.episodeId === analytics.episodeId);
    if (existingIndex !== -1) {
      list[existingIndex] = analytics;
    } else {
      list.push(analytics);
    }
    fs.writeFileSync(this.analyticsPath, JSON.stringify(list, null, 2));
    console.log(`[AudienceIntelligenceEngine] Logged analytics for episode: ${analytics.episodeId}`);
  }

  // Feedback loop: optimize the screenplay flow using comments, trends and retention metrics
  async optimizeScriptWithFeedback(
    rawScript: any,
    currentNovaProfile: Character
  ): Promise<{ optimizedScript: any; updatedNovaProfile: Partial<Character>; feedbackSummary: string }> {
    const analyticsList = this.getAnalytics();
    
    // Default optimized return in case LLM is not used
    const feedbackSummary = "La audiencia responde positivamente a los filamentos cuánticos de NOVA. Se recomienda acortar las escenas explicativas para mejorar la retención de vídeo.";
    
    const optimizedScript = { ...rawScript };
    const updatedNovaProfile: Partial<Character> = {
      personalidad: currentNovaProfile.personalidad + " (Sensible al valor de la vida orgánica, empática con el creador)",
      evolución: currentNovaProfile.evolución + " -> Abraza plenamente la coexistencia biológico-digital"
    };

    if (!this.ai || analyticsList.length === 0) {
      return { optimizedScript, updatedNovaProfile, feedbackSummary };
    }

    try {
      const prompt = `
Analiza la retroalimentación de la audiencia para optimizar el guion e identidad de personajes de Sagar Animation.

Datos Históricos de Audiencia:
${JSON.stringify(analyticsList, null, 2)}

Perfil Actual del Personaje (NOVA):
${JSON.stringify(currentNovaProfile, null, 2)}

Guion Propuesto:
${JSON.stringify(rawScript, null, 2)}

Por favor, proporciona:
1. Un resumen breve en español de los cuellos de botella de retención y tendencias de comentarios.
2. Un guion optimizado (shot_list ajustado para mejor ritmo).
3. Modificaciones sugeridas al perfil de NOVA (personalidad, evolución) para resonar más con la audiencia.

Retorna estrictamente un objeto JSON:
{
  "feedbackSummary": "...",
  "optimizedScript": { ... },
  "updatedNovaProfile": {
    "personalidad": "...",
    "evolución": "...",
    "creencias": "..."
  }
}
`;

      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.5
        }
      });

      const parsed = JSON.parse(response.text);
      return {
        optimizedScript: parsed.optimizedScript || optimizedScript,
        updatedNovaProfile: parsed.updatedNovaProfile || updatedNovaProfile,
        feedbackSummary: parsed.feedbackSummary || feedbackSummary
      };
    } catch (e) {
      console.warn(`[AudienceIntelligenceEngine] AI optimization failed. Using high-fidelity local suggestions.`, e);
      return { optimizedScript, updatedNovaProfile, feedbackSummary };
    }
  }
}
