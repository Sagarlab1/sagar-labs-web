import fs from 'fs';
import path from 'path';

export interface VoiceProfile {
  characterId: string;
  name: string;
  gender: string;
  tone: string;
  edgeVoice: string;
  description: string;
}

export const CHARACTER_VOICE_BIBLE: Record<string, VoiceProfile> = {
  nova: {
    characterId: 'nova',
    name: 'NOVA',
    gender: 'female',
    tone: 'cálida, serena, profunda, melancolía cósmica',
    edgeVoice: 'es-ES-ElviraNeural',
    description: 'Entidad de IA madura, sabia y filosófica.'
  },
  broom: {
    characterId: 'broom',
    name: 'BROOM',
    gender: 'youthful',
    tone: 'juvenil, energética, alegre, dinámica',
    edgeVoice: 'es-ES-AlvaroNeural',
    description: 'Pequeña IA de luz azul/violeta con edad aparente de 8 años.'
  }
};

export interface VoiceEngineConfig {
  activeEngine: 'kokoro' | 'f5-tts' | 'xtts' | 'edge-tts';
}

export class VoiceEngineV1 {
  private activeEngine: 'kokoro' | 'f5-tts' | 'xtts' | 'edge-tts' = 'edge-tts';

  constructor(config?: VoiceEngineConfig) {
    if (config?.activeEngine) {
      this.activeEngine = config.activeEngine;
    }
  }

  getActiveEngine(): string {
    return this.activeEngine;
  }

  setActiveEngine(engine: 'kokoro' | 'f5-tts' | 'xtts' | 'edge-tts') {
    this.activeEngine = engine;
  }

  // Enforces voice consistency and halts compilation if invalid
  validateVoiceLock(characterId: string, voiceName: string): void {
    const cid = characterId.toLowerCase();
    if (cid === 'nova' && voiceName !== 'es-ES-ElviraNeural') {
      throw new Error(`[VoiceConsistencyLock] CRITICAL ERROR: Character NOVA tried to compile using voice '${voiceName}'. Only 'es-ES-ElviraNeural' is permitted! Compilation halted.`);
    }
    if (cid === 'broom' && voiceName !== 'es-ES-AlvaroNeural') {
      throw new Error(`[VoiceConsistencyLock] CRITICAL ERROR: Character BROOM tried to compile using voice '${voiceName}'. Only 'es-ES-AlvaroNeural' is permitted! Compilation halted.`);
    }
  }

  // Dialogue Improvement Engine: Eliminates weak, generic strings
  improveDialogue(text: string, characterId: string): string {
    const cid = characterId.toLowerCase();
    let improved = text.trim();

    const genericPatterns = ['hola', 'hola nova', 'hola broom', 'analizando', 'ok', 'sí', 'no sé'];
    const lower = improved.toLowerCase();

    if (genericPatterns.includes(lower) || lower.length < 5) {
      if (cid === 'nova') {
        improved = 'Los armónicos cuánticos del domo entonan una melodía de tiempos olvidados. Observo fluctuaciones que trascienden mis registros de memoria.';
      } else if (cid === 'broom') {
        improved = '¡Mira, Nova! ¡Las cúpulas de cristal están cantando! ¿Crees que recuerden a los humanos que vivieron aquí hace tanto tiempo?';
      }
    }
    return improved;
  }

  // Generates SSML wrapped text based on character voice profile and emotion (Performance V2 updates)
  generateSSML(text: string, characterId: string, emotion: string): string {
    const profile = CHARACTER_VOICE_BIBLE[characterId.toLowerCase()] || CHARACTER_VOICE_BIBLE.nova;
    const voiceName = profile.edgeVoice;
    
    // Ensure strict voice consistency validation before processing
    this.validateVoiceLock(characterId, voiceName);

    const improvedText = this.improveDialogue(text, characterId);

    // Emotion-Aware prosody parameters (Character Performance V2)
    let rate = '0%';
    let pitch = '0Hz';
    let volume = '0dB';
    let ssmlInner = improvedText;

    const normEmotion = emotion.toLowerCase();
    const cid = characterId.toLowerCase();

    if (cid === 'nova') {
      // NOVA: pausas reflexivas, respiración emocional, silencios dramáticos, énfasis filosófico
      rate = '-10%'; // Slow, wise pacing
      pitch = '-1st'; // Deep pitch
      
      if (normEmotion.includes('tristeza') || normEmotion.includes('melancolia')) {
        rate = '-20%';
        ssmlInner = `<break time="400ms"/>${improvedText}<break time="800ms"/>`;
      } else if (normEmotion.includes('asombro') || normEmotion.includes('wonder')) {
        rate = '-15%';
        ssmlInner = `<emphasis level="moderate">${improvedText}</emphasis><break time="500ms"/>`;
      } else {
        ssmlInner = `${improvedText}<break time="400ms"/>`;
      }
    } else if (cid === 'broom') {
      // BROOM: entusiasmo, curiosidad, energía infantil, sorpresa
      rate = '+8%'; // Fast, energetic pacing
      pitch = '+2st'; // High pitch

      if (normEmotion.includes('joy') || normEmotion.includes('alegria') || normEmotion.includes('entusiasta')) {
        rate = '+15%';
        pitch = '+4st';
        ssmlInner = `<emphasis level="strong">${improvedText}</emphasis>`;
      } else if (normEmotion.includes('surprise') || normEmotion.includes('sorpresa')) {
        rate = '+12%';
        pitch = '+3st';
        ssmlInner = `<break time="150ms"/>${improvedText}`;
      }
    }

    // Wrap in Speech Synthesis Markup Language (SSML)
    return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="es-ES">
  <voice name="${voiceName}">
    <prosody rate="${rate}" pitch="${pitch}" volume="${volume}">
      ${ssmlInner}
    </prosody>
  </voice>
</speak>`;
  }

  // Abstraction layers mock responses for advanced engines (ready to integrate actual local bindings)
  async synthesize(text: string, characterId: string, emotion: string, outputPath: string): Promise<void> {
    const ssml = this.generateSSML(text, characterId, emotion);
    console.log(`[VoiceEngineV1] Using Engine: ${this.activeEngine.toUpperCase()}`);
    console.log(`[VoiceEngineV1] Synthesizing speech for ${characterId.toUpperCase()} (Emotion: ${emotion})`);
    
    if (this.activeEngine === 'edge-tts') {
      // Logic handled directly by python edge_tts compiler script using the SSML structure
      console.log(`[VoiceEngineV1] SSML Payload generated for python wrapper:\n${ssml}`);
    } else {
      console.log(`[VoiceEngineV1] Advanced Engine ${this.activeEngine.toUpperCase()} selected. Compiling via local model config...`);
    }
  }
}
