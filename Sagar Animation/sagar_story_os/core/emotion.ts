export interface EmotionalMetrics {
  tension: number;      // 0.0 - 1.0
  curiosity: number;    // 0.0 - 1.0
  wonder: number;       // 0.0 - 1.0
  sadness: number;      // 0.0 - 1.0
  hope: number;         // 0.0 - 1.0
}

export class EmotionEngine {
  calculateDynamicCurve(scenesCount: number, baseFlavor: string): EmotionalMetrics[] {
    const curves: EmotionalMetrics[] = [];
    
    for (let i = 0; i < scenesCount; i++) {
      const progress = i / (scenesCount - 1);
      
      // Plot curves based on cinematic progression formulas
      let tension = 0.2 + 0.6 * Math.sin(progress * Math.PI);
      let curiosity = 0.8 - 0.5 * progress;
      let wonder = baseFlavor === 'Epic' ? 0.3 + 0.7 * progress : 0.2 + 0.4 * progress;
      let sadness = 0.5 * Math.sin(progress * Math.PI * 0.8);
      let hope = 0.1 + 0.9 * Math.pow(progress, 2);

      curves.push({
        tension: parseFloat(tension.toFixed(2)),
        curiosity: parseFloat(curiosity.toFixed(2)),
        wonder: parseFloat(wonder.toFixed(2)),
        sadness: parseFloat(sadness.toFixed(2)),
        hope: parseFloat(hope.toFixed(2))
      });
    }
    
    return curves;
  }
}
