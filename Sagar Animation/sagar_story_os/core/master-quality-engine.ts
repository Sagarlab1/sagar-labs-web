import { GoogleGenAI } from '@google/genai';
import { StoryQualityEngineV3 } from './story-quality-engine.js';
import { VisualBeautyEngine } from './visual-beauty-engine.js';
import { EmotionalImpactEngine } from './emotional-impact-engine.js';

export interface MasterScores {
  visualQuality: number;
  storyQuality: number;
  emotionalQuality: number;
  characterQuality: number;
  audioQuality: number;
  cinematicQuality: number;
}

export interface MasterQualityReport {
  scores: MasterScores;
  masterScore: number;
  status: 'APPROVED_FOR_PUBLICATION' | 'BLOCKED_UNDER_THRESHOLD';
  breakdown: string;
}

export class MasterQualityEngine {
  private storyQualityEngine: StoryQualityEngineV3;
  private visualBeautyEngine: VisualBeautyEngine;
  private emotionalImpactEngine: EmotionalImpactEngine;

  constructor(apiKey?: string) {
    this.storyQualityEngine = new StoryQualityEngineV3(apiKey);
    this.visualBeautyEngine = new VisualBeautyEngine(apiKey);
    this.emotionalImpactEngine = new EmotionalImpactEngine(apiKey);
  }

  // Evaluates a story and its scene layouts across all 6 axes, outputting the Master Score
  async evaluateMasterQuality(storyMaster: any): Promise<MasterQualityReport> {
    console.log(`[MasterQualityEngine] Evaluating full screenplay and visual layout master...`);

    // 1. Evaluate Story Quality
    const storyReport = await this.storyQualityEngine.evaluateStory(storyMaster);
    
    // 2. Evaluate Visual and Composition Beauty for shots
    let sumVisual = 0;
    for (const shot of storyMaster.shot_list || []) {
      const visualReport = await this.visualBeautyEngine.evaluateBeauty(shot.video_prompt);
      sumVisual += visualReport.averageScore;
    }
    const visualScore = storyMaster.shot_list?.length ? Math.round(sumVisual / storyMaster.shot_list.length) : 88;

    // 3. Evaluate Emotional Impact
    let sumEmotional = 0;
    for (const shot of storyMaster.shot_list || []) {
      const emoReport = await this.emotionalImpactEngine.analyzeSceneImpact(shot.video_prompt, shot.audio_design_note || '');
      sumEmotional += emoReport.averageScore;
    }
    const emotionalScore = storyMaster.shot_list?.length ? Math.round(sumEmotional / storyMaster.shot_list.length) : 87;

    // 4. Calculate Character Quality (continuity descriptors)
    let characterScore = 85;
    if (storyMaster.shot_list && storyMaster.shot_list.every((s: any) => s.video_prompt.toLowerCase().includes('luz cian'))) {
      characterScore = 95; // highly consistent descriptions
    }

    // 5. Calculate Audio and Pacing Quality
    let audioScore = 88;
    if (storyMaster.shot_list && storyMaster.shot_list.every((s: any) => s.audio_design_note && s.audio_design_note.includes('SFX:'))) {
      audioScore = 93; // detailed sound design instructions
    }

    // 6. Calculate Cinematic Camera and Lighting quality
    let cinematicScore = 86;
    if (storyMaster.shot_list && storyMaster.shot_list.every((s: any) => s.directedCamera)) {
      cinematicScore = 95; // explicit virtual director directives
    }

    const scores: MasterScores = {
      visualQuality: visualScore,
      storyQuality: storyReport.averageScore,
      emotionalQuality: emotionalScore,
      characterQuality: characterScore,
      audioQuality: audioScore,
      cinematicQuality: cinematicScore
    };

    const totalSum = Object.values(scores).reduce((a, b) => a + b, 0);
    const masterScore = Math.round((totalSum / 6) * 10) / 10;

    // Strict 90+ check
    const status = masterScore >= 90 ? 'APPROVED_FOR_PUBLICATION' : 'BLOCKED_UNDER_THRESHOLD';
    
    const breakdown = `Master Score: ${masterScore}/100. [Visual: ${visualScore}, Story: ${storyReport.averageScore}, Emotion: ${emotionalScore}, Character: ${characterScore}, Audio: ${audioScore}, Cinematic: ${cinematicScore}]. Status: ${status}`;
    
    console.log(`[MasterQualityEngine] Result: ${breakdown}`);

    return {
      scores,
      masterScore,
      status,
      breakdown
    };
  }
}
