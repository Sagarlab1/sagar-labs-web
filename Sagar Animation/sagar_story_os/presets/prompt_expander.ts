import { CinematicPreset } from './cinematic_library.js';

export class PromptExpander {
  expandPrompt(basicPrompt: string, preset: CinematicPreset): string {
    const camera = preset.cameraMovement || 'Cinematic shot';
    const lighting = preset.lighting || 'Cinematic lighting';
    const color = preset.colorGrading || 'Cinematic color grading';
    const styling = preset.prompt_fragment || '';

    // We compile a rich description tailored for advanced video generators like Wan2.2
    return `${basicPrompt.trim()}. Cinematic, camera: ${camera}, lighting: ${lighting}, color grade: ${color}. Style: ${styling}`;
  }
}
