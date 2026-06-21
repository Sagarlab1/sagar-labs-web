import fs from 'fs';
import path from 'path';

export interface HiggsfieldImageToVideoRequest {
  modelName: 'seedance_2_0' | 'soul_cinema_studio' | 'gpt_image_2';
  referenceImagePath: string;
  promptText: string;
  durationSeconds: number;
  aspectRatio: '16:9' | '9:16';
  cameraMotion: {
    panX: number;  // horizontal translation speed
    panY: number;  // vertical translation speed
    zoomZ: number; // zoom velocity
    rotateR: number; // orbital rotation speed
  };
  seed?: number;
  enhancePrompt?: boolean;
}

export interface HiggsfieldVideoTask {
  taskId: string;
  status: 'QUEUED' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  outputUrl?: string;
  error?: string;
}

export class HiggsfieldAdapter {
  private activeEndpoint: string;

  constructor() {
    this.activeEndpoint = process.env.HIGGSFIELD_API_URL || 'https://api.higgsfield.ai/v1';
  }

  // Model translator translating Cinematic Camera engine inputs into Higgsfield camera vectors
  translateCameraToHiggsfield(cameraMoveName: string) {
    const norm = cameraMoveName.toLowerCase();
    
    // Default steady camera
    const cameraMotion = { panX: 0.0, panY: 0.0, zoomZ: 0.0, rotateR: 0.0 };

    if (norm === 'push in') {
      cameraMotion.zoomZ = +0.15;
    } else if (norm === 'cosmic zoom') {
      cameraMotion.zoomZ = -0.35;
    } else if (norm === 'dolly') {
      cameraMotion.panX = +0.2;
    } else if (norm === 'reveal') {
      cameraMotion.panY = +0.25;
    } else if (norm === 'orbit') {
      cameraMotion.rotateR = +0.3;
    } else if (norm === 'close up' || norm === 'emotional close up') {
      cameraMotion.zoomZ = +0.05; // very subtle slow zoom
    } else if (norm === 'aerial') {
      cameraMotion.panY = -0.15;
      cameraMotion.zoomZ = -0.05;
    }

    return cameraMotion;
  }

  // Schema interface to dispatch Higgsfield image-to-video jobs (abstractions ready)
  async queueImageToVideo(request: HiggsfieldImageToVideoRequest): Promise<HiggsfieldVideoTask> {
    console.log(`[HiggsfieldAdapter] Building generative request payload for ${request.modelName.toUpperCase()}...`);
    console.log(`-- Reference Image: ${request.referenceImagePath}`);
    console.log(`-- Transformed Prompt: ${request.promptText}`);
    console.log(`-- Camera Motion PanX: ${request.cameraMotion.panX}, ZoomZ: ${request.cameraMotion.zoomZ}`);
    
    // Return a mocked task container, mimicking the real asynchronous job pipeline
    const mockTaskId = `hfs-task-${Math.floor(Math.random() * 900000 + 100000)}`;
    return {
      taskId: mockTaskId,
      status: 'QUEUED',
      outputUrl: `/projects/latest/videos/${mockTaskId}.mp4`
    };
  }

  // Schema interface to fetch active job status
  async checkTaskStatus(taskId: string): Promise<HiggsfieldVideoTask> {
    return {
      taskId,
      status: 'COMPLETED',
      outputUrl: `/projects/latest/videos/${taskId}.mp4`
    };
  }
}
