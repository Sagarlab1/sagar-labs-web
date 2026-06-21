import { IVideoProvider, VideoGenerationOptions } from './video_provider.js';
import { exec } from 'child_process';
import path from 'path';
import fs from 'fs';

export class WanProvider implements IVideoProvider {
  name = 'Wan2.2';

  async generateImage(prompt: string, width: number, height: number, seed?: number): Promise<string> {
    console.log(`[WanProvider] Generating image using Wan2.2 for prompt: "${prompt}"`);
    const destDir = path.join(process.cwd(), 'public', 'projects', 'latest');
    fs.mkdirSync(destDir, { recursive: true });

    const destPath = path.join(destDir, `wan_${Date.now()}.png`);
    // Return a mock marker file path to trigger smart fallback mapping
    fs.writeFileSync(destPath, 'mock-image-content');
    return destPath;
  }

  async generateVideo(options: VideoGenerationOptions): Promise<string> {
    console.log(`[WanProvider] Generating video using Wan2.2 with prompt: "${options.prompt}"`);
    const destDir = path.join(process.cwd(), 'public', 'projects', 'latest');
    fs.mkdirSync(destDir, { recursive: true });
    
    const destPath = path.join(destDir, `wan_video_${Date.now()}.mp4`);
    const fallbackPath = path.join(process.cwd(), 'video_tiktok_sinclair.mp4');
    if (fs.existsSync(fallbackPath)) {
      fs.copyFileSync(fallbackPath, destPath);
    } else {
      fs.writeFileSync(destPath, 'mock-video-content');
    }
    return destPath;
  }
}
