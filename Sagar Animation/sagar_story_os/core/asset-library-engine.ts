import fs from 'fs';
import path from 'path';

export interface AssetMap {
  [characterId: string]: {
    [poseOrEmotion: string]: string;
  };
}

export class AssetLibraryEngine {
  private library: AssetMap;
  private libPath: string;

  constructor() {
    this.libPath = path.join(process.cwd(), 'public', 'projects', 'asset-library.json');
    this.library = this.loadLibrary();
  }

  private loadLibrary(): AssetMap {
    if (fs.existsSync(this.libPath)) {
      try {
        return JSON.parse(fs.readFileSync(this.libPath, 'utf8'));
      } catch (e) {
        console.error('[AssetLibraryEngine] Error parsing library json:', e);
      }
    }
    return {};
  }

  getAsset(characterId: string, poseOrEmotion: string): string {
    const charId = characterId.toLowerCase();
    const poseKey = poseOrEmotion.toLowerCase().replace(/\s+/g, '_');
    
    const charLibrary = this.library[charId];
    if (!charLibrary) {
      console.warn(`[AssetLibraryEngine] Character not found in library: ${characterId}. Falling back to default.`);
      return charId === 'broom' 
        ? '/assets/characters/broom/broom_fallback_01.png'
        : '/assets/characters/nova/nova_fallback_01.png';
    }

    const assetPath = charLibrary[poseKey] || charLibrary.frontal || Object.values(charLibrary)[0];
    
    // Enforce Visual Consistency Lock Rules
    this.verifyVisualLock(assetPath, charId);
    return assetPath;
  }

  private verifyVisualLock(assetPath: string, characterId: string): void {
    const lowerPath = assetPath.toLowerCase();
    
    // 1. Prohibited placeholders
    const prohibited = ['sc2_1_1', 'placeholder', 'steampunk', 'broom_escoba', 'last_human'];
    if (prohibited.some(p => lowerPath.includes(p))) {
      throw new Error(`[VisualConsistencyLock] CRITICAL ERROR: Asset path contains prohibited placeholders: ${assetPath}`);
    }

    // 2. strict path boundary character validation
    if (characterId === 'nova' && !lowerPath.includes('nova')) {
      throw new Error(`[VisualConsistencyLock] CRITICAL ERROR: NOVA is mapped to non-NOVA asset path: ${assetPath}`);
    }
    if (characterId === 'broom' && !lowerPath.includes('broom')) {
      throw new Error(`[VisualConsistencyLock] CRITICAL ERROR: BROOM is mapped to non-BROOM asset path: ${assetPath}`);
    }
  }
}
