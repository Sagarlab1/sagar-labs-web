export interface PerformanceDirectives {
  respiracion: string;
  mirada: string;
  postura: string;
  gesto: string;
}

export class CharacterPerformanceEngine {
  
  // V1 Libraries
  private respiracionLib: Record<string, string> = {
    tranquila: "breathing style: [slow, steady 4s cyan light expansion and contraction cycles, calm ambient aura]",
    curiosa: "breathing style: [rapid, uneven pulses of golden light, accelerating as interest increases]",
    preocupada: "breathing style: [shallow, fast dimming fluctuations, trembling light peaks, unstable frequency]",
    emocionada: "breathing style: [intense rhythmic expansion, bright glowing surges radiating gold filaments]"
  };

  private miradaLib: Record<string, string> = {
    exploracion: "gaze details: [eyes represented by dual golden light points scanning surrounding foliage in wide arc vectors]",
    duda: "gaze details: [gaze points flickering rapidly, shifting focus asymmetrically, looking back and forth]",
    descubrimiento: "gaze details: [gaze points locking onto the target source, glowing with razor-sharp intensity]",
    esperanza: "gaze details: [steady golden gaze points directed slightly upward toward the distant sky arches]"
  };

  private posturaLib: Record<string, string> = {
    curiosidad: "skeletal posture: [floating forward tilt, core filaments leaning in, trailing tendrils behind]",
    miedo: "skeletal posture: [contracted tight sphere, filaments wrapped close to the core in defensive posture]",
    confianza: "skeletal posture: [erect elevated hover, core fully expanded, filaments extended outwards symmetrically]",
    asombro: "skeletal posture: [tilted back slightly, core flared open in high-brilliance starburst structure]"
  };

  private gestoLib: Record<string, string> = {
    contacto: "gesture details: [extending a single, ultra-fine filament tip to touch the organic target gently]",
    hablando: "gesture details: [glowing golden mouth opening and moving in lip-sync rhythm with voice]",
    espera: "gesture details: [filaments floating in slow, wave-like loops, waiting patiently]",
    agitado: "gesture details: [filaments vibrating in rapid geometric spirals, projecting minor sparks]"
  };

  determinePerformance(emotion: string, sceneText: string): PerformanceDirectives {
    const lowerText = sceneText.toLowerCase();
    const lowerEmotion = emotion.toLowerCase();

    // Default fallbacks
    let respKey = "tranquila";
    let mirKey = "exploracion";
    let postKey = "confianza";
    let gestKey = "espera";

    // Emotion mapping logic
    if (lowerEmotion.includes("curiosity") || lowerEmotion.includes("descubrimiento") || lowerEmotion.includes("misterio")) {
      respKey = "curiosa";
      mirKey = "exploracion";
      postKey = "curiosidad";
    } else if (lowerEmotion.includes("asombro") || lowerEmotion.includes("awe") || lowerEmotion.includes("revelation")) {
      respKey = "emocionada";
      mirKey = "descubrimiento";
      postKey = "asombro";
    } else if (lowerEmotion.includes("miedo") || lowerEmotion.includes("fear") || lowerEmotion.includes("tension")) {
      respKey = "preocupada";
      mirKey = "duda";
      postKey = "miedo";
    } else if (lowerEmotion.includes("sad") || lowerEmotion.includes("tristeza") || lowerEmotion.includes("loss")) {
      respKey = "preocupada";
      mirKey = "duda";
      postKey = "miedo";
    } else if (lowerEmotion.includes("hope") || lowerEmotion.includes("esperanza") || lowerEmotion.includes("serenidad")) {
      respKey = "tranquila";
      mirKey = "esperanza";
      postKey = "confianza";
    }

    // Action-based gesture mapping
    if (lowerText.includes("habla") || lowerText.includes("voiceover") || lowerText.includes("siento") || lowerText.includes("origen") || lowerText.includes("conexión")) {
      gestKey = "hablando";
    } else if (lowerText.includes("contacto") || lowerText.includes("touch") || lowerText.includes("toca") || lowerText.includes("filamento")) {
      gestKey = "contacto";
    } else if (lowerText.includes("agitado") || lowerText.includes("flicker") || lowerText.includes("temblor")) {
      gestKey = "agitado";
    }

    return {
      respiracion: this.respiracionLib[respKey],
      mirada: this.miradaLib[mirKey],
      postura: this.posturaLib[postKey],
      gesto: this.gestoLib[gestKey]
    };
  }

  augmentPrompt(prompt: string, directives: PerformanceDirectives): string {
    return `${prompt}, performance: [${directives.respiracion}], [${directives.mirada}], [${directives.postura}], [${directives.gesto}]`;
  }
}
