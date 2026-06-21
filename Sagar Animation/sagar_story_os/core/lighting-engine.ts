export interface LightingPreset {
  colorGrading: string;
  contrast: string;
  shadows: string;
  depthOfField: string;
  ambientStyle: string;
}

export class CinematicLightingEngine {
  private presets: Record<string, LightingPreset> = {
    "Wonder": {
      "colorGrading": "vibrant primary separation, warm amber tones, saturated cyan glowing highlights",
      "contrast": "soft cinematic high dynamic range",
      "shadows": "soft diffuse shadows, high volumetric bounce lights",
      "depthOfField": "shallow depth of field, cream background bokeh",
      "ambientStyle": "misty atmosphere with floating micro dust particles catching light shafts"
    },
    "Hope": {
      "colorGrading": "golden hour sepia tones, bright pastel green accents, soft organic warmth",
      "contrast": "low contrast, high-key gentle illumination",
      "shadows": "subtle, almost non-existent shadows, warm fill lighting",
      "depthOfField": "medium depth of field, clear readability",
      "ambientStyle": "clear volumetric sunlight rays, solar flares filtering through the frame"
    },
    "Discovery": {
      "colorGrading": "natural daylight balance, emerald green forest floor hues, cool cyan shadows",
      "contrast": "moderate filmic contrast",
      "shadows": "defined dappled leaf shadows, directional key light",
      "depthOfField": "variable depth of field with focus pulling between layers",
      "ambientStyle": "soft shafts of sunlight, localized volumetric beams on key flora"
    },
    "Fear": {
      "colorGrading": "cold monochromatic steel grey, deep saturated crimson alerts, toxic yellow flashes",
      "contrast": "harsh, aggressive contrast ratio",
      "shadows": "stark pitch black chiaroscuro shadows, no bounce light",
      "depthOfField": "narrow depth of field, abrupt focal points",
      "ambientStyle": "dusty dark smoke, localized neon alerts flickering erratically"
    },
    "Loss": {
      "colorGrading": "desaturated cold blues and monochromatic silvers, lifeless grey tones",
      "contrast": "flat low-contrast look, dull dynamic range",
      "shadows": "heavy overcast shadows, gloomy dark environment",
      "depthOfField": "shallow, hazy focal isolation",
      "ambientStyle": "foggy, thick damp mist, dim twilight sky with zero direct sun"
    },
    "Revelation": {
      "colorGrading": "high contrast brilliant white flares, saturated golden energy beams",
      "contrast": "extremely high contrast, sparkling highlight ranges",
      "shadows": "long dramatic cast shadows from central emitter",
      "depthOfField": "infinite depth of field, extreme crisp details",
      "ambientStyle": "intense volumetric halo rays, sparkling golden particle trails floating"
    },
    "Spiritual Awakening": {
      "colorGrading": "ethereal triadic colors, soft iridescent pastel glow, warm gold tones",
      "contrast": "dreamy low-contrast highlights, rich cinematic shadows",
      "shadows": "gentle wrap-around shadows, warm ambient rebound",
      "depthOfField": "super shallow depth of field, magical soft background bokeh",
      "ambientStyle": "shimmering atmosphere, glowing energetic fields pulsing in resonance"
    },
    "Cosmic Journey": {
      "colorGrading": "deep space dark teal backdrop, glowing violet and gold nebula stars",
      "contrast": "extreme space contrast, bright starlight spikes",
      "shadows": "stark shadows on surfaces from single distant star cluster",
      "depthOfField": "deep infinite focus, distant planetary detail",
      "ambientStyle": "slow rotating interstellar clouds, volumetric solar wind particles"
    }
  };

  // Retrieves the lighting preset based on emotion
  getPreset(emotion: string): LightingPreset {
    const key = Object.keys(this.presets).find(k => k.toLowerCase() === emotion.toLowerCase()) || "Wonder";
    return this.presets[key];
  }

  // Appends detailed lighting prompt instructions based on the selected emotional state
  applyLighting(prompt: string, emotion: string): string {
    const preset = this.getPreset(emotion);
    return `${prompt}, lighting directives: [color grade: ${preset.colorGrading}], [contrast: ${preset.contrast}], [shadows: ${preset.shadows}], [depth: ${preset.depthOfField}], [ambient atmosphere: ${preset.ambientStyle}]`;
  }
}
