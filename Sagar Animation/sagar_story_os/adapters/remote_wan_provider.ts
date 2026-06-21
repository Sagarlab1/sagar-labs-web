import { IVideoProvider, VideoGenerationOptions } from './video_provider.js';
import { WanProvider } from './wan_provider.js';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

export class RemoteWanProvider implements IVideoProvider {
  name = 'Remote Wan2.2 GPU Provider';

  async generateImage(prompt: string, width: number, height: number, seed?: number): Promise<string> {
    console.log(`[RemoteWanProvider] Image generation not supported natively. Delegating to WanProvider fallback.`);
    const mock = new WanProvider();
    return mock.generateImage(prompt, width, height, seed);
  }

  async generateVideo(options: VideoGenerationOptions): Promise<string> {
    const remoteUrl = process.env.REMOTE_WAN_URL;
    const apiKey = process.env.REMOTE_WAN_API_KEY || '';
    
    if (!remoteUrl) {
      console.warn(`[RemoteWanProvider] REMOTE_WAN_URL not set. Falling back to WanProvider mock.`);
      return this.fallback(options);
    }

    const clipsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'latest', 'clips');
    fs.mkdirSync(clipsDir, { recursive: true });
    const destPath = path.join(clipsDir, `scene_${Date.now()}.mp4`);

    console.log(`[RemoteWanProvider] Dispatching request to remote GPU server: ${remoteUrl}/generate-video`);

    try {
      const response = await fetch(`${remoteUrl}/generate-video`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          scene_id: `SHOT_${Date.now()}`,
          prompt: options.prompt,
          duration: options.duration || 5,
          aspect_ratio: '16:9',
          seed: options.seed || 12345,
          quality: 'standard'
        })
      });

      if (!response.ok) {
        throw new Error(`Remote API returned status: ${response.status}`);
      }

      const data: any = await response.json();
      if (data.status === 'completed' && data.video_url) {
        console.log(`[RemoteWanProvider] Video generation complete. Downloading asset from: ${data.video_url}`);
        
        const fileRes = await fetch(data.video_url);
        if (!fileRes.ok) {
          throw new Error(`Failed to download clip: ${fileRes.statusText}`);
        }
        
        const arrayBuffer = await fileRes.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        fs.writeFileSync(destPath, buffer);
        console.log(`[RemoteWanProvider] Download complete. Asset saved to: ${destPath}`);
        return destPath;
      } else {
        throw new Error(`Remote API returned incomplete status: ${JSON.stringify(data)}`);
      }
    } catch (error: any) {
      console.error(`[RemoteWanProvider] Execution failed:`, error.message);
      return this.fallback(options);
    }
  }

  private async fallback(options: VideoGenerationOptions): Promise<string> {
    console.log(`RemoteWanProvider failed, falling back to WanProvider mock`);
    const mock = new WanProvider();
    return mock.generateVideo(options);
  }
}
