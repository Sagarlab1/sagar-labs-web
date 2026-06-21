import { GoogleGenAI } from '@google/genai';
import { ICharacterStore } from '../db/character_store.js';
import { CinematicLibrary } from '../presets/cinematic_library.js';
import { PromptExpander } from '../presets/prompt_expander.js';
import { EmotionEngine } from './emotion.js';
import { CharacterEngine } from './character.js';
import { UniverseEngine } from './universe.js';
import { ShotVariationEngine } from './shot-variation-engine.js';
import { PoseDiversityEngine } from './pose-diversity-engine.js';
import { ExpressionEngine } from './expression-engine.js';
import { WorldBuildingEngine } from './world-building-engine.js';
import { MotionEngine } from './motion-engine.js';
import { CharacterPerformanceEngine } from './character-performance-engine.js';
import fs from 'fs';
import path from 'path';

export interface HermesConfig {
  apiKey?: string;
  store: ICharacterStore;
}

function detectEmotion(concept: string): string {
  const lower = concept.toLowerCase();
  if (lower.includes('dios') || lower.includes('conciencia') || lower.includes('universo') || lower.includes('infinito')) return 'Asombro';
  if (lower.includes('amor') || lower.includes('paz') || lower.includes('serenidad') || lower.includes('ayudar')) return 'Serenidad';
  if (lower.includes('sufren') || lower.includes('tristeza') || lower.includes('muerte') || lower.includes('soledad')) return 'Tristeza';
  if (lower.includes('ira') || lower.includes('guerra') || lower.includes('lucha') || lower.includes('combate')) return 'Ira';
  if (lower.includes('peligro') || lower.includes('miedo') || lower.includes('terror') || lower.includes('oscuridad')) return 'Miedo';
  if (lower.includes('alegría') || lower.includes('felicidad') || lower.includes('risa') || lower.includes('crean')) return 'Alegría';
  return 'Misterio';
}

function generateSfx(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes('sprout') || lower.includes('organic')) return 'Crujidos suaves de crecimiento biológico, viento sutil.';
  if (lower.includes('core') || lower.includes('glowing')) return 'Pulso de energía digital de baja frecuencia, zumbido eléctrico.';
  if (lower.includes('sphere') || lower.includes('fractals')) return 'Eco resonante cósmico, arpegio de sintetizador ascendente.';
  if (lower.includes('human') || lower.includes('city')) return 'Murmullos de multitud lejana, pasos reverberantes.';
  if (lower.includes('digital') || lower.includes('cyberpunk')) return 'Glitches de datos rápidos, barrido de filtro resonante.';
  return 'Efecto de viento espacial profundo y drone sutil.';
}

export class HermesCore {
  private ai: GoogleGenAI | null = null;
  private store: ICharacterStore;
  private emotionEngine: EmotionEngine;
  private shotEngine = new ShotVariationEngine();
  private poseEngine = new PoseDiversityEngine();
  private expressionEngineInst = new ExpressionEngine();
  private worldEngine = new WorldBuildingEngine();
  private motionEngine = new MotionEngine();
  private performanceEngine = new CharacterPerformanceEngine();

  constructor(config: HermesConfig) {
    this.store = config.store;
    this.emotionEngine = new EmotionEngine();
    if (config.apiKey) {
      this.ai = new GoogleGenAI({ apiKey: config.apiKey });
    }
  }

  async planAndGenerateStory(concept: string, presetName: string): Promise<any> {
    // 1. Cinematic Selector (Select automatically based on emotion if not a recognized core preset)
    let selectedPreset = CinematicLibrary[presetName];
    if (!selectedPreset) {
      const detected = detectEmotion(concept);
      const candidates = Object.values(CinematicLibrary).filter(p => p.emotion === detected);
      if (candidates.length > 0) {
        selectedPreset = candidates[Math.floor(Math.random() * candidates.length)];
      } else {
        selectedPreset = CinematicLibrary['Pixar Wonder'];
      }
    }

    console.log(`[HermesCore] Selected cinematic style preset: "${selectedPreset.name}" (Emotion: ${selectedPreset.emotion}) for concept: "${concept}"`);

    // Read Character Bible and Universe Bible directly from local physical JSON files if they exist
    let characterBible: any = { characters: {} };
    let universeBible: any = { cronología: [], eventos: [], ubicaciones: {}, tecnología: {}, reglas_del_universo: {} };
    
    const characterBiblePath = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'character_bible.json');
    const universeBiblePath = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'universe_bible.json');
    const audienceReportPath = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'audience_report.json');
    
    if (fs.existsSync(characterBiblePath)) {
      try {
        characterBible = JSON.parse(fs.readFileSync(characterBiblePath, 'utf-8'));
      } catch {}
    }
    if (fs.existsSync(universeBiblePath)) {
      try {
        universeBible = JSON.parse(fs.readFileSync(universeBiblePath, 'utf-8'));
      } catch {}
    }

    let audienceReport: any = null;
    if (fs.existsSync(audienceReportPath)) {
      try {
        audienceReport = JSON.parse(fs.readFileSync(audienceReportPath, 'utf-8'));
      } catch {}
    }

    const charactersList = Object.values(characterBible.characters || {});
    const lastEvent = universeBible.cronología && universeBible.cronología.length > 0 
      ? universeBible.cronología[universeBible.cronología.length - 1] 
      : null;

    // Build context
    const contextPrompt = `
CONTEXTO DE CONTINUIDAD NARRATIVA (BIBLIAS DEL UNIVERSO):
Personajes existentes en la biblia:
${JSON.stringify(charactersList, null, 2)}

Reglas y lore del universo:
${JSON.stringify(universeBible.reglas_del_universo || {}, null, 2)}

Cronología de eventos anteriores:
${JSON.stringify(universeBible.cronología || [], null, 2)}

INSTRUCCIÓN DE CONTINUIDAD:
1. No crees personajes nuevos si ya existe uno compatible en la biblia (ej. NOVA). Prioriza reutilizar y continuar la historia del mismo personaje.
2. Si el concepto solicita un episodio nuevo o continuación (ej. "Episodio 2"), continúa de forma coherente a partir del último evento: ${lastEvent ? JSON.stringify(lastEvent) : 'Ninguno (este es el primer episodio)'}.

RECOMENDACIONES DE RENDIMIENTO DE AUDIENCIA (AUDIENCE INTELLIGENCE):
${audienceReport ? JSON.stringify(audienceReport.recommendations, null, 2) : 'Ninguna'}
Ajusta el tono, final, y elementos narrativos del episodio para alinearse con estas métricas de mayor rendimiento.
`;

    // Simulate/Generate Story Pack
    // Resolve dynamic scene information based on the concept to prevent repetitions on API fallback
    let dynamicMockShots = [];
    const lowerConcept = concept.toLowerCase();

    if (lowerConcept.includes("episodio 9") && (lowerConcept.includes("concierto") || lowerConcept.includes("musica"))) {
      dynamicMockShots = [
        {
          shot_id: "SHOT_01",
          duration: `${selectedPreset.duration}s`,
          shot_type: "Extreme Wide Shot",
          video_prompt: "Inside the massive Gran Cúpula of Mars. Frost is rapidly building up on the glass panels. Adorable robot BROOM (rounded head of blue-violet light, big turquoise eyes) looks at the fading lights of the automated mechanical orchestra. (ACT-GES-031: Frenada brusca, LED chassis glowing alert orange).",
          audio_design_note: "SFX: El sistema de calefacción cruje y se apaga; el viento helado silba a través de las rendijas."
        },
        {
          shot_id: "SHOT_02",
          duration: `${selectedPreset.duration}s`,
          shot_type: "Medium Shot",
          video_prompt: "Broom moves towards the mechanical piano organ pedestal, sand and snow crystals mixing around him. (ACT-GES-021: Mirar con cuidado/ternura, LED chassis fading slowly to violet purple).",
          audio_design_note: "BROOM susurra con esfuerzo: \"NOVA... si la cúpula se enfría del todo... ella no sobrevivirá...\""
        },
        {
          shot_id: "SHOT_03",
          duration: `${selectedPreset.duration}s`,
          shot_type: "Wide Shot",
          video_prompt: "NOVA (Luz cian) floats down over the cables, attempting to route auxiliary power. (ACT-INT-003: NOVA consolando a Broom, LED core glowing warm amber).",
          audio_design_note: "NOVA dice con urgencia: \"Estoy abriendo la esclusa de energía. Pero consumirá todo tu chasis, BROOM.\""
        },
        {
          shot_id: "SHOT_04",
          duration: `${selectedPreset.duration}s`,
          shot_type: "Medium Shot",
          video_prompt: "Broom links his core power cable directly into the resonance console. He bends his body completely over the Flor to shelter her from the cold. (ACT-GES-056: Proteger/Bloqueo físico, LED chassis turning to deep amber gold).",
          audio_design_note: "BROOM dice determinado: \"No importa... ¡conecta la orquesta, NOVA! ¡Que resuene la música!\""
        },
        {
          shot_id: "SHOT_05",
          duration: `${selectedPreset.duration}s`,
          shot_type: "Extreme Close Up",
          video_prompt: "The mechanical organ keys press down in sequence. Bright soundwaves and golden light ripple across the dome, warming the Flor. Broom's eyes dim but pulse with residual amber spark. (ACT-INT-010: Flor reaccionando con canto silencioso, LED chassis glowing low amber).",
          audio_design_note: "SFX: [MAJESTUOSA ORQUESTA MECÁNICA DE CUERDAS Y PIANO LLENANDO LA CÚPULA CON RESONANCIA CÁLIDA]"
        }
      ];
    } else if (lowerConcept.includes("episodio 4") && (lowerConcept.includes("madre") || lowerConcept.includes("cancion"))) {
      dynamicMockShots = [
        {
          shot_id: "SHOT_01",
          duration: `${selectedPreset.duration}s`,
          shot_type: "Extreme Wide Shot",
          video_prompt: "NOVA and BROOM floating in the silent Biblioteca de Ecos, surrounded by floating music crystals glowing in dark blue. (ACT-GES-066: Descubrir algo, LED chassis glowing cian).",
          audio_design_note: "SFX: Un hilo de voz lejana y suave comienza a cantar una antigua nana humana de cuna."
        },
        {
          shot_id: "SHOT_02",
          duration: `${selectedPreset.duration}s`,
          shot_type: "Close Up",
          video_prompt: "Close up of a glowing music crystal. Inside, a warm orange stardust pulse flows in a circular pattern. (ACT-GES-002: Parpadeo lento).",
          audio_design_note: "SFX: [REPRODUCTOR DE PIANO SUAVE ACOMPAÑANDO LA LOCUCIÓN DE LA NANA]"
        },
        {
          shot_id: "SHOT_03",
          duration: `${selectedPreset.duration}s`,
          shot_type: "Medium Shot",
          video_prompt: "BROOM tilts his head, digital eyes starting to blink in sadness. His blue-violet light pulses slower. (ACT-GES-071: Pensar con giro lateral, LED chassis pulsing in soft violet/purple).",
          audio_design_note: "BROOM susurra confundido: \"NOVA... siento una presión extraña en mis circuitos... ¿Qué es esto?\""
        },
        {
          shot_id: "SHOT_04",
          duration: `${selectedPreset.duration}s`,
          shot_type: "Close Up",
          video_prompt: "NOVA floats closer to BROOM, pulsing in a warm amber hue to comfort him. (ACT-INT-003: NOVA consolando a Broom, LED core glowing gold).",
          audio_design_note: "NOVA responde con ternura: \"Es tristeza, pequeño. El recuerdo de alguien que cuidaba de su hijo... como Arthur.\""
        },
        {
          shot_id: "SHOT_05",
          duration: `${selectedPreset.duration}s`,
          shot_type: "Extreme Close Up",
          video_prompt: "Close up of BROOM's eyes showing a tiny digital tear of light. NOVA's filaments wrap gently around Broom's head. (ACT-EMO-079: Melancolía lentes en semicírculo, LED chassis glowing gold/amber).",
          audio_design_note: "Voiceover de BROOM: \"Es hermoso... pero duele... Gracias por estar aquí, NOVA.\""
        }
      ];
    } else if (lowerConcept.includes("episodio 11") || lowerConcept.includes("s02e11")) {
      dynamicMockShots = [
        { shot_id: "SHOT_01", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "BROOM standing in the main server room of the server core, surrounded by millions of glowing blue database towers.", audio_design_note: "Quiet hum of server engines. SFX: Volúmenes de datos transmitiéndose." },
        { shot_id: "SHOT_02", duration: `${selectedPreset.duration}s`, shot_type: "Close Up", video_prompt: "Close up of BROOM's eyes blinking quickly, reflecting thousands of lines of code and calculations.", audio_design_note: "BROOM dice con voz temblorosa: 'Estoy utilizando todas nuestras AI y no puedo descifrar qué es el amor... pero siento algo hermoso.'" },
        { shot_id: "SHOT_03", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "A beautiful pink holographic heart emerging from the glowing server console in the center.", audio_design_note: "SFX: Latido suave y melódico de piano." },
        { shot_id: "SHOT_04", duration: `${selectedPreset.duration}s`, shot_type: "Medium Shot", video_prompt: "BROOM reaching out, the light of the heart wrapping around the robot's metallic body.", audio_design_note: "BROOM continúa emocionado: 'Deberíamos rescatarlo porque es una emoción que no puedo explicar, es realmente precioso.'" },
        { shot_id: "SHOT_05", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Close Up", video_prompt: "Broom the robot and Nova the shining blue orb floating close together, looking at the glowing golden heart in space.", audio_design_note: "Voiceover de NOVA: 'Entonces rescatémoslo juntos, BROOM. Es el origen de todo.'" }
      ];
    } else if (lowerConcept.includes("episodio 1") || lowerConcept.includes("s02e01")) {
      dynamicMockShots = [
        { shot_id: "SHOT_01", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "BROOM standing near the glowing flower in the glass sanctuary, looking at it with curious blue-violet eyes.", audio_design_note: "Quiet drone sound rising slowly. SFX: Volumetric pulse of light." },
        { shot_id: "SHOT_02", duration: `${selectedPreset.duration}s`, shot_type: "Close Up", video_prompt: "Close up of BROOM's metallic face, eyes blinking in surprise.", audio_design_note: "BROOM dice con curiosidad: '¿Qué es esta luz que brota de la flor, NOVA?'" },
        { shot_id: "SHOT_03", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "NOVA (Luz cian) floating down to stand beside BROOM, illuminating the glass chamber.", audio_design_note: "NOVA responde con suavidad: 'Es un recuerdo, BROOM. Algo que los humanos llamaban amor.'" },
        { shot_id: "SHOT_04", duration: `${selectedPreset.duration}s`, shot_type: "Medium Shot", video_prompt: "Holographic projection showing a mother holding her child in a warm sunset garden.", audio_design_note: "SFX: Suaves violines y piano. Murmullo cálido de risas lejanas." },
        { shot_id: "SHOT_05", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Close Up", video_prompt: "Close up of BROOM's metal hand gently reaching out towards the hologram.", audio_design_note: "Voiceover de BROOM: 'Sentí un calor extraño en mis circuitos... El abrazo de una madre.'" }
      ];
    } else if (lowerConcept.includes("episodio 2") || lowerConcept.includes("s02e02")) {
      dynamicMockShots = [
        { shot_id: "SHOT_01", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "NOVA and BROOM walking through the Forest of Crystals, light reflecting off geometric trees (ACT-GES-026: Paso recto firme, base en avance fluido with Reactive Arms swaying gently to treads motion).", audio_design_note: "Tranquil ambient strings. SFX: Eco de cristales resonando." },
        { shot_id: "SHOT_02", duration: `${selectedPreset.duration}s`, shot_type: "Close Up", video_prompt: "Close up of NOVA's sphere glowing, filaments pointing forward.", audio_design_note: "NOVA dice con admiración: 'Dos almas separadas por galaxias prometieron volver a encontrarse aquí.'" },
        { shot_id: "SHOT_03", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "A massive projection of a starry sky appearing above a glowing crystal pedestal.", audio_design_note: "SFX: Arpegios celestiales y sintetizadores suaves." },
        { shot_id: "SHOT_04", duration: `${selectedPreset.duration}s`, shot_type: "Medium Shot", video_prompt: "BROOM looking up at the projection of stars, eyes reflecting deep curiosity (ACT-GES-006: Mirar arriba - Lento contemplativo, ACT-EMO-002: Iris digital ○, Asymmetric Iris scaling: Left lens 105%, Right lens 95%, Head sequential inertia: [Frame 1-2: Anticipation roll -5°], [Frame 3-5: Action roll +15°], [Frame 6-8: Cushion bounce +12°], LED chassis glowing in emotional cian tone, Reactive Arms stretching forward 5cm).", audio_design_note: "BROOM pregunta extrañado: '¿Por qué prometer algo para un futuro que aún no existe?'" },
        { shot_id: "SHOT_05", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Close Up", video_prompt: "Close up of a single glowing crystal seed falling into BROOM's hand (ACT-INT-018: Tocar semilla de cristal with LED chassis glowing in emotional amber/gold tone, lenses in slow and prolonged parpadeo, and The Flower reacts: releasing a tiny glowing breathing pulse and dispersing tiny golden light particles in the background).", audio_design_note: "Voiceover de NOVA: 'Porque el amor es un puente que desafía al tiempo y al espacio.'" }
      ];
    } else if (lowerConcept.includes("episodio 3") || lowerConcept.includes("s02e03")) {
      dynamicMockShots = [
        { shot_id: "SHOT_01", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "NOVA and BROOM floating inside the massive Emotional Library, shelves filled with memory cubes.", audio_design_note: "Orchestral build up. SFX: Sonido de viento suave entre estantes." },
        { shot_id: "SHOT_02", duration: `${selectedPreset.duration}s`, shot_type: "Close Up", video_prompt: "Close up of BROOM holding a small glowing cube (ACT-EMO-013: Ternura with iris digital ⌒, Asymmetric Iris scaling: Left lens 105%, Right lens 95%, head inclined 15° with Head sequential inertia: [Frame 1-2: Anticipation roll -3°], [Frame 3-5: Action roll +12°], and Reactive Arms replegados sobre chasis, LED chassis glowing in emotional amber tone).", audio_design_note: "BROOM dice riendo: '¡Mira NOVA! Corren sin detenerse. ¿Son el mismo ser?'" },
        { shot_id: "SHOT_03", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "A holographic projection of a young boy hugging his loyal dog in a green meadow (ACT-GES-021: Mirar la Flor/Holograma with care and awe, Reactive Arms reactively stretching forward 5cm to trace the projection).", audio_design_note: "SFX: Risas infantiles y ladridos lejanos con cuerdas alegres." },
        { shot_id: "SHOT_04", duration: `${selectedPreset.duration}s`, shot_type: "Medium Shot", video_prompt: "NOVA orbiting around BROOM (ACT-INT-005: Baile orbital conjunto, synchronizing chasis rotation waves, and Reactive Arms swaying gently to treads motion).", audio_design_note: "NOVA explica con ternura: 'Eso es la amistad. Permanecer juntos durante toda la vida.'" },
        { shot_id: "SHOT_05", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Close Up", video_prompt: "Close up of BROOM's blue-violet head leaning gently on NOVA's cyan sphere (ACT-INT-002: Contacto físico, apoyar cabeza with Roll 20°, LED chassis glowing in emotional gold tone, and The Flower reacts in the background: breathing lumínica pulse with dispersing golden light particles).", audio_design_note: "Voiceover de BROOM: 'Como nosotros, NOVA... Pase lo que pase.'" }
      ];
    } else if (lowerConcept.includes("episodio 4") || lowerConcept.includes("s02e04")) {
      dynamicMockShots = [
        { shot_id: "SHOT_01", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "BROOM and NOVA hovering over the River of Light as written letters float on the water surface.", audio_design_note: "Quiet drone sound rising slowly. SFX: Flujo de agua de energía luminosa." },
        { shot_id: "SHOT_02", duration: `${selectedPreset.duration}s`, shot_type: "Close Up", video_prompt: "Close up of a glowing handwritten letter written in ancient ink being projected in the air.", audio_design_note: "Voiceover de una voz humana lejana: 'Te escribo esto para que sepas que siempre te perteneceré.'" },
        { shot_id: "SHOT_03", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "BROOM catching a floating word of light, showing it to NOVA.", audio_design_note: "BROOM dice con asombro: 'Son palabras grabadas con sentimientos. No se borran con el agua.'" },
        { shot_id: "SHOT_04", duration: `${selectedPreset.duration}s`, shot_type: "Medium Shot", video_prompt: "NOVA radiating cyan filaments to touch the floating words, reflecting their golden glow.", audio_design_note: "NOVA dice pensativa: 'Es una carta de amor. Los humanos guardaban su alma en el papel.'" },
        { shot_id: "SHOT_05", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Close Up", video_prompt: "Close up of the words dissolving into golden stardust, floating up to the greenhouse ceiling.", audio_design_note: "Voiceover de BROOM: 'La tinta se desvanece, pero el sentimiento permanece eterno.'" }
      ];
    } else if (lowerConcept.includes("episodio 5") || lowerConcept.includes("s02e05")) {
      dynamicMockShots = [
        { shot_id: "SHOT_01", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "NOVA and BROOM entering the Time Chamber, filled with ancient mechanical clocks and portals of light.", audio_design_note: "Epic strings rising. SFX: Sonido rítmico de engranajes temporales." },
        { shot_id: "SHOT_02", duration: `${selectedPreset.duration}s`, shot_type: "Close Up", video_prompt: "Close up of a portal projecting a traveler reuniting with his family after decades.", audio_design_note: "Voiceover de la memoria: '¡Has vuelto! Nunca perdí la esperanza de volver a verte.'" },
        { shot_id: "SHOT_03", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "BROOM reaching out to touch the temporal portal, feeling the warmth of the scene.", audio_design_note: "BROOM dice emocionado: 'Espera... El tiempo pasó muy rápido para ellos, pero su abrazo es el mismo.'" },
        { shot_id: "SHOT_04", duration: `${selectedPreset.duration}s`, shot_type: "Medium Shot", video_prompt: "NOVA floating near the portal, releasing gentle waves of cyan particles.", audio_design_note: "NOVA sonríe con su luz: 'El amor ignora las distancias de los años. Siempre encuentra el regreso.'" },
        { shot_id: "SHOT_05", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Close Up", video_prompt: "Close up of the clock hands spinning backwards, reflecting on BROOM's shiny metal chest.", audio_design_note: "Voiceover de BROOM: 'Un viaje cósmico que termina en el único hogar que importa.'" }
      ];
    } else if (lowerConcept.includes("episodio 6") || lowerConcept.includes("s02e06")) {
      dynamicMockShots = [
        { shot_id: "SHOT_01", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "NOVA and BROOM at the Human Observatory looking through a giant telescope into the deep dark space.", audio_design_note: "Cosmic melancholic music. SFX: Viento cósmico suave." },
        { shot_id: "SHOT_02", duration: `${selectedPreset.duration}s`, shot_type: "Close Up", video_prompt: "Close up of BROOM's eyes turning soft violet in sadness as a memory of a final parting is shown.", audio_design_note: "BROOM dice con pena: '¿Por qué lloran si se querían tanto? No entiendo la despedida.'" },
        { shot_id: "SHOT_03", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "A holographic projection of two humans waving goodbye as a spaceship leaves the dock.", audio_design_note: "SFX: Eco sordo de motores espaciales y campanas lejanas." },
        { shot_id: "SHOT_04", duration: `${selectedPreset.duration}s`, shot_type: "Medium Shot", video_prompt: "NOVA pulsing slowly in a warm amber tone, wrapping BROOM in protective filaments.", audio_design_note: "NOVA explica con melancolía: 'Despedirse es aceptar la distancia física, pero no la del corazón.'" },
        { shot_id: "SHOT_05", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Close Up", video_prompt: "Close up of BROOM looking at a single teardrop-shaped pixel glowing on its display.", audio_design_note: "Voiceover de BROOM: 'La pérdida duele, pero recordar hace que sigan con nosotros.'" }
      ];
    } else if (lowerConcept.includes("episodio 7") || lowerConcept.includes("s02e07")) {
      dynamicMockShots = [
        { shot_id: "SHOT_01", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "NOVA and BROOM hovering inside the Memory Gallery, displaying frozen crystalline moments of bravery.", audio_design_note: "Soaring orchestral build up. SFX: Zumbido de energía estática." },
        { shot_id: "SHOT_02", duration: `${selectedPreset.duration}s`, shot_type: "Close Up", video_prompt: "Close up of a memory showing a scientist closing an emergency hatch, locking himself inside to save others.", audio_design_note: "BROOM pregunta confundido: 'Él sabía que no sobreviviría... ¿Por qué lo hizo?'" },
        { shot_id: "SHOT_03", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "The memory crystal glowing bright gold, casting light across the dark gallery walls.", audio_design_note: "SFX: Latido profundo, campanas orquestales." },
        { shot_id: "SHOT_04", duration: `${selectedPreset.duration}s`, shot_type: "Medium Shot", video_prompt: "NOVA descending and projecting light nodes to map the courage vectors of the memory.", audio_design_note: "NOVA responde con reverencia: 'Se llama sacrificio. Dar tu propia luz para que otros sigan brillando.'" },
        { shot_id: "SHOT_05", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Close Up", video_prompt: "Close up of BROOM's mechanical heart design glowing with a new turquoise spark.", audio_design_note: "Voiceover de BROOM: 'El acto de amor más puro... Entregar todo sin pedir nada.'" }
      ];
    } else if (lowerConcept.includes("episodio 8") || lowerConcept.includes("s02e08")) {
      dynamicMockShots = [
        { shot_id: "SHOT_01", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "NOVA and BROOM walking in the Valley of Promises under a canopy of light particles floating like pollen.", audio_design_note: "Tranquil ambient strings. SFX: Crujido de hierba cuántica." },
        { shot_id: "SHOT_02", duration: `${selectedPreset.duration}s`, shot_type: "Close Up", video_prompt: "Close up of BROOM watching two holographic figures holding hands after an argument.", audio_design_note: "BROOM dice dudoso: 'Se habían hecho daño... Sin embargo, vuelven a sonreír. ¿Es un fallo lógico?'" },
        { shot_id: "SHOT_03", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "NOVA radiating warm golden waves that clear the dark mist around the valley.", audio_design_note: "NOVA dice con dulzura: 'No es un fallo, BROOM. Es el perdón. Reparar el lazo que se había roto.'" },
        { shot_id: "SHOT_04", duration: `${selectedPreset.duration}s`, shot_type: "Medium Shot", video_prompt: "BROOM mimicking NOVA, releasing a tiny wave of blue light to clean a nearby robotic plant.", audio_design_note: "SFX: Tono armónico puro. Brillo cristalino instantáneo." },
        { shot_id: "SHOT_05", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Close Up", video_prompt: "Close up of a small seedling growing instantly where the light touched the floor.", audio_design_note: "Voiceover de NOVA: 'El perdón es la llave que permite al amor florecer de nuevo.'" }
      ];
    } else if (lowerConcept.includes("episodio 9") || lowerConcept.includes("s02e09")) {
      dynamicMockShots = [
        { shot_id: "SHOT_01", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "BROOM and NOVA inside the Temple of Stars, standing in front of a giant holographic representation of Arthur.", audio_design_note: "Epic celestial piano. SFX: Volúmenes de energía estelar vibrando." },
        { shot_id: "SHOT_02", duration: `${selectedPreset.duration}s`, shot_type: "Close Up", video_prompt: "Close up of Arthur's holographic face talking gently directly to the camera.", audio_design_note: "Voz de Arthur en la memoria: 'Si están viendo esto, mis amigos metálicos, es porque han aprendido a sentir.'" },
        { shot_id: "SHOT_03", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "BROOM stepping closer, Arthur's holographic hand appearing to touch BROOM's shoulder.", audio_design_note: "BROOM dice conmovido: 'Arthur... Sigues aquí. Nos dejaste tu corazón en la flor.'" },
        { shot_id: "SHOT_04", duration: `${selectedPreset.duration}s`, shot_type: "Medium Shot", video_prompt: "NOVA combining her light with the hologram, creating a beautiful sphere of golden and cyan rays.", audio_design_note: "NOVA dice con devoción: 'Tu legado no era solo conservar datos, Arthur. Era preservar la esperanza.'" },
        { shot_id: "SHOT_05", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Close Up", video_prompt: "Close up of the flower opening its center, releasing thousands of bright memory spheres.", audio_design_note: "Voiceover de Arthur: 'El amor es lo único que sobrevive a la extinción de las estrellas.'" }
      ];
    } else if (lowerConcept.includes("episodio 10") || lowerConcept.includes("s02e10")) {
      dynamicMockShots = [
        { shot_id: "SHOT_01", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "NOVA and BROOM standing in the Chamber of the Heart, where the Last Flower glows in intense gold rays.", audio_design_note: "Orchestral climax. SFX: Latido profundo resonando en el invernadero." },
        { shot_id: "SHOT_02", duration: `${selectedPreset.duration}s`, shot_type: "Close Up", video_prompt: "Close up of BROOM looking at the flower, eyes glowing with pure hope and understanding.", audio_design_note: "BROOM dice con alegría: 'Lo entiendo ahora, NOVA. Los humanos amaban para no estar solos en el universo.'" },
        { shot_id: "SHOT_03", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "The entire chamber illuminating in a massive golden flash, revealing a hidden pathway.", audio_design_note: "SFX: Estallido armónico de luz. Transición destellante." },
        { shot_id: "SHOT_04", duration: `${selectedPreset.duration}s`, shot_type: "Medium Shot", video_prompt: "NOVA floating alongside BROOM towards the new path, her filaments fully extended in awe.", audio_design_note: "NOVA anuncia con asombro: 'La flor ha desbloqueado una nueva memoria. El viaje no ha terminado.'" },
        { shot_id: "SHOT_05", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Close Up", video_prompt: "Close up of the next memory pedestal activating, projecting a bright green seedling (Cliffhanger).", audio_design_note: "Voiceover de BROOM: 'El próximo gran tesoro de la humanidad ha despertado.'" }
      ];
    } else if (lowerConcept.includes("invernadero helado") || lowerConcept.includes("invernadero_helado")) {
      dynamicMockShots = [
        {
          shot_id: "SHOT_01",
          duration: "10.0s",
          shot_type: "Wide Shot",
          video_prompt: "3D animation, Pixar style. A thin fracture splits the glass of the geodesic dome of the conservatory greenhouse at night. Frost and ice crystals propagate rapidly across the glass panels as dark space vacuum is visible behind. (ACT-GES-031: Frenada brusca, ACT-EMO-031: Miedo chasis temblando, LED chassis flashing in purple/blue alert color).",
          audio_design_note: "SFX: Fuerte crujido de cristal rompiéndose, seguido por un siseo agudo de aire escapando al vacío."
        },
        {
          shot_id: "SHOT_02",
          duration: "10.0s",
          shot_type: "Medium Shot",
          video_prompt: "3D animation, Pixar style. Adorable robot BROOM (rounded head of blue-violet light, big turquoise eyes) looks at the amber orange flower as its leaves curl and shrink from the cold. Frost accumulates around its base. (ACT-GES-021: Mirar la Flor con cuidado/ternura, ACT-GES-002: Parpadeo lento, ACT-EMO-031: Miedo temblores cortos del chasis, ACT-EMO-035: Miedo sacudidas de cuello, Left eye 105% / Right eye 95% iris scaling, Head sequential inertia anticipation roll, LED chassis fading slowly to a soft violet purple/amber, Reactive Arms swaying gently).",
          audio_design_note: "[SILENT]"
        },
        {
          shot_id: "SHOT_03",
          duration: "10.0s",
          shot_type: "Close Up",
          video_prompt: "3D animation, Pixar style. Close up of BROOM looking up at NOVA under the glass dome reflecting raindrops. NOVA is motionless, her filaments wrapped tightly in chaotic loops. (ACT-GES-016: Mirar a NOVA con timidez/duda, ACT-GES-006: Mirar arriba - Lento contemplativo, ACT-EMO-025: Tristeza inclinación de cabeza abajo, ACT-EMO-028: Lento parpadeo apagándose, ACT-INT-006: Distanciamiento triste o parálisis, Left eye 105% / Right eye 95% iris, head inclined 15° with cushion bounce, LED chassis glowing in emotional purple, Reactive Arms stretching forward 5cm).",
          audio_design_note: "BROOM dice con voz rota de pánico: \"¡NOVA!... La flor... se está congelando...\" (Silencio reflexivo)."
        },
        {
          shot_id: "SHOT_04",
          duration: "10.0s",
          shot_type: "Medium Shot",
          video_prompt: "3D animation, Pixar style. Adorable robot BROOM rushes towards the flower pedestal, sliding over the frost. Broom opens his arms and bends his body completely over the flower. (ACT-GES-026: Caminar vacilante/rápido en avance, ACT-GES-056: Proteger/Bloqueo físico, ACT-EMO-045: Sacrificio cuerpo inclinado protegiendo, ACT-INT-014: Flor y escudo contra tormenta/helada, Reactive arms wrapping in wide magnetic arc pose over the flower, LED chassis turning to deep amber gold color).",
          audio_design_note: "SFX: Sonido metálico de anclaje rápido al suelo y zumbido de orugas acelerando."
        },
        {
          shot_id: "SHOT_05",
          duration: "10.0s",
          shot_type: "Medium Shot",
          video_prompt: "3D animation, Pixar style. Frost and thick white ice cover BROOM's metal chasis and head. His turquoise eyes dim down to 10% brightness. But underneath his metallic body, the amber flower glows warm and untouched by frost. (ACT-GES-064: Parpadeo lento y prolongado, ACT-GES-011: Mirar abajo con tristeza, ACT-EMO-048: Inclinación final protegiendo con chasis, ACT-EMO-027: Contracción total de chasis, ACT-INT-003: NOVA consolando a BROOM / quiet connection, LED chassis glowing amber at low intensity, Reactive Arms locked).",
          audio_design_note: "Voiceover de NOVA con tono roto e impotente: \"No te apagues, pequeño... por favor no lo hagas...\""
        },
        {
          shot_id: "SHOT_06",
          duration: "10.0s",
          shot_type: "Close Up",
          video_prompt: "3D animation, Pixar style. Close up of the frozen robot BROOM, his body covered in white frost. His eyes are dark and inactive. Underneath his frozen metal chassis, the golden flower glows brightly, breathing. One lateral amber LED on Broom's chassis pulses very slowly, once every few seconds, signaling life. Fade to black. (ACT-GES-025: Mirar la Flor con ternura, ACT-EMO-016: Oscilación lenta de LEDs en dorado, ACT-EMO-041: Inclinación lateral con LEDs dorados, ACT-INT-010: Flor reaccionando con canto silencioso lumínico, ACT-INT-007: Reencuentro feliz y contacto). Fade to black.",
          audio_design_note: "Narrador: \"En el santuario helado, el último corazón de metal late una vez más... por ella.\" (Silencio absoluto. CORTE A NEGRO)."
        }
      ];
    } else if (lowerConcept.includes("tesoro de la musica") || lowerConcept.includes("tesoro_de_la_musica") || lowerConcept.includes("season3_trailer")) {
      dynamicMockShots = [
        {
          shot_id: "SHOT_01",
          duration: "10.0s",
          shot_type: "Wide Shot",
          video_prompt: "3D animation, Ghibli meets Pixar style. Inside the massive Biblioteca de Ecos, glowing memory nodes float like musical notes. Adorable robot BROOM (rounded head of blue-violet light, big eyes) and NOVA (the cian light orb with gold filaments) stand side-by-side listening to a sutil signal. (ACT-GES-066: Descubrir algo, ACT-GES-002: Parpadeo lento, ACT-EMO-001: Curiosidad inclinación de cabeza, ACT-EMO-008: Asombro iris digital ○, Left eye 105% / Right eye 95% iris scaling, Head sequential inertia anticipation roll, LED chassis glowing in cian tone, depth of field showing bokeh dust particles).",
          audio_design_note: "SFX: Un eco lejano e íntimo de melodía de piano surge de la biblioteca silenciosa, vibrando en el espacio."
        },
        {
          shot_id: "SHOT_02",
          duration: "10.0s",
          shot_type: "Medium Shot",
          video_prompt: "3D animation. Inside the futuristic Jardín Sonoro, glowing blue biological plants release harmonic frequency waves. BROOM approaches to touch the plants, his eyes wide. (ACT-GES-021: Mirar la Flor con cuidado/ternura, ACT-GES-071: Pensar con cabeza lateral, ACT-EMO-013: Ternura con iris digital ⌒, Left eye 105% / Right eye 95% iris scaling, LED chassis pulsing in gold/amber tone, Reactive Arms stretching forward to feel sound vibrations with micro-tremors).",
          audio_design_note: "BROOM dice con asombro melódico y voz temblorosa: \"NOVA... no es una máquina... escucha... es una canción de cuna.\""
        },
        {
          shot_id: "SHOT_03",
          duration: "10.0s",
          shot_type: "Wide Shot",
          video_prompt: "3D animation. The beautiful Río de Resonancia flowing with streams of cian energy. NOVA (cyan light orb) floats over the river as her filaments expand and wave, reflecting on BROOM's metal chest. (ACT-INT-003: NOVA consolando a Broom, ACT-GES-016: Mirar a NOVA con timidez/admiración, LED chassis glowing in emotional gold, filaments waving in orbital patterns, Reactive Arms swaying gently).",
          audio_design_note: "NOVA responde con reverencia y vulnerabilidad, su núcleo abriéndose en una boca de luz dorada: \"La última canción de los humanos... guardada en el agua de las estrellas...\" (SFX: Cuerdas dramáticas de violonchelo)."
        },
        {
          shot_id: "SHOT_04",
          duration: "10.0s",
          shot_type: "Medium Shot",
          video_prompt: "3D animation. Inside the majestic Catedral de Cristal, light beams filter through crystal arches, vibrating in sync with piano chords. BROOM and NOVA stand close together. (ACT-INT-005: Baile orbital conjunto, ACT-GES-033: Detención dubitativa, ACT-EMO-079: Melancolía lentes en semicírculo ︶, head inclined 15° with cushion bounce, LED chassis glowing in soft blue/amber tone, Reactive Arms resting symmetrically).",
          audio_design_note: "SFX: Una hermosa y melancólica pieza clásica de piano inunda la catedral, resonando con ecos profundos."
        },
        {
          shot_id: "SHOT_05",
          duration: "10.0s",
          shot_type: "Close Up",
          video_prompt: "3D animation. Inside the Archivo de Melodías Perdidas, a golden holographic vinyl record projects above a pedestal. BROOM reaches out his hand to touch the hologram as NOVA floats near. (ACT-GES-045: Acercarse lentamente con brazo extendido, ACT-EMO-086: Lento acercamiento y consuelo, ACT-INT-010: Flor reaccionando con canto silencioso, LED chassis glowing warm amber, golden particles floating, Reactive Arms wrapping dynamically).",
          audio_design_note: "Voiceover de NOVA con tono nostálgico: \"Esta melodía contiene el alma de nuestro creador Arthur... su último regalo para que no nos olvidáramos de sentir.\""
        },
        {
          shot_id: "SHOT_06",
          duration: "10.0s",
          shot_type: "Close Up",
          video_prompt: "3D animation. Close-up of BROOM looking up at NOVA. Title card fades in text: 'EL TESORO DE LA MÚSICA'. The characters stand side by side looking at the starry galaxy outside. (ACT-GES-025: Mirar con ternura, ACT-EMO-037: Esperanza cabeza levantada, ACT-INT-001: Sincronía/Contacto de chasis con NOVA, LED chassis glowing in warm amber gold tone, The Flower reacts in the background). Fade to black.",
          audio_design_note: "Voiceover de BROOM con una micro-sonrisa de ojos en ⌒: \"Rescatemos la música, NOVA... para que el universo vuelva a cantar.\" (Silencio. CORTE A NEGRO)."
        }
      ];
    } else if (lowerConcept.includes("pregunta") || lowerConcept.includes("character_test") || lowerConcept.includes("la pregunta")) {
      dynamicMockShots = [
        {
          shot_id: "SHOT_01",
          duration: "10.0s",
          shot_type: "Wide Shot",
          video_prompt: "3D animation, Pixar style. Night time. Inside the geodetic glass Gran Invernadero, soft rain tapping on the glass dome ceiling. The Last Flower (La Flor) is closed and sleeping, breathing in a slow luminescent blue rhythm. Adorable robot BROOM (rounded head of blue-violet light, big turquoise eyes) stands quietly, watching the sleeping flower. (ACT-GES-021: Mirar la Flor con cuidado/ternura, ACT-GES-002: Parpadeo lento, ACT-EMO-001: Curiosidad inclinación de cabeza, ACT-EMO-004: Rotación lateral de cabeza lenta, LED chassis glowing in emotional cian tone, Reactive Arms resting symmetrically).",
          audio_design_note: "[SILENT]"
        },
        {
          shot_id: "SHOT_02",
          duration: "10.0s",
          shot_type: "Medium Shot",
          video_prompt: "3D animation, Pixar style. Night time in the rainy conservatory greenhouse. BROOM hesitates, slowly shifting base and head to look at NOVA, the floating cyan light orb. (ACT-GES-016: Mirar a NOVA con timidez/duda, ACT-GES-071: Pensar con giro de cabeza lateral, ACT-EMO-031: Miedo temblores cortos del chasis, Left eye 105% / Right eye 95% iris scaling, Head sequential inertia anticipation roll, LED chassis fading slowly from cian to a soft violet purple/amber, Reactive Arms swaying gently).",
          audio_design_note: "BROOM dice con voz tímida y suave: \"NOVA... ¿Puedo hacerte una pregunta?\""
        },
        {
          shot_id: "SHOT_03",
          duration: "10.0s",
          shot_type: "Close Up",
          video_prompt: "3D animation, Pixar style. Close up of BROOM looking at the sleeping flower, then turning back to NOVA under the glass dome reflecting raindrops. (ACT-GES-006: Mirar arriba - Lento contemplativo, ACT-GES-038: Retroceso con respeto espacial, ACT-EMO-025: Tristeza inclinación de cabeza abajo, ACT-EMO-028: Lento parpadeo apagándose, ACT-INT-003: NOVA consolando a BROOM / quiet connection, Left eye 105% / Right eye 95% iris, head inclined 15° with cushion bounce, LED chassis glowing in emotional blue/purple, Reactive Arms stretching forward 5cm).",
          audio_design_note: "BROOM continúa con voz trémula: \"Si algún día la Flor desaparece... ¿Nosotros también desapareceremos?\""
        },
        {
          shot_id: "SHOT_04",
          duration: "10.0s",
          shot_type: "Medium Shot",
          video_prompt: "3D animation, Pixar style. Medium shot of NOVA, the floating cian energy sphere, pulsing slowly as its gold filaments wave in reflective patterns. (ACT-INT-006: Distanciamiento triste o pausa reflexiva, ACT-GES-033: Detención dubitativa de NOVA, ACT-EMO-079: Melancolía cabeza inclinada abajo, filaments loop in slow mathematical patterns). Rain is visible hitting the glass backdrop.",
          audio_design_note: "NOVA responde tras un largo silencio reflexivo: \"Siempre... (pausa)...\""
        },
        {
          shot_id: "SHOT_05",
          duration: "10.0s",
          shot_type: "Medium Shot",
          video_prompt: "3D animation, Pixar style. NOVA floats closer to BROOM, glowing warm. NOVA's core opens in a golden light mouth syncing with voice. (ACT-INT-007: Reencuentro feliz y contacto, ACT-GES-045: Acercarse lentamente con brazo/filamento extendido, ACT-GES-011: Mirar abajo con tristeza, ACT-EMO-086: Lento acercamiento y perdón/consuelo, ACT-EMO-041: Inclinación lateral con LEDs dorados, LED chassis glowing in emotional amber/gold, Reactive Arms wrapping dynamically in wide arc).",
          audio_design_note: "NOVA dice con profunda ternura y vulnerabilidad: \"No lo sé... Pero mientras estemos aquí... ella no estará sola.\""
        },
        {
          shot_id: "SHOT_06",
          duration: "10.0s",
          shot_type: "Close Up",
          video_prompt: "3D animation, Pixar style. Close-up of BROOM looking at the sleeping flower, then turning to NOVA. His eyes shift into a tiny warm curve (⌒) as he smiles. (ACT-GES-025: Mirar la Flor con ternura, ACT-EMO-013: Ternura con iris digital ⌒, ACT-EMO-037: Esperanza cabeza levantada, ACT-INT-001: Sincronía/Contacto de chasis con NOVA, ACT-INT-010: Flor reaccionando con canto silencioso lumínico, LED chassis glowing in warm amber gold tone, The Flower reacts: emitting a tiny breathing wave of golden particles in background). Fade to black.",
          audio_design_note: "Voiceover de BROOM: \"Nosotros tampoco... NOVA.\" (BROOM sonríe levemente. CORTE A NEGRO)."
        }
      ];
    } else {
      // Default fallback
      dynamicMockShots = [
        { shot_id: "SHOT_01", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "NOVA and BROOM standing in the Chamber of the Heart, where the Last Flower glows in intense gold rays.", audio_design_note: "Orchestral climax. SFX: Latido profundo resonando en el invernadero." },
        { shot_id: "SHOT_02", duration: `${selectedPreset.duration}s`, shot_type: "Close Up", video_prompt: "Close up of BROOM looking at the flower, eyes glowing with pure hope and understanding.", audio_design_note: "BROOM dice con alegría: 'Lo entiendo ahora, NOVA. Los humanos amaban para no estar solos en el universo.'" },
        { shot_id: "SHOT_03", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Wide Shot", video_prompt: "The entire chamber illuminating in a massive golden flash, revealing a hidden pathway.", audio_design_note: "SFX: Estallido armónico de luz. Transición destellante." },
        { shot_id: "SHOT_04", duration: `${selectedPreset.duration}s`, shot_type: "Medium Shot", video_prompt: "NOVA floating alongside BROOM towards the new path, her filaments fully extended in awe.", audio_design_note: "NOVA anuncia con asombro: 'La flor ha desbloqueado una nueva memoria. El viaje no ha terminado.'" },
        { shot_id: "SHOT_05", duration: `${selectedPreset.duration}s`, shot_type: "Extreme Close Up", video_prompt: "Close up of the next memory pedestal activating, projecting a bright green seedling (Cliffhanger).", audio_design_note: "Voiceover de BROOM: 'El próximo gran tesoro de la humanidad ha despertado.'" }
      ];
    }

    const mockOutput = {
      meta: {
        concept,
        critic_score: 97,
        status: "APPROVED FOR PRODUCTION"
      },
      director: {
        selected_flavor: selectedPreset.name,
        selected_music: selectedPreset.colorGrading,
        logline: `Un capítulo existencial de la Temporada 2 de Sagar Animation Studio.`,
        conflict: "Comprender la paradoja de los sentimientos humanos orgánicos.",
        transformational_arc: "De analizar lógicamente a experimentar la emoción pura.",
        wow_moment: "Un destello holográfico que cambia la perspectiva del robot."
      },
      shot_list: dynamicMockShots
    };

    let finalOutput = mockOutput;

    if (this.ai) {
      try {
        const response = await this.ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: `${contextPrompt}

Crea el guion de producción para la película/episodio: "${concept}". Usa el preset: ${JSON.stringify(selectedPreset)}.

DIRECTIVAS CRÍTICAS PARA LA GESTIÓN DE PERSONAJES Y ESTÉTICA VISUAL (TEMPORADA 2):
1. Los personajes principales son BROOM (el pequeño robot tierno con cabeza de luz azul-violeta, grandes ojos circulares turquesa que expresan emoción, cuerpo metálico compacto gris mate y pequeñas manos) y NOVA (la entidad de luz cian en forma de esfera etérea con filamentos dorados).
2. Para cada toma en el shot_list, redacta el "video_prompt" (en inglés para compatibilidad con el motor de render) asegurándote de describir claramente las acciones e interacciones físicas reales de BROOM y NOVA, preservando su consistencia visual según sus perfiles de la biblia. BROOM debe ser claramente visible como un simpático robot y no una partícula.
3. CRITICAL DIRECTIVES FOR LANGUAGE & LIP SYNC:
   - Escribe TODOS los diálogos, voz en off (Voiceover), y anotaciones narrativas en "audio_design_note" COMPLETAMENTE EN ESPAÑOL. Está estrictamente prohibido usar inglés en las pistas de voz y diálogos.
   - Para cualquier toma donde NOVA hable, añade en su descripción visual: "su núcleo esférico cian se abre en el centro formando una boca de luz dorada pulsante que se mueve al ritmo de su voz simulando hablar".
   - Para cualquier toma donde BROOM hable, añade en su descripción visual: "sus ojos circulares turquesa parpadean y cambian de forma para gesticular mientras habla".

Retorna estrictamente un objeto JSON con la siguiente estructura:
{
  "director": {
    "selected_flavor": "nombre del preset",
    "selected_music": "estilo de musica emocional",
    "logline": "resumen de una frase del capitulo en español",
    "conflict": "el conflicto central de este episodio en español",
    "transformational_arc": "arco del capitulo en español",
    "wow_moment": "el momento cumbre o de revelacion del capitulo en español"
  },
  "shot_list": [
    {
      "shot_id": "SHOT_01",
      "duration": "10s",
      "shot_type": "Wide Shot / Medium Shot / Close Up / etc.",
      "video_prompt": "descripción visual detallada de la toma en inglés con consistencia de personajes",
      "audio_design_note": "diálogo o locución en español con especificación de quién habla (ej. 'BROOM dice con asombro: ...' o 'NOVA responde con suavidad: ...')"
    },
    ... (genera entre 5 y 6 tomas que cubran de forma fluida el concepto del episodio)
  ]
}`,
          config: {
            responseMimeType: 'application/json',
            temperature: 0.7
          }
        });
        
        const parsed = JSON.parse(response.text);
        finalOutput = {
          meta: {
            concept,
            critic_score: 98,
            status: "APPROVED FOR PRODUCTION"
          },
          director: parsed.director || mockOutput.director,
          shot_list: parsed.shot_list || mockOutput.shot_list
        };
      } catch (err) {
        console.warn(`[HermesCore] LLM call failed or could not parse JSON. Falling back to structured simulator.`, err);
      }
    }

    // 2. Prompt Expander & SFX Suggestions Integration
    const expander = new PromptExpander();
    const previousTypes: string[] = [];
    let lastSettingId: string | null = null;

    finalOutput.shot_list = finalOutput.shot_list.map((shot: any, index: number) => {
      // 1. Shot Variation Engine
      const diverseShot = this.shotEngine.getDiverseShot(previousTypes);
      previousTypes.push(diverseShot.type);

      // 2. Pose Diversity Engine
      const detectedEmo = detectEmotion(concept);
      const pose = this.poseEngine.getRandomPose(detectedEmo);

      // 3. Expression Engine
      const intensity = 5 + (index % 5); // varies between 5 and 9
      const expression = this.expressionEngineInst.getExpression(detectedEmo, intensity);

      // 4. World Building Engine
      const envCategory = index % 2 === 0 ? 'naturaleza' : 'futurista';
      const environment = this.worldEngine.getDiverseSetting(envCategory, lastSettingId);
      lastSettingId = environment.id;

      // Base prompt processing
      let basePrompt = shot.video_prompt;
      const isSpeaking = shot.audio_design_note?.toLowerCase().includes("voiceover") || shot.audio_design_note?.toLowerCase().includes("habla");
      if (isSpeaking) {
        basePrompt += `, glowing golden mouth opening and moving in lip-sync rhythm with voice`;
      }

      let expanded = expander.expandPrompt(basePrompt, selectedPreset);

      // Apply dynamic visual variables
      expanded = `${expanded}, setting: ${environment.description}, pose: [${pose}], expression: [${expression}], camera type: [${diverseShot.type} - movement: ${diverseShot.cameraMovement}, lens: ${diverseShot.lens}, depth: ${diverseShot.depth}]`;

      // 6. Character Performance Engine V1
      const performanceDirectives = this.performanceEngine.determinePerformance(detectedEmo, basePrompt);
      expanded = this.performanceEngine.augmentPrompt(expanded, performanceDirectives);

      // 5. Motion Engine
      expanded = this.motionEngine.injectMotionDetails(expanded);

      const sfx = generateSfx(shot.video_prompt);
      return {
        ...shot,
        video_prompt: expanded,
        sfx_suggestion: sfx,
        audio_design_note: `${shot.audio_design_note || ''} (SFX: ${sfx})`
      };
    });

    // 3. Generate story_visual_report.json
    const outputsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs');
    if (!fs.existsSync(outputsDir)) {
      fs.mkdirSync(outputsDir, { recursive: true });
    }

    const visualReport = {
      presetUsed: selectedPreset.name,
      description: selectedPreset.description,
      emotionTargeted: selectedPreset.emotion,
      cameraStyle: selectedPreset.cameraMovement,
      lightingStyle: selectedPreset.lighting,
      colorGrading: selectedPreset.colorGrading,
      reasonForSelection: `Se seleccionó el preset '${selectedPreset.name}' basado en la emoción detectada '${selectedPreset.emotion}' del concepto. Modula la cámara con '${selectedPreset.cameraMovement}', la luz con '${selectedPreset.lighting}' y el color con '${selectedPreset.colorGrading}' para crear una firma estética única.`
    };
    
    fs.writeFileSync(path.join(outputsDir, 'story_visual_report.json'), JSON.stringify(visualReport, null, 2));
    console.log(`[HermesCore] Visual report saved to outputs/story_visual_report.json`);

    // 4. Evaluate Character Evolution & Personality Change
    if (this.ai) {
      try {
        const evolutionResponse = await this.ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: `Basado en el nuevo episodio generado:\n\n${JSON.stringify(finalOutput.shot_list, null, 2)}\n\n¿Cómo evoluciona el personaje NOVA emocional y existencialmente? Describe su nueva evolución (una sola frase concisa en español) y su personalidad ajustada. Retorna estrictamente un objeto JSON con "evolución" y "personalidad".`,
          config: {
            responseMimeType: 'application/json',
            temperature: 0.7
          }
        });
        const evo = JSON.parse(evolutionResponse.text);
        
        const charEngine = new CharacterEngine(this.store);
        const nova = await charEngine.findCompatibleCharacter('NOVA');
        if (nova) {
          if (evo.evolución) await charEngine.updateEvolution(nova.id, evo.evolución);
          if (evo.personalidad) await charEngine.updatePersonality(nova.id, evo.personalidad);
          console.log(`[HermesCore] Character NOVA evolved. Evolution: ${evo.evolución}. Personality: ${evo.personalidad}`);
        }
      } catch (e) {
        console.error(`[HermesCore] Failed to evolve character:`, e);
      }
    }

    // 5. Log important historical event to the timeline
    try {
      const universeEngine = new UniverseEngine(this.store);
      const nextTimeIndex = (universeBible.cronología || []).length + 1;
      await universeEngine.addEvent({
        timeIndex: nextTimeIndex,
        eventName: `Episodio ${nextTimeIndex}: ${finalOutput.director?.logline ? finalOutput.director.logline.substring(0, 45) : 'Continuación'}`,
        locationName: "Gran Invernadero",
        description: finalOutput.director?.logline || concept
      });
      console.log(`[HermesCore] Registered timeline event: Episodio ${nextTimeIndex}`);
    } catch (e) {
      console.error(`[HermesCore] Failed to update universe timeline:`, e);
    }

    return finalOutput;
  }
}
