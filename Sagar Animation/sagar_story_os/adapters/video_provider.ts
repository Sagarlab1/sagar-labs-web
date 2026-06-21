export interface VideoGenerationOptions {
  prompt: string;
  duration?: number;
  width?: number;
  height?: number;
  seed?: number;
  characterAppearanceRef?: string; // Consistency support
}

export interface IVideoProvider {
  name: string;
  generateImage(prompt: string, width: number, height: number, seed?: number): Promise<string>; // Returns path/URL to png
  generateVideo(options: VideoGenerationOptions): Promise<string>; // Returns path/URL to mp4
}
