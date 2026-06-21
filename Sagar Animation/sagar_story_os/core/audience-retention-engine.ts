import { GoogleGenAI } from '@google/genai';

export interface RetentionAlert {
  shot_id: string;
  issueType: 'SLOW_SCENE' | 'WEAK_DIALOGUE' | 'POOR_TRANSITION' | 'ATTENTION_DROP';
  severity: 'HIGH' | 'MEDIUM';
  description: string;
  proposedFix: string;
}

export class AudienceRetentionEngine {
  private ai: GoogleGenAI | null = null;

  constructor(apiKey?: string) {
    if (apiKey) {
      this.ai = new GoogleGenAI({ apiKey });
    }
  }

  // Audits script list to search for attention valleys and retention drops
  async auditRetention(shotList: any[]): Promise<{ alerts: RetentionAlert[]; cleanBillOfHealth: boolean }> {
    const defaultAlerts: RetentionAlert[] = [];

    // Local heuristic check if no LLM key
    const alerts: RetentionAlert[] = [];
    for (let i = 0; i < shotList.length; i++) {
      const shot = shotList[i];
      const durationNum = parseFloat(shot.duration) || 6.0;

      // 1. Slow Scene Alert
      if (durationNum > 8.0) {
        alerts.push({
          shot_id: shot.shot_id,
          issueType: 'SLOW_SCENE',
          severity: 'MEDIUM',
          description: `La toma dura ${durationNum}s, lo que excede el tiempo recomendado de retención para cortos o TikToks.`,
          proposedFix: `Reduce la duración a 5.5s e incrementa el movimiento de cámara (dolly forward) para añadir dinamismo.`
        });
      }

      // 2. Weak Dialogue Alert
      const voiceoverText = shot.audio_design_note || '';
      if (voiceoverText.length > 0 && voiceoverText.length < 10 && !voiceoverText.toLowerCase().includes('suspiro')) {
        alerts.push({
          shot_id: shot.shot_id,
          issueType: 'WEAK_DIALOGUE',
          severity: 'HIGH',
          description: "El diálogo de voz en off es demasiado breve o vago para mantener el gancho narrativo.",
          proposedFix: "Reemplaza el texto con una frase que exprese el conflicto interno o una revelación existencial clara."
        });
      }

      // 3. Poor Transition Alert
      if (i > 0) {
        const transition = shot.transition || '';
        if (!transition || transition.toLowerCase() === 'cut' || transition.toLowerCase() === 'none') {
          alerts.push({
            shot_id: shot.shot_id,
            issueType: 'POOR_TRANSITION',
            severity: 'MEDIUM',
            description: "Corte seco directo sin atenuación lumínica ni disolución, arriesgando pérdida de continuidad estética.",
            proposedFix: "Modifica la transición a 'volumetric light flare dissolve' o 'soft cross-fade' para suavizar el cambio de masas de color."
          });
        }
      }
    }

    if (!this.ai) {
      return { alerts, cleanBillOfHealth: alerts.length === 0 };
    }

    try {
      const prompt = `
Analiza la lista de tomas cinematográficas de Sagar Animation para detectar caídas de retención de audiencia.
Tomas:
${JSON.stringify(shotList, null, 2)}

Identifica y reporta problemas de:
- SLOW_SCENE (escena lenta sin suficiente dinamismo)
- WEAK_DIALOGUE (diálogos o voz en off planos o irrelevantes)
- POOR_TRANSITION (cortes secos o cambios estéticos abruptos)
- ATTENTION_DROP (valles narrativos generales)

Retorna estrictamente un objeto JSON:
{
  "alerts": [
    {
      "shot_id": "S1",
      "issueType": "SLOW_SCENE",
      "severity": "HIGH",
      "description": "...",
      "proposedFix": "..."
    }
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
      const outputAlerts = parsed.alerts || defaultAlerts;

      return { alerts: outputAlerts, cleanBillOfHealth: outputAlerts.length === 0 };
    } catch (e) {
      console.warn(`[AudienceRetentionEngine] AI auditing failed. Using heuristic fallback.`, e);
      return { alerts, cleanBillOfHealth: alerts.length === 0 };
    }
  }
}
