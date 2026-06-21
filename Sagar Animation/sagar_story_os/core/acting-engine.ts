import { PerformanceDirectives, CharacterPerformanceEngine } from './character-performance-engine.js';
import { ExpressionEngine } from './expression-engine.js';

export interface ActingInstruction {
  expressionDirective: string;
  performanceDirectives: PerformanceDirectives;
  gestures: string[];
  vocalPausesMs: number;
  lipSyncConfidence: number;
}

export class ActingEngine {
  private performanceEngine = new CharacterPerformanceEngine();
  private expressionEngine = new ExpressionEngine();

  generateActingDirectives(
    characterId: string,
    emotion: string,
    intensity: number,
    dialogue: string
  ): ActingInstruction {
    // Determine the expression prompt from ExpressionEngine
    const expressionDirective = this.expressionEngine.getExpression(emotion, intensity);

    // Determine performance details (breathing, gaze, posture, gesture)
    const perfDirectives = this.performanceEngine.determinePerformance(emotion, dialogue);

    // Map character-specific movements/acting gestures
    const gestures: string[] = [];
    let vocalPausesMs = 0;

    if (characterId === 'nova') {
      // NOVA: sonreír, sorprenderse, reflexionar, observar, emocionarse
      if (emotion.includes('joy') || emotion.includes('alegría') || emotion.includes('smile')) {
        gestures.push('slow warm cyan light wave expansion resembling a gentle smile');
      } else if (emotion.includes('surprise') || emotion.includes('sorpresa')) {
        gestures.push('sudden 120% bright halo flare radiating outward instantly');
      } else if (emotion.includes('reflect') || emotion.includes('contemplación') || emotion.includes('pensar')) {
        gestures.push('filaments looping in slow, mathematical orbital patterns');
        vocalPausesMs = 800; // reflective pauses
      } else if (emotion.includes('observe') || emotion.includes('descubrimiento')) {
        gestures.push('narrowing gold light streams projecting a focused scanning vector');
      } else {
        gestures.push('filaments pulsing gently in rhythmic cosmic harmony');
      }
    } else if (characterId === 'broom') {
      // 1. IRIS ASIMÉTRICOS & MICROREACCIONES (Apertura desigual de lentes)
      const leftEyeScale = emotion.includes('play') || emotion.includes('curiosity') ? 105 : 100;
      const rightEyeScale = emotion.includes('play') || emotion.includes('curiosity') ? 95 : 100;
      const asymmetryDirective = `Asymmetric iris scaling (Left lens: ${leftEyeScale}%, Right lens: ${rightEyeScale}%) creating a micro-misaligned curious gaze`;

      // 2. LED EMOTION SYSTEM (Mapeo cromático de chasis según emoción)
      let ledColor = 'cyan'; // Curiosidad / Normal
      if (emotion.includes('hope') || emotion.includes('esperanza') || emotion.includes('joy') || emotion.includes('alegría')) {
        ledColor = 'gold'; // Esperanza / Alegría
      } else if (emotion.includes('sad') || emotion.includes('tristeza') || emotion.includes('melancolía')) {
        ledColor = 'blue'; // Tristeza / Soledad
      } else if (emotion.includes('tenderness') || emotion.includes('ternura') || emotion.includes('love') || emotion.includes('amor')) {
        ledColor = 'amber'; // Ternura / Amistad
      } else if (emotion.includes('fear') || emotion.includes('miedo') || emotion.includes('danger')) {
        ledColor = 'purple'; // Miedo / Alerta
      }
      const ledDirective = `LED chassis lights glowing in emotional ${ledColor} tone`;

      // 3. HEAD INERTIA (Fases mecánicas secuenciales: anticipación, acción, reacción/amortiguación, reposo)
      const inertiaDirective = `Head movement following sequential inertia: [Frame 1-2: Anticipation roll -5°], [Frame 3-5: Action roll +15°], [Frame 6-8: Cushion bounce roll +12°], [Frame 9-10: Rest stabilization]`;

      // 4. REACTIVE ARMS (Brazos reactivos según acción principal)
      let armAction = 'arms resting symmetrically';
      if (dialogue || emotion.includes('curiosity') || emotion.includes('observe')) {
        armAction = 'arms reactively stretching forward 5cm to trace objects with micro-tremors (Reactive Arms)';
      } else if (emotion.includes('love') || emotion.includes('friendship') || emotion.includes('abrazar')) {
        armAction = 'arms wrapping dynamically in wide magnetic arc pose (Reactive Arms)';
      } else if (emotion.includes('fear') || emotion.includes('proteger') || emotion.includes('shield')) {
        armAction = 'arms raising defensively to cover the front face chasis (Reactive Arms)';
      } else {
        armAction = 'arms swaying gently in sync with treads motion speed (Reactive Arms)';
      }

      gestures.push(asymmetryDirective, ledDirective, inertiaDirective, armAction);

      if (emotion.includes('joy') || emotion.includes('alegría') || emotion.includes('laugh')) {
        gestures.push('rapid energetic bouncing motion, releasing tiny violet spark bursts');
      } else if (emotion.includes('awe') || emotion.includes('asombro') || emotion.includes('asombrarse')) {
        gestures.push('eye-points dilating to large circles of turquoise brightness');
      } else if (emotion.includes('play') || emotion.includes('curiosity')) {
        vocalPausesMs = 300;
      } else if (emotion.includes('sad') || emotion.includes('tristeza') || emotion.includes('entristecerse')) {
        vocalPausesMs = 600;
      } else if (emotion.includes('fear') || emotion.includes('miedo') || emotion.includes('tener miedo')) {
        vocalPausesMs = 450;
      }
    }

    return {
      expressionDirective,
      performanceDirectives: perfDirectives,
      gestures,
      vocalPausesMs,
      lipSyncConfidence: intensity > 8 ? 95 : 88
    };
  }
}
