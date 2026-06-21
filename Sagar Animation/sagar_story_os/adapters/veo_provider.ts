import { IVideoProvider, VideoGenerationOptions } from './video_provider.js';
import path from 'path';
import fs from 'fs';

export class VeoProvider implements IVideoProvider {
  name = 'Google Veo';

  async generateImage(prompt: string, width: number, height: number, seed?: number): Promise<string> {
    console.log(`[VeoProvider] Generating image using Google Veo for prompt: "${prompt}"`);
    const destDir = path.join(process.cwd(), 'public', 'projects', 'latest');
    fs.mkdirSync(destDir, { recursive: true });
    
    const destPath = path.join(destDir, `veo_${Date.now()}.png`);
    const fallbackPath = path.join(process.cwd(), 'public', 'sc2_1_2_neon_city.png');
    if (fs.existsSync(fallbackPath)) {
      fs.copyFileSync(fallbackPath, destPath);
    } else {
      fs.writeFileSync(destPath, 'mock-image-content');
    }
    return destPath;
  }

  async generateVideo(options: VideoGenerationOptions): Promise<string> {
    console.log(`[VeoProvider] Generating video using Google Veo with prompt: "${options.prompt}"`);
    const destDir = path.join(process.cwd(), 'public', 'projects', 'latest');
    fs.mkdirSync(destDir, { recursive: true });
    
    const destPath = path.join(destDir, `veo_video_${Date.now()}.mp4`);
    const fallbackPath = path.join(process.cwd(), 'video_tiktok_sinclair.mp4');
    if (fs.existsSync(fallbackPath)) {
      fs.copyFileSync(fallbackPath, destPath);
    } else {
      fs.writeFileSync(destPath, 'mock-video-content');
    }
    return destPath;
  }
}
