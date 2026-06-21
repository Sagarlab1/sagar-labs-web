import { IVideoProvider, VideoGenerationOptions } from './video_provider.js';
import { WanProvider } from './wan_provider.js';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

export class WanCliProvider implements IVideoProvider {
  name = 'Wan2.2 CLI Provider';

  async generateImage(prompt: string, width: number, height: number, seed?: number): Promise<string> {
    console.log(`[WanCliProvider] Image generation not supported natively in t2v mode. Delegating to WanProvider fallback.`);
    const mockProvider = new WanProvider();
    return mockProvider.generateImage(prompt, width, height, seed);
  }

  async generateVideo(options: VideoGenerationOptions): Promise<string> {
    const repoPath = process.env.WAN_REPO_PATH;
    const modelDir = process.env.WAN_MODEL_DIR;
    const task = process.env.WAN_TASK || 't2v-A14B';
    const size = process.env.WAN_SIZE || '1280*720';
    const sampleSteps = process.env.WAN_SAMPLE_STEPS || '30';
    const guideScale = process.env.WAN_GUIDE_SCALE || '5';
    const offloadModel = process.env.WAN_OFFLOAD_MODEL || 'true';

    // Verify config parameters exist to declare LIVE mode potential
    if (!repoPath || !fs.existsSync(repoPath)) {
      console.warn(`[WanCliProvider] WAN_REPO_PATH not found or invalid. Falling back to WanProvider mock.`);
      return this.fallback(options);
    }

    const clipsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'latest', 'clips');
    fs.mkdirSync(clipsDir, { recursive: true });
    
    // Define clean destination path e.g. scene_01.mp4 or wan_video_timestamp.mp4
    const destPath = path.join(clipsDir, `scene_${Date.now()}.mp4`);

    console.log(`[WanCliProvider] Launching Wan2.2 generation pipeline via CLI...`);
    console.log(`-- Prompt: "${options.prompt}"`);
    console.log(`-- Size: ${size} | Steps: ${sampleSteps} | Offload: ${offloadModel}`);

    // Build Wan2.2 execution CLI arguments
    const args = [
      'generate.py',
      '--task', task,
      '--size', size,
      '--ckpt_dir', modelDir || '',
      '--prompt', options.prompt,
      '--sample_steps', sampleSteps,
      '--guide_scale', guideScale,
      '--offload_model', offloadModel,
      '--output_file', destPath
    ];

    return new Promise<string>((resolve) => {
      const proc = spawn('python3', args, { cwd: repoPath });

      proc.stdout.on('data', (data) => {
        console.log(`[Wan2.2 CLI stdout]: ${data}`);
      });

      proc.stderr.on('data', (data) => {
        console.error(`[Wan2.2 CLI stderr]: ${data}`);
      });

      proc.on('close', (code) => {
        if (code === 0 && fs.existsSync(destPath) && fs.statSync(destPath).size > 0) {
          console.log(`[WanCliProvider] Generation succeeded. Output saved to: ${destPath}`);
          resolve(destPath);
        } else {
          console.warn(`[WanCliProvider] Process closed with code ${code}. Falling back to WanProvider.`);
          resolve(this.fallback(options));
        }
      });

      proc.on('error', (err) => {
        console.error(`[WanCliProvider] Error launching process:`, err);
        resolve(this.fallback(options));
      });
    });
  }

  private async fallback(options: VideoGenerationOptions): Promise<string> {
    console.log(`WanProvider failed, falling back to WanProvider mock`);
    const mockProvider = new WanProvider();
    return mockProvider.generateVideo(options);
  }
}
