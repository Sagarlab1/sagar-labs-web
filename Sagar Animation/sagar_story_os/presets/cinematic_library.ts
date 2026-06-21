import fs from 'fs';
import path from 'path';

export interface CinematicPreset {
  name: string;
  description: string;
  cameraMovement: string;
  lighting: string;
  emotion: string;
  colorGrading: string;
  duration: number;
  prompt_fragment: string;
  lente?: string;
  movimiento?: string;
  profundidad?: string;
  duración?: number;
  emoción?: string;
}

export const CinematicLibrary: Record<string, CinematicPreset> = {};

// Load physical cinematic_presets.json & camera-presets.json
const presetsPath = path.join(process.cwd(), 'Sagar Animation', 'sagar_story_os', 'presets', 'cinematic_presets.json');
const cameraPresetsPath = path.join(process.cwd(), 'Sagar Animation', 'sagar_story_os', 'presets', 'camera-presets.json');

let loadedPresets: Record<string, CinematicPreset> = {};

// First, load standard system camera-presets.json (V4)
if (fs.existsSync(cameraPresetsPath)) {
  try {
    const data = JSON.parse(fs.readFileSync(cameraPresetsPath, 'utf-8'));
    const raw = data.presets || {};
    for (const [key, value] of Object.entries(raw)) {
      const v = value as any;
      loadedPresets[key] = {
        name: v.name,
        description: v.description,
        cameraMovement: v.movimiento || v.cameraMovement,
        lighting: v.lente || v.lighting,
        emotion: v.emoción || v.emotion,
        colorGrading: v.profundidad || v.colorGrading,
        duration: v.duración || v.duration,
        prompt_fragment: `${v.lente || ''}, ${v.movimiento || ''}, ${v.profundidad || ''}`,
        lente: v.lente,
        movimiento: v.movimiento,
        profundidad: v.profundidad,
        duración: v.duración,
        emoción: v.emoción
      };
    }
  } catch (err: any) {
    console.error('[CinematicLibrary] Error reading camera presets path:', err.message);
  }
}

// Second, load generated cinematic_presets.json (fallback/extra)
if (fs.existsSync(presetsPath)) {
  try {
    const data = JSON.parse(fs.readFileSync(presetsPath, 'utf-8'));
    const raw = data.presets || {};
    for (const [key, value] of Object.entries(raw)) {
      if (!loadedPresets[key]) {
        loadedPresets[key] = value as CinematicPreset;
      }
    }
  } catch (err: any) {
    console.error('[CinematicLibrary] Error reading fallback presets path:', err.message);
  }
}

// Populate the primary library
for (const [key, value] of Object.entries(loadedPresets)) {
  CinematicLibrary[key] = value;
}

// Ensure we have exactly 200 presets in the library by dynamically extending
const emotions = ['Asombro', 'Tristeza', 'Ira', 'Alegría', 'Miedo', 'Serenidad', 'Misterio', 'Tensión', 'Nostalgia', 'Éxtasis'];
const movements = [
  'Slow forward dolly shot, tracking focus',
  'Dynamic aerial crane shot, wide angle',
  'Clinical probe macro panning, high depth of field',
  'Handheld shaking, tracking tracking shot',
  'Extreme close-up pan, rack focus',
  'Slow vertical boom up, volumetric light paths',
  '360-degree orbital rotation around character',
  'Steadicam low angle tracking shot'
];
const lightings = [
  'High-key volumetric sunlight, golden flares',
  'Stark clinical neon tubes, cyan cold glow',
  'Chiaroscuro high contrast deep shadows, single key light',
  'Warm golden hour rim light, soft diffuse illumination',
  'Fluorescent monitor glow, pulsing cybernetic beams',
  'Moody backlit atmosphere with mist and smoke shafts'
];
const gradings = [
  'Deep teal and orange high-contrast cinematic profile',
  'De-saturated monochromatic grey and silver palette',
  'Hyper-saturated pastel dream tones, warm hues',
  'Cybernetic electric blue and gold grading',
  'Vintage 35mm film emulation, warm sepia undertones',
  'Stark monochromatic black and white, extreme contrast'
];
const fragments = [
  'volumetric god rays, octane render style, photorealistic 8k, Unreal Engine 5 render',
  'cool neon flares, holographic interface overlay, sharp focus, cyberpunk aesthetic',
  'soft lens flares, natural daylight diffusion, film grain, nostalgic portrait style',
  'extreme shadows, dust particles floating in light beam, moody atmospheric render',
  'mystic golden halo rays, particle trails, divine ethereal octane render, cinematic scale'
];

const themes = [
  'Cyberpunk', 'Gothic', 'Retro', 'Steampunk', 'Minimalist', 'Noir', 'Dreamy', 'Hyperreal', 'Ethereal', 'Sleek',
  'Futuristic', 'Vintage', 'Post-Apocalyptic', 'Surrealist', 'Astral', 'Industrial', 'Solarpunk', 'Medieval', 'Glitch', 'Acid'
];
const descriptors = [
  'Vibrant', 'Dark', 'Golden', 'Shadowy', 'Neon', 'Misty', 'Pulsing', 'Overcast', 'Sublime', 'Abyssal',
  'Amber', 'Cold', 'Warm', 'Luminous', 'Desaturated', 'Monochrome', 'Spectral', 'Celestial', 'Prismatic', 'Velvet'
];

let id = 1;
while (Object.keys(CinematicLibrary).length < 200) {
  const theme = themes[id % themes.length];
  const desc = descriptors[(id * 3) % descriptors.length];
  const name = `${desc} ${theme} Preset ${id}`;

  if (!CinematicLibrary[name]) {
    const emotion = emotions[id % emotions.length];
    const cameraMovement = movements[id % movements.length];
    const lighting = lightings[id % lightings.length];
    const colorGrading = gradings[id % gradings.length];
    const fragment = fragments[id % fragments.length];
    const duration = 5.0 + (id % 6);

    CinematicLibrary[name] = {
      name,
      description: `A unique ${name} styling optimized for ${emotion.toLowerCase()} feelings with ${colorGrading.toLowerCase()}.`,
      cameraMovement,
      lighting,
      emotion,
      colorGrading,
      duration,
      prompt_fragment: `${theme.toLowerCase()} style, ${desc.toLowerCase()} tones, ${fragment}`
    };
  }
  id++;
}

// Synchronize all 200 presets back to the physical cinematic_presets.json to keep files matched
try {
  fs.writeFileSync(presetsPath, JSON.stringify({ presets: CinematicLibrary }, null, 2));
} catch (err: any) {
  console.warn('[CinematicLibrary] Failed to write complete presets JSON back:', err.message);
}
