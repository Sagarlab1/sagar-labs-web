import { IVideoProvider, VideoGenerationOptions } from './video_provider.js';
import path from 'path';
import fs from 'fs';

export class KlingProvider implements IVideoProvider {
  name = 'Kling';

  async generateImage(prompt: string, width: number, height: number, seed?: number): Promise<string> {
    console.log(`[KlingProvider] Generating image using Kling for prompt: "${prompt}"`);
    const destDir = path.join(process.cwd(), 'public', 'projects', 'latest');
    fs.mkdirSync(destDir, { recursive: true });
    
    const destPath = path.join(destDir, `kling_${Date.now()}.png`);
    const fallbackPath = path.join(process.cwd(), 'public', 'sc2_1_3_observing.png');
    if (fs.existsSync(fallbackPath)) {
      fs.copyFileSync(fallbackPath, destPath);
    } else {
      fs.writeFileSync(destPath, 'mock-image-content');
    }
    return destPath;
  }

  async generateVideo(options: VideoGenerationOptions): Promise<string> {
    console.log(`[KlingProvider] Generating video using Kling with prompt: "${options.prompt}"`);
    const destDir = path.join(process.cwd(), 'public', 'projects', 'latest');
    fs.mkdirSync(destDir, { recursive: true });
    
    const destPath = path.join(destDir, `kling_video_${Date.now()}.mp4`);
    const fallbackPath = path.join(process.cwd(), 'video_tiktok_sinclair.mp4');
    if (fs.existsSync(fallbackPath)) {
      fs.copyFileSync(fallbackPath, destPath);
    } else {
      fs.writeFileSync(destPath, 'mock-video-content');
    }
    return destPath;
  }
}
