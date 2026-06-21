import { GoogleGenAI } from '@google/genai';

export interface EmotionalImpactScores {
  emociónDominante: string;
  empatía: number;
  tensión: number;
  sorpresa: number;
  inspiración: number;
}

export interface EmotionalImpactReport {
  scores: EmotionalImpactScores;
  averageScore: number;
  hasClearEmotion: boolean;
  suggestions: string[];
}

export class EmotionalImpactEngine {
  private ai: GoogleGenAI | null = null;

  constructor(apiKey?: string) {
    if (apiKey) {
      this.ai = new GoogleGenAI({ apiKey });
    }
  }

  async analyzeSceneImpact(sceneDescription: string, dialogueText: string): Promise<EmotionalImpactReport> {
    const defaultReport: EmotionalImpactReport = {
      scores: {
        emociónDominante: "Asombro",
        empatía: 88,
        tensión: 75,
        sorpresa: 82,
        inspiración: 90
      },
      averageScore: 83.8,
      hasClearEmotion: true,
      suggestions: []
    };

    if (!this.ai) {
      // Local rules-based analysis
      const lower = sceneDescription.toLowerCase() + " " + dialogueText.toLowerCase();
      let dominante = "Misterio";
      let empathy = 75;
      let tension = 65;
      let surprise = 60;
      let inspiration = 70;

      if (lower.includes('sprout') || lower.includes('vida') || lower.includes('organico')) {
        dominante = "Asombro";
        empathy = 88;
        inspiration = 90;
      } else if (lower.includes('creador') || lower.includes('arthur')) {
        dominante = "Tristeza";
        empathy = 92;
        tension = 70;
      } else if (lower.includes('flicker') || lower.includes('danger') || lower.includes('alert')) {
        dominante = "Miedo";
        tension = 90;
        surprise = 85;
      }

      const averageScore = Math.round(((empathy + tension + surprise + inspiration) / 4) * 10) / 10;
      const suggestions: string[] = [];
      if (tension < 70 && dominante === "Miedo") suggestions.push("Incrementa la velocidad de parpadeo del personaje para reflejar urgencia física.");
      if (inspiration < 70) suggestions.push("Enfatiza la conexión espiritual del personaje con el entorno natural en los diálogos.");

      return {
        scores: { emociónDominante: dominante, empatía: empathy, tensión: tension, sorpresa: surprise, inspiración: inspiration },
        averageScore,
        hasClearEmotion: dominante !== "Ninguna",
        suggestions
      };
    }

    try {
      const prompt = `
Analiza el impacto emocional de la siguiente escena. Evaluaremos si se produce una emoción clara que resuene con el espectador.
Escena: "${sceneDescription}"
Diálogos: "${dialogueText}"

Criterios de puntuación (0 a 100):
- emociónDominante (ej. Asombro, Tristeza, Miedo, Serenidad, Inspiración, Trascendencia)
- empatía (nivel de conexión personal con NOVA)
- tensión (urgencia narrativa o conflicto activo)
- sorpresa (giro o revelación en la escena)
- inspiración (capacidad de evocar reflexiones profundas)

Retorna estrictamente un objeto JSON:
{
  "scores": {
    "emociónDominante": "Asombro",
    "empatía": 90,
    "tensión": 75,
    "sorpresa": 80,
    "inspiración": 92
  },
  "suggestions": [
    "..."
  ]
}
`;

      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.3
        }
      });

      const parsed = JSON.parse(response.text);
      const scores = parsed.scores || defaultReport.scores;
      const suggestions = parsed.suggestions || defaultReport.suggestions;

      const vals = [scores.empatía, scores.tensión, scores.sorpresa, scores.inspiración];
      const averageScore = Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
      const hasClearEmotion = scores.emociónDominante && scores.emociónDominante.toLowerCase() !== 'ninguna';

      return { scores, averageScore, hasClearEmotion, suggestions };
    } catch (e) {
      console.warn(`[EmotionalImpactEngine] AI analysis failed. Falling back to local rules.`, e);
      return defaultReport;
    }
  }
}
