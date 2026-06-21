import { CinematicLibrary, CinematicPreset } from '../presets/cinematic_library.js';
import { AssetLibraryEngine } from './asset-library-engine.js';
import { CinematicCameraEngine, CameraPreset } from './cinematic-camera-engine.js';

export interface DirectedScene {
  shot_id: string;
  selectedCamera: CinematicPreset & Partial<CameraPreset>;
  lightingStyle: string;
  musicMood: string;
  duration: number;
  transition: string;
  originalPrompt: string;
  directedPrompt: string;
  resolvedAssetPath: string;
}

export class CinematicEngine {
  private assetLib: AssetLibraryEngine;
  private cameraEngine: CinematicCameraEngine;

  constructor() {
    this.assetLib = new AssetLibraryEngine();
    this.cameraEngine = new CinematicCameraEngine();
  }

  // Upgraded Scene Director V2 automatic direct selection
  directScene(
    shotId: string,
    promptText: string,
    detectedEmotion: string,
    globalPresetName: string,
    characterName = 'nova'
  ): DirectedScene {
    // 1. Map emotion to official camera engine move preset
    let cameraMoveName = 'push in';
    const normEmotion = detectedEmotion.toLowerCase();

    if (normEmotion.includes('wonder') || normEmotion.includes('asombro') || normEmotion.includes('trascendencia')) {
      cameraMoveName = 'push in';
    } else if (normEmotion.includes('descubrimiento') || normEmotion.includes('sorpresa') || normEmotion.includes('revelacion')) {
      cameraMoveName = 'reveal';
    } else if (normEmotion.includes('tension') || normEmotion.includes('duda') || normEmotion.includes('fear')) {
      cameraMoveName = 'close up';
    } else if (normEmotion.includes('tristeza') || normEmotion.includes('vulnerabilidad') || normEmotion.includes('melancolia')) {
      cameraMoveName = 'emotional close up';
    } else if (normEmotion.includes('esperanza') || normEmotion.includes('confianza') || normEmotion.includes('serenidad')) {
      cameraMoveName = 'hero shot';
    } else if (normEmotion.includes('soledad') || normEmotion.includes('nostalgia')) {
      cameraMoveName = 'aerial';
    } else if (normEmotion.includes('curiosity') || normEmotion.includes('exploracion') || normEmotion.includes('curiosa')) {
      cameraMoveName = 'dolly';
    } else if (normEmotion.includes('cliffhanger') || normEmotion.includes('separacion')) {
      cameraMoveName = 'cosmic zoom';
    } else if (normEmotion.includes('joy') || normEmotion.includes('alegria') || normEmotion.includes('entusiasta')) {
      cameraMoveName = 'orbit';
    }

    const cameraMove = this.cameraEngine.resolveCamera(cameraMoveName);

    // 2. Load background global presets for fallback parameters
    let basePreset = CinematicLibrary[globalPresetName] || CinematicLibrary['Pixar Wonder'];

    // 3. Select appropriate lighting style based on prompt content
    let lightingStyle = basePreset.lighting || "volumetric warm studio light";
    const lowerPrompt = promptText.toLowerCase();
    if (lowerPrompt.includes('core') || lowerPrompt.includes('digital')) {
      lightingStyle = "stark cybernetic cyan glowing neon bars";
    } else if (lowerPrompt.includes('sprout') || lowerPrompt.includes('invernadero')) {
      lightingStyle = "warm sunset rays filtering through high greenhouse glass arches";
    } else if (lowerPrompt.includes('soledad') || lowerPrompt.includes('alone') || lowerPrompt.includes('triste')) {
      lightingStyle = "chiaroscuro mood with deep shadows, narrow cold keylight";
    } else if (lowerPrompt.includes('alegre') || lowerPrompt.includes('brillo') || lowerPrompt.includes('luz')) {
      lightingStyle = "high-vibrancy sparkling gold and violet volumetric particles";
    }

    // 4. Choose background music style
    let musicMood = "ambient tranquil chords";
    if (normEmotion.includes("asombro") || normEmotion.includes("trascendencia") || normEmotion.includes("wonder")) {
      musicMood = "soaring orchestral symphony with cosmic synths";
    } else if (normEmotion.includes("miedo") || normEmotion.includes("tensión") || normEmotion.includes("tension")) {
      musicMood = "low-frequency analog drone, fast pulse beats";
    } else if (normEmotion.includes("nostalgia") || normEmotion.includes("tristeza") || normEmotion.includes("sad")) {
      musicMood = "emotional solo piano with soft violin pad";
    } else if (normEmotion.includes("éxtasis") || normEmotion.includes("alegría") || normEmotion.includes("joy")) {
      musicMood = "uplifting synthetic arpeggio, brass swells";
    }

    // 5. Select rhythm / duration
    const duration = basePreset.duration || 6.0;

    // 6. Select transition style
    let transition = "cut";
    if (lowerPrompt.includes('final') || lowerPrompt.includes('conclusion')) {
      transition = "fade to warm golden light";
    } else if (normEmotion.includes("asombro") || normEmotion.includes("wonder")) {
      transition = "volumetric light flare dissolve";
    } else if (normEmotion.includes("miedo") || normEmotion.includes("tension")) {
      transition = "sudden glitch shift";
    } else if (sceneIndexFromId(shotId) > 1) {
      transition = "soft cross-fade";
    }

    // 7. Resolve asset from the Character Asset Library
    const resolvedAssetPath = this.assetLib.getAsset(characterName, detectedEmotion);

    // Assemble directed video prompt
    const directedPrompt = `${promptText}, camera: ${cameraMove.movementType}, composition: ${cameraMove.compositionRule}, lighting: ${lightingStyle}`;

    return {
      shot_id: shotId,
      selectedCamera: {
        ...basePreset,
        name: cameraMove.name,
        movementType: cameraMove.movementType,
        zoompanParams: cameraMove.zoompanParams,
        compositionRule: cameraMove.compositionRule
      },
      lightingStyle,
      musicMood,
      duration,
      transition,
      originalPrompt: promptText,
      directedPrompt,
      resolvedAssetPath
    };
  }
}

// Helper to extract shot order
function sceneIndexFromId(id: string): number {
  const match = id.match(/\d+/);
  return match ? parseInt(match[0]) : 1;
}
