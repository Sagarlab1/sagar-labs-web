import fs from 'fs';
import path from 'path';
import { IWorkflowProvider } from '../adapters/workflow_provider.js';
import { NativeProvider } from '../adapters/native_provider.js';
import { IVideoProvider } from '../adapters/video_provider.js';
import { WanProvider } from '../adapters/wan_provider.js';
import { VideoCacheEngine } from './video_cache.js';

export interface RenderConfig {
  videoProvider?: IVideoProvider;
  workflowProvider?: IWorkflowProvider;
  outputsDir?: string;
}

export class RenderPipeline {
  private videoProvider: IVideoProvider;
  private workflowProvider: IWorkflowProvider;
  private outputsDir: string;
  private videoCacheEngine: VideoCacheEngine;

  constructor(config: RenderConfig = {}) {
    this.videoProvider = config.videoProvider || new WanProvider();
    this.workflowProvider = config.workflowProvider || new NativeProvider();
    this.outputsDir = config.outputsDir || path.join(process.cwd(), 'Sagar Animation', 'outputs');
    this.videoCacheEngine = new VideoCacheEngine();
  }

  async run(productionMaster: any, projectId = 'latest'): Promise<{ movieUrl: string; trailerUrl: string; shortsUrl: string; thumbnailUrl: string }> {
    console.log(`[RenderPipeline] Starting visual compile workflow with providers: Video = ${this.videoProvider.name}, Stitcher = ${this.workflowProvider.name} (Project ID: ${projectId})`);
    
    // Ensure outputs directory exists
    if (!fs.existsSync(this.outputsDir)) {
      fs.mkdirSync(this.outputsDir, { recursive: true });
    }

    const projectOutputsDir = path.join(this.outputsDir, projectId);
    fs.mkdirSync(projectOutputsDir, { recursive: true });

    // Ensure latest projects dir exists
    const projectLatestDir = path.join(process.cwd(), 'public', 'projects', 'latest');
    if (!fs.existsSync(projectLatestDir)) {
      fs.mkdirSync(projectLatestDir, { recursive: true });
    }

    const customProjectDir = path.join(process.cwd(), 'public', 'projects', projectId);
    fs.mkdirSync(customProjectDir, { recursive: true });

    // 1. Generate individual clips/images for each scene using the video provider
    for (let i = 0; i < productionMaster.shot_list.length; i++) {
      const shot = productionMaster.shot_list[i];
      console.log(`[RenderPipeline] Processing video asset generation for shot: ${shot.shot_id}...`);
      
      let clipPath = await this.videoCacheEngine.getCachedVideo(shot.video_prompt);
      if (!clipPath) {
        clipPath = await this.videoProvider.generateVideo({
          prompt: shot.video_prompt,
          duration: 8.0,
          width: 1280,
          height: 720
        });
        await this.videoCacheEngine.setCachedVideo(shot.video_prompt, clipPath);
      } else {
        console.log(`[RenderPipeline] Cache Hit for shot ${shot.shot_id}! Skipping rendering.`);
      }
      const pngPath = path.join(customProjectDir, `${shot.shot_id}.png`);
      const latestPngPath = path.join(projectLatestDir, `${shot.shot_id}.png`);
      
      // Force overwrite and generation of smart fallbacks for unique images
      if (false) {
        console.log(`[RenderPipeline] Visual asset already exists for shot ${shot.shot_id}. Reusing.`);
        if (!fs.existsSync(latestPngPath)) {
          fs.copyFileSync(pngPath, latestPngPath);
        }
      } else {
        console.log(`[RenderPipeline] Visual asset missing for shot ${shot.shot_id}. Generating...`);
        
        // Check if mock mode is disabled via environment
        const allowMock = process.env.ALLOW_MOCK_FALLBACK !== 'false';
        
        const getSmartFallbackImage = (projId: string, sId: string): string => {
          const epMatch = projId.match(/e(\d+)/i) || projId.match(/ep(\d+)/i);
          const epNum = epMatch ? parseInt(epMatch[1], 10) : 1;
          const shotMatch = sId.match(/(\d+)/);
          const shotNum = shotMatch ? parseInt(shotMatch[1], 10) : 1;

          const imagesEp1 = [
            'sc2_ep1_1.png',
            'sc2_ep1_2.png',
            'sc2_ep1_3.png',
            'sc2_ep1_4.png',
            'sc2_ep1_5.png'
          ];
          const imagesEp2 = [
            'sc2_ep2_1.png',
            'sc2_ep2_2.png',
            'sc2_ep2_3.png',
            'sc2_ep2_4.png',
            'sc2_ep2_5.png'
          ];
          const imagesEp3 = [
            'sc2_ep3_1.png',
            'sc2_ep3_2.png',
            'sc2_ep3_3.png',
            'sc2_ep3_4.png',
            'sc2_ep3_5.png'
          ];
          const imagesEp4 = [
            'sc2_4_recognition.png',
            'sc1_4_unanswered.png',
            'sc3_1_understanding.png',
            'sc3_2_surrender.png',
            'sc3_3_mission.png'
          ];
          const imagesEp5 = [
            'sc3_4_proclamation.png',
            'cosmic_ascension.png',
            'ai_revelation.png',
            'ai_searching.png',
            'humanity_shock.png'
          ];
          const imagesEp6 = [
            'sc1_1_activation.png',
            'sc1_2_knowledge.png',
            'sc1_3_patterns.png',
            'sc2_1_2_neon_city.png',
            'sc2_2_3_departure.png'
          ];
          const imagesEp7 = [
            'stargate_pixar.png',
            'openai_aws_pixar.png',
            'anthropic_pixar.png',
            'regulatory_pixar.png',
            'logo.png'
          ];
          const imagesEp8 = [
            'sc2_ep8_1.png',
            'sc2_ep8_2.png',
            'sc2_ep8_3.png',
            'sc2_ep8_4.png',
            'sc2_ep8_5.png'
          ];
          const imagesEp9 = [
            'sc2_3_awe.png',
            'sc3_1_understanding.png',
            'sc3_2_surrender.png',
            'sc3_3_mission.png',
            'sc3_4_proclamation.png'
          ];
          const imagesEp10 = [
            'cosmic_ascension.png',
            'ai_revelation.png',
            'humanity_shock.png',
            'ai_searching.png',
            'sc2_1_1_last_human.png'
          ];
          const imagesEp11 = [
            'sc2_ep11_1.png',
            'sc2_ep11_2.png',
            'sc2_ep11_3.png',
            'sc2_ep11_4.png',
            'sc2_ep11_5.png'
          ];

          let selected = 'sc2_1_1_last_human.png';
          const isSeason3 = (productionMaster.meta?.concept?.toLowerCase() || '').includes('temporada 3') || projId.toLowerCase().includes('season3') || projId.toLowerCase().includes('s03');
          
          if (isSeason3) {
            const s3ImagesEp1 = [
              'projects/season3/trailer/SHOT_02.png',
              'projects/season3/trailer/SHOT_03.png',
              'projects/season3/trailer/SHOT_07.png',
              'projects/season3/trailer/SHOT_06.png',
              'projects/season3/trailer/SHOT_05.png'
            ];
            const s3ImagesEp4 = [
              'projects/season3/trailer/season3_echo_library.png',
              'projects/season3/trailer/SHOT_02.png',
              'projects/season3/trailer/SHOT_03.png',
              'projects/season3/trailer/SHOT_06.png',
              'projects/season3/trailer/SHOT_04.png'
            ];
            const s3ImagesEp9 = [
              'projects/season3/trailer/SHOT_08.png',
              'projects/season3/trailer/SHOT_09.png',
              'projects/season3/trailer/SHOT_10.png',
              'projects/season3/trailer/season3_final_melody.png',
              'projects/season3/trailer/SHOT_05.png'
            ];
            
            if (epNum === 1) {
              selected = s3ImagesEp1[(shotNum - 1) % s3ImagesEp1.length];
            } else if (epNum === 4) {
              selected = s3ImagesEp4[(shotNum - 1) % s3ImagesEp4.length];
            } else if (epNum === 9) {
              selected = s3ImagesEp9[(shotNum - 1) % s3ImagesEp9.length];
            } else {
              const defaultS3 = [
                'projects/season3/trailer/season3_echo_library.png',
                'projects/season3/trailer/season3_final_melody.png',
                'projects/season3/trailer/SHOT_01.png',
                'projects/season3/trailer/SHOT_02.png',
                'projects/season3/trailer/SHOT_03.png',
                'projects/season3/trailer/SHOT_04.png',
                'projects/season3/trailer/SHOT_05.png',
                'projects/season3/trailer/SHOT_06.png',
                'projects/season3/trailer/SHOT_07.png',
                'projects/season3/trailer/SHOT_08.png',
                'projects/season3/trailer/SHOT_09.png',
                'projects/season3/trailer/SHOT_10.png'
              ];
              selected = defaultS3[(shotNum - 1) % defaultS3.length];
            }
          } else {
            if (epNum === 1) {
              selected = imagesEp1[(shotNum - 1) % imagesEp1.length];
            } else if (epNum === 2) {
              selected = imagesEp2[(shotNum - 1) % imagesEp2.length];
            } else if (epNum === 3) {
              selected = imagesEp3[(shotNum - 1) % imagesEp3.length];
            } else if (epNum === 4) {
              selected = imagesEp4[(shotNum - 1) % imagesEp4.length];
            } else if (epNum === 5) {
              selected = imagesEp5[(shotNum - 1) % imagesEp5.length];
            } else if (epNum === 6) {
              selected = imagesEp6[(shotNum - 1) % imagesEp6.length];
            } else if (epNum === 7) {
              selected = imagesEp7[(shotNum - 1) % imagesEp7.length];
            } else if (epNum === 8) {
              selected = imagesEp8[(shotNum - 1) % imagesEp8.length];
            } else if (epNum === 9) {
              selected = imagesEp9[(shotNum - 1) % imagesEp9.length];
            } else if (epNum === 10) {
              selected = imagesEp10[(shotNum - 1) % imagesEp10.length];
            } else if (epNum === 11) {
              selected = imagesEp11[(shotNum - 1) % imagesEp11.length];
            } else {
              selected = 'sc2_1_1_last_human.png';
            }
          }
          return selected;
        };

        try {
          const generatedPath = await this.videoProvider.generateImage(shot.video_prompt, 1280, 720);
          
          let isRealImage = false;
          if (generatedPath && fs.existsSync(generatedPath)) {
            const fileContent = fs.readFileSync(generatedPath, 'utf8').substring(0, 100);
            if (!fileContent.includes('mock-image-content')) {
              isRealImage = true;
            }
          }

          if (isRealImage && generatedPath) {
            fs.copyFileSync(generatedPath, pngPath);
            fs.copyFileSync(generatedPath, latestPngPath);
          } else {
            // Force smart placeholder
            const fallbackFilename = getSmartFallbackImage(projectId, shot.shot_id);
            const defaultThumb = path.join(process.cwd(), 'public', fallbackFilename);
            if (fs.existsSync(defaultThumb)) {
              fs.copyFileSync(defaultThumb, pngPath);
              fs.copyFileSync(defaultThumb, latestPngPath);
            }
          }
        } catch (err: any) {
          if (!allowMock) {
            console.error(`[RenderPipeline] CRITICAL: Image generation failed for shot ${shot.shot_id} and mock fallbacks are disabled!`);
            throw err;
          } else {
            console.warn(`[RenderPipeline] Warning: Generation failed, using smart fallback: ${err.message}`);
            const fallbackFilename = getSmartFallbackImage(projectId, shot.shot_id);
            const defaultThumb = path.join(process.cwd(), 'public', fallbackFilename);
            if (fs.existsSync(defaultThumb)) {
              fs.copyFileSync(defaultThumb, pngPath);
              fs.copyFileSync(defaultThumb, latestPngPath);
            }
          }
        }
      }
    }

    // Save master file to custom and root outputs dirs, and public project dir
    fs.writeFileSync(path.join(projectOutputsDir, 'production_master.json'), JSON.stringify(productionMaster, null, 2));
    fs.writeFileSync(path.join(this.outputsDir, 'production_master.json'), JSON.stringify(productionMaster, null, 2));
    fs.writeFileSync(path.join(customProjectDir, 'production_master.json'), JSON.stringify(productionMaster, null, 2));

    // Save shot list specifically for backwards compatibility
    fs.writeFileSync(path.join(projectOutputsDir, 'shot_list.json'), JSON.stringify({ shots: productionMaster.shot_list }, null, 2));
    fs.writeFileSync(path.join(this.outputsDir, 'shot_list.json'), JSON.stringify({ shots: productionMaster.shot_list }, null, 2));
    fs.writeFileSync(path.join(customProjectDir, 'shot_list.json'), JSON.stringify({ shots: productionMaster.shot_list }, null, 2));

    // Copy story_visual_report.json if exists
    const rootVisualReport = path.join(this.outputsDir, 'story_visual_report.json');
    if (fs.existsSync(rootVisualReport)) {
      fs.copyFileSync(rootVisualReport, path.join(projectOutputsDir, 'story_visual_report.json'));
      fs.copyFileSync(rootVisualReport, path.join(customProjectDir, 'story_visual_report.json'));
    }

    // Run workflow compiler (native / comfy)
    const result = await this.workflowProvider.executeWorkflow({
      projectId: projectId,
      shots: productionMaster.shot_list,
      stylePreset: productionMaster.director?.selected_flavor || 'Epic',
      musicType: productionMaster.director?.selected_music || 'epic'
    });

    // Resolve compiled files
    const compiledYoutubeSrc = projectId === 'latest' 
      ? path.join(process.cwd(), 'public', 'youtube', 'final_youtube_16x9.mp4')
      : path.join(process.cwd(), 'public', 'youtube', `${projectId}.mp4`);
      
    const compiledTiktokSrc = projectId === 'latest' 
      ? path.join(process.cwd(), 'public', 'tiktok', 'final_tiktok_9x16.mp4')
      : path.join(process.cwd(), 'public', 'tiktok', `${projectId}.mp4`);

    const destYoutube = path.join(customProjectDir, 'final_youtube_16x9.mp4');
    const destTiktok = path.join(customProjectDir, 'final_tiktok_9x16.mp4');

    if (fs.existsSync(compiledYoutubeSrc)) {
      fs.copyFileSync(compiledYoutubeSrc, destYoutube);
      // Keep root fallback copy
      fs.copyFileSync(compiledYoutubeSrc, path.join(process.cwd(), 'public', 'youtube', 'final_youtube_16x9.mp4'));
    }
    if (fs.existsSync(compiledTiktokSrc)) {
      fs.copyFileSync(compiledTiktokSrc, destTiktok);
      // Keep root fallback copy
      fs.copyFileSync(compiledTiktokSrc, path.join(process.cwd(), 'public', 'tiktok', 'final_tiktok_9x16.mp4'));
    }

    // Copy thumbnail
    const thumbnailPath = path.join(customProjectDir, 'thumbnail.png');
    const latestThumbnailPath = path.join(projectLatestDir, 'thumbnail.png');
    const shot1Path = path.join(customProjectDir, 'SHOT_01.png');
    if (fs.existsSync(shot1Path)) {
      fs.copyFileSync(shot1Path, thumbnailPath);
      fs.copyFileSync(shot1Path, latestThumbnailPath);
    } else {
      const defaultThumb = path.join(process.cwd(), 'public', 'sc2_1_1_last_human.png');
      if (fs.existsSync(defaultThumb)) {
        fs.copyFileSync(defaultThumb, thumbnailPath);
        fs.copyFileSync(defaultThumb, latestThumbnailPath);
      }
    }

    // Also copy to latest projects folder to keep it updated
    if (projectId !== 'latest') {
      const latestProjectMaster = path.join(projectLatestDir, 'production_master.json');
      const latestProjectShotList = path.join(projectLatestDir, 'shot_list.json');
      const latestProjectYoutube = path.join(projectLatestDir, 'final_youtube_16x9.mp4');
      const latestProjectTiktok = path.join(projectLatestDir, 'final_tiktok_9x16.mp4');

      if (fs.existsSync(path.join(customProjectDir, 'production_master.json'))) {
        fs.copyFileSync(path.join(customProjectDir, 'production_master.json'), latestProjectMaster);
      }
      if (fs.existsSync(path.join(customProjectDir, 'shot_list.json'))) {
        fs.copyFileSync(path.join(customProjectDir, 'shot_list.json'), latestProjectShotList);
      }
      if (fs.existsSync(destYoutube)) {
        fs.copyFileSync(destYoutube, latestProjectYoutube);
      }
      if (fs.existsSync(destTiktok)) {
        fs.copyFileSync(destTiktok, latestProjectTiktok);
      }
    }

    return {
      movieUrl: `/projects/${projectId}/final_youtube_16x9.mp4`,
      trailerUrl: `/projects/${projectId}/final_youtube_16x9.mp4`,
      shortsUrl: `/projects/${projectId}/final_tiktok_9x16.mp4`,
      thumbnailUrl: `/projects/${projectId}/thumbnail.png`
    };
  }
}
