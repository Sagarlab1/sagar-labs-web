import fs from 'fs';
import path from 'path';

export interface SocialMetrics {
  views: number;
  watch_time: number; // in seconds
  retention: number;  // percentage 0-100
  likes: number;
  comments: number;
  shares: number;
}

export interface ProjectAnalytics {
  projectId: string;
  title: string;
  episode: number;
  universe: string;
  characters: string[];
  emotions: string[];
  qualityScore: number;
  date: number;
  metrics: {
    youtube: SocialMetrics;
    tiktok: SocialMetrics;
    instagram: SocialMetrics;
  };
}

export interface CalculatedScores {
  engagementScore: number;       // (likes + comments * 2 + shares * 3) / views * 100
  retentionScore: number;        // retention directly
  viralityScore: number;         // (shares / views) * 100
  emotionalResonanceScore: number; // (likes + comments) / views * 100
}

export class AudienceIntelligenceEngine {
  private analyticsPath: string;
  private reportPath: string;

  constructor() {
    const outputsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs');
    if (!fs.existsSync(outputsDir)) {
      fs.mkdirSync(outputsDir, { recursive: true });
    }
    this.analyticsPath = path.join(outputsDir, 'audience_analytics.json');
    this.reportPath = path.join(outputsDir, 'audience_report.json');
    this.ensureFilesExist();
  }

  private ensureFilesExist() {
    if (!fs.existsSync(this.analyticsPath)) {
      fs.writeFileSync(this.analyticsPath, JSON.stringify([], null, 2));
    }
    if (!fs.existsSync(this.reportPath)) {
      const initialReport = {
        topUniverses: [],
        topCharacters: [],
        topStories: [],
        topEmotions: [],
        recommendations: {
          themes: ["Longevidad epigenética", "Despertar cuántico", "TRIZ lógica"],
          characters: ["NOVA"],
          endings: ["Cierre de esperanza y renacimiento biológico"],
          emotions: ["Asombro", "Trascendencia"]
        }
      };
      fs.writeFileSync(this.reportPath, JSON.stringify(initialReport, null, 2));
    }
  }

  getAnalytics(): ProjectAnalytics[] {
    try {
      const data = fs.readFileSync(this.analyticsPath, 'utf-8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  saveAnalytics(analytics: ProjectAnalytics[]): void {
    fs.writeFileSync(this.analyticsPath, JSON.stringify(analytics, null, 2));
    this.rebuildReport(analytics);
  }

  calculateScores(proj: ProjectAnalytics): CalculatedScores {
    // Sum metrics across platforms
    let totalViews = 0;
    let totalLikes = 0;
    let totalComments = 0;
    let totalShares = 0;
    let totalRetention = 0;
    let platformsCount = 0;

    const platforms = [proj.metrics.youtube, proj.metrics.tiktok, proj.metrics.instagram];
    for (const p of platforms) {
      if (p.views > 0) {
        totalViews += p.views;
        totalLikes += p.likes;
        totalComments += p.comments;
        totalShares += p.shares;
        totalRetention += p.retention;
        platformsCount++;
      }
    }

    if (totalViews === 0) {
      return { engagementScore: 0, retentionScore: 0, viralityScore: 0, emotionalResonanceScore: 0 };
    }

    const engagementScore = ((totalLikes + totalComments * 2 + totalShares * 3) / totalViews) * 100;
    const retentionScore = platformsCount > 0 ? totalRetention / platformsCount : 0;
    const viralityScore = (totalShares / totalViews) * 100;
    const emotionalResonanceScore = ((totalLikes + totalComments) / totalViews) * 100;

    return {
      engagementScore: Math.round(engagementScore * 10) / 10,
      retentionScore: Math.round(retentionScore * 10) / 10,
      viralityScore: Math.round(viralityScore * 10) / 10,
      emotionalResonanceScore: Math.round(emotionalResonanceScore * 10) / 10
    };
  }

  importMetrics(projectId: string, title: string, episode: number, universe: string, characters: string[], emotions: string[], qualityScore: number, metrics: ProjectAnalytics['metrics']) {
    const list = this.getAnalytics();
    const existingIndex = list.findIndex(p => p.projectId === projectId);
    
    const entry: ProjectAnalytics = {
      projectId,
      title,
      episode,
      universe,
      characters,
      emotions,
      qualityScore,
      date: Date.now(),
      metrics
    };

    if (existingIndex !== -1) {
      list[existingIndex] = entry;
    } else {
      list.push(entry);
    }

    this.saveAnalytics(list);
  }

  private rebuildReport(analytics: ProjectAnalytics[]) {
    if (analytics.length === 0) return;

    // Aggregate metrics for Top Universes
    const universeStats: Record<string, { totalEngagement: number; count: number }> = {};
    const characterStats: Record<string, { totalEngagement: number; count: number }> = {};
    const emotionStats: Record<string, { totalEngagement: number; count: number }> = {};
    const storyList: any[] = [];

    for (const proj of analytics) {
      const scores = this.calculateScores(proj);
      storyList.push({
        projectId: proj.projectId,
        title: proj.title,
        engagementScore: scores.engagementScore,
        viralityScore: scores.viralityScore,
        retentionScore: scores.retentionScore
      });

      // Universe stats
      if (proj.universe) {
        if (!universeStats[proj.universe]) universeStats[proj.universe] = { totalEngagement: 0, count: 0 };
        universeStats[proj.universe].totalEngagement += scores.engagementScore;
        universeStats[proj.universe].count++;
      }

      // Character stats
      for (const char of proj.characters || []) {
        if (!characterStats[char]) characterStats[char] = { totalEngagement: 0, count: 0 };
        characterStats[char].totalEngagement += scores.engagementScore;
        characterStats[char].count++;
      }

      // Emotion stats
      for (const emo of proj.emotions || []) {
        if (!emotionStats[emo]) emotionStats[emo] = { totalEngagement: 0, count: 0 };
        emotionStats[emo].totalEngagement += scores.engagementScore;
        emotionStats[emo].count++;
      }
    }

    const topUniverses = Object.entries(universeStats)
      .map(([name, stat]) => ({ name, engagement: Math.round((stat.totalEngagement / stat.count) * 10) / 10 }))
      .sort((a, b) => b.engagement - a.engagement);

    const topCharacters = Object.entries(characterStats)
      .map(([name, stat]) => ({ name, engagement: Math.round((stat.totalEngagement / stat.count) * 10) / 10 }))
      .sort((a, b) => b.engagement - a.engagement);

    const topEmotions = Object.entries(emotionStats)
      .map(([name, stat]) => ({ name, engagement: Math.round((stat.totalEngagement / stat.count) * 10) / 10 }))
      .sort((a, b) => b.engagement - a.engagement);

    const topStories = storyList.sort((a, b) => b.engagementScore - a.engagementScore).slice(0, 5);

    // Formulate recommendations
    const recommendations = {
      themes: topUniverses.length > 0 ? topUniverses.slice(0, 2).map(u => u.name) : ["Longevidad epigenética", "Despertar cuántico"],
      characters: topCharacters.length > 0 ? topCharacters.slice(0, 2).map(c => c.name) : ["NOVA"],
      endings: ["Cierre de esperanza y renacimiento biológico"],
      emotions: topEmotions.length > 0 ? topEmotions.slice(0, 2).map(e => e.name) : ["Asombro", "Trascendencia"]
    };

    const report = {
      topUniverses,
      topCharacters,
      topStories,
      topEmotions,
      recommendations
    };

    fs.writeFileSync(this.reportPath, JSON.stringify(report, null, 2));
    // Also save copy in project public projects
    const publicPath = path.join(process.cwd(), 'public', 'projects', 'audience_report.json');
    fs.writeFileSync(publicPath, JSON.stringify(report, null, 2));
  }
}
