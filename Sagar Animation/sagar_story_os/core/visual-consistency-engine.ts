import { Character } from '../db/character_store.js';
import { CinematicPreset } from '../presets/cinematic_library.js';

export class VisualConsistencyEngine {
  
  // Enforces visual coherence by merging character details, lighting presets, style guidelines and universe rules into the output prompt.
  enforceConsistency(
    rawPrompt: string,
    character: Character,
    preset: CinematicPreset,
    locationDescription: string,
    universeRules: Record<string, string>
  ): string {
    let cleanPrompt = rawPrompt.trim();

    // 1. Enforce Character Attributes if character name matches
    if (cleanPrompt.toLowerCase().includes(character.nombre.toLowerCase())) {
      const visualDetails = [
        character.apariencia,
        character.rostro ? `rostro: ${character.rostro}` : '',
        character.ojos ? `ojos: ${character.ojos}` : '',
        character.cabello ? `cabello: ${character.cabello}` : '',
        character.ropa ? `ropa: ${character.ropa}` : '',
        character.silueta ? `silueta: ${character.silueta}` : '',
        character.expresiones ? `expresiones: ${character.expresiones}` : ''
      ].filter(Boolean).join(', ');

      // Inject visual description after the character's name to force consistency
      const nameRegex = new RegExp(`\\b${character.nombre}\\b`, 'gi');
      cleanPrompt = cleanPrompt.replace(nameRegex, `${character.nombre} (${visualDetails})`);
    }

    // 2. Inject Preset Lighting, Style & Cinematic specifications
    const lightingSpecs = preset.lighting ? `lit with ${preset.lighting.toLowerCase()}` : '';
    const styleSpecs = preset.prompt_fragment ? `styled in ${preset.prompt_fragment}` : '';
    const colorSpecs = preset.colorGrading ? `color graded as ${preset.colorGrading}` : '';
    
    const stylingSuffix = [lightingSpecs, styleSpecs, colorSpecs].filter(Boolean).join(', ');
    if (stylingSuffix) {
      cleanPrompt = `${cleanPrompt}, ${stylingSuffix}`;
    }

    // 3. Inject location cues
    if (locationDescription) {
      cleanPrompt = `${cleanPrompt}, setting: ${locationDescription}`;
    }

    // 4. Inject specific universe gravity/physics rules if they exist
    if (universeRules && universeRules['Física']) {
      cleanPrompt = `${cleanPrompt}, physics: ${universeRules['Física']}`;
    }

    // Clean up double spaces/commas
    cleanPrompt = cleanPrompt
      .replace(/,\s*,/g, ',')
      .replace(/\s+/g, ' ')
      .trim();

    return cleanPrompt;
  }

  // Audits a final prompt to verify if it contains core consistency keys
  validateConsistency(prompt: string, character: Character, preset: CinematicPreset): { ok: boolean; missing: string[] } {
    const missing: string[] = [];
    const lowerPrompt = prompt.toLowerCase();

    // Check character presence
    if (lowerPrompt.includes(character.nombre.toLowerCase())) {
      if (character.apariencia && !lowerPrompt.includes(character.apariencia.split(' ')[0].toLowerCase())) {
        missing.push(`character appearance hint (${character.apariencia.split(' ')[0]})`);
      }
    }

    // Check lighting key presence
    if (preset.lighting) {
      const lights = preset.lighting.split(' ')[0].toLowerCase();
      if (!lowerPrompt.includes(lights)) {
        missing.push(`preset lighting reference (${lights})`);
      }
    }

    return {
      ok: missing.length === 0,
      missing
    };
  }
}
