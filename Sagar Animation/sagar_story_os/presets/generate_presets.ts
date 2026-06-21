import fs from 'fs';
import path from 'path';

interface Preset {
  name: string;
  description: string;
  cameraMovement: string;
  lighting: string;
  emotion: string;
  colorGrading: string;
  duration: number;
  prompt_fragment: string;
}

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

function generate() {
  const presets: Record<string, Preset> = {};

  // Core custom presets
  const cores = [
    {
      name: "Pixar Wonder",
      description: "Bright saturated whimsical 3D style suitable for family adventures.",
      cameraMovement: "Virtual 35mm Prime, soft character-driven pan",
      lighting: "Soft global illumination, high key lighting, volumetric light shafts",
      emotion: "Alegría",
      colorGrading: "Saturated warm colors, primary tone separation",
      duration: 8.0,
      prompt_fragment: "Pixar style, bright saturated 3D CGI animation, soft global illumination, volumetric light shafts"
    },
    {
      name: "Marvel Hero",
      description: "Epic action cinematic style with dramatic widescreen lens flares.",
      cameraMovement: "IMAX Arri Alexa LF, anamorphic 2.39:1 widescreen lens tracking",
      lighting: "High contrast rim lights, dramatic accent key lights, cinematic backlight",
      emotion: "Éxtasis",
      colorGrading: "Bold high-contrast cinematic grading, deep reds and navy blues",
      duration: 6.0,
      prompt_fragment: "IMAX cinematic style, anamorphic lens flares, action movie aesthetic, high contrast dramatic rims"
    },
    {
      name: "AI Awakening",
      description: "Stark cybernetic neon and cold chrome elements depicting technological consciousness.",
      cameraMovement: "Clinical probe macro lens panning, high speed shutter focus",
      lighting: "Fluorescent cool lighting, laser beam reflections, stark monitor glow",
      emotion: "Misterio",
      colorGrading: "Cybernetic electric cyan and metallic gold grading",
      duration: 8.0,
      prompt_fragment: "Clinical digital look, cybernetic neon cyan glow, metallic filaments, octane render, 8k"
    },
    {
      name: "Interstellar Journey",
      description: "Immersive cosmic vacuum cinematography emphasizing isolation and infinity.",
      cameraMovement: "65mm IMAX space orbital pan, slow majestic cosmic tracking",
      lighting: "Extreme chiaroscuro, high-contrast sunlight in vacuum, glowing nebula accents",
      emotion: "Asombro",
      colorGrading: "Deep dark blues and stark whites, low-distortion widescreen profile",
      duration: 10.0,
      prompt_fragment: "IMAX space cinematography, extreme chiaroscuro contrast, glowing nebula backlight, majestic stars"
    },
    {
      name: "God Reveal",
      description: "Divine illuminated look with extreme vertical camera pans.",
      cameraMovement: "Super wide-angle anamorphic, epic vertical scale panning",
      lighting: "Blinding volumetric light rays, golden hour god-rays, divine halo diffusion",
      emotion: "Asombro",
      colorGrading: "Ethereal gold and off-white warm highlights, high dynamic range",
      duration: 10.0,
      prompt_fragment: "Volumetric god rays, blinding divine aura, golden particle glow, octane render, spiritual scale"
    },
    {
      name: "Hope Ending",
      description: "Soft warm sunset profile expressing redemption and closure.",
      cameraMovement: "Arri Alexa, slow gentle dolly tracking, soft rack focus",
      lighting: "Warm golden hour sunset, soft lens flares, glowing rim light",
      emotion: "Serenidad",
      colorGrading: "Warm amber tones, natural daylight profile with soft pastels",
      duration: 8.0,
      prompt_fragment: "Soft golden hour sunset flares, warm glow, photorealistic natural lighting, hope aesthetic"
    }
  ];

  cores.forEach(p => {
    presets[p.name] = p;
  });

  // Generate up to 200 unique presets
  const themes = [
    'Cyberpunk', 'Gothic', 'Retro', 'Steampunk', 'Minimalist', 'Noir', 'Dreamy', 'Hyperreal', 'Ethereal', 'Sleek',
    'Futuristic', 'Vintage', 'Post-Apocalyptic', 'Surrealist', 'Astral', 'Industrial', 'Solarpunk', 'Medieval', 'Glitch', 'Acid'
  ];
  const descriptors = [
    'Vibrant', 'Dark', 'Golden', 'Shadowy', 'Neon', 'Misty', 'Pulsing', 'Overcast', 'Sublime', 'Abyssal',
    'Amber', 'Cold', 'Warm', 'Luminous', 'Desaturated', 'Monochrome', 'Spectral', 'Celestial', 'Prismatic', 'Velvet'
  ];

  let id = 1;
  while (Object.keys(presets).length < 200) {
    const theme = themes[id % themes.length];
    const desc = descriptors[(id * 3) % descriptors.length];
    const name = `${desc} ${theme} Preset`;

    if (!presets[name]) {
      const emotion = emotions[id % emotions.length];
      const movement = movements[id % movements.length];
      const lighting = lightings[id % lightings.length];
      const grading = gradings[id % gradings.length];
      const fragment = fragments[id % fragments.length];
      const duration = 5.0 + (id % 6);

      presets[name] = {
        name,
        description: `A unique ${name} styling optimized for ${emotion.toLowerCase()} feelings with ${grading.toLowerCase()}.`,
        cameraMovement: movement,
        lighting,
        emotion,
        colorGrading: grading,
        duration,
        prompt_fragment: `${theme.toLowerCase()} style, ${desc.toLowerCase()} tones, ${fragment}`
      };
    }
    id++;
  }

  const outPath = path.join(process.cwd(), 'Sagar Animation', 'sagar_story_os', 'presets', 'cinematic_presets.json');
  fs.writeFileSync(outPath, JSON.stringify({ presets }, null, 2));
  console.log(`Generated ${Object.keys(presets).length} presets successfully in: ${outPath}`);
}

generate();
