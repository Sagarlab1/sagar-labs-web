import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export interface ValidationResult {
  success: boolean;
  errors: string[];
}

export class AssetValidationEngine {
  static PROHIBITED_PATTERNS = [
    /sc2_1_1_last_human\.png/,
    /sc2_1_2_neon_city\.png/,
    /sc2_1_3_observing\.png/,
    /sc2_1_4_city_view\.png/,
    /sc2_2_1_the_illness\.png/,
    /sc2_2_2_connection\.png/,
    /sc2_2_3_departure\.png/,
    /sc2_2_4_heart\.png/,
    /sc2_3_1_mourning\.png/,
    /sc2_3_2_awakening\.png/,
    /sc2_3_3_legacy\.png/,
    /sc2_3_4_hope\.png/
  ];

  static PROHIBITED_SIZE = 1039762; // Size of old man image

  static validate(productionMaster: any, projectDir: string): ValidationResult {
    const errors: string[] = [];
    const shotList = productionMaster.shot_list || [];

    if (shotList.length === 0) {
      errors.push("No shots found in production master.");
    }

    // Determine the main character (defaults to NOVA or based on productionMaster metadata)
    let mainCharacter = 'nova';
    const concept = (productionMaster.meta?.concept || '').toLowerCase();
    const logline = (productionMaster.director?.logline || '').toLowerCase();
    
    // Check if the concept or logline contains 'broom'
    if (concept.includes('broom') || logline.includes('broom')) {
      mainCharacter = 'broom';
    }

    // Strict Character Identity Verification for BROOM in video prompts
    if (mainCharacter === 'broom') {
      const violations = [
        'steampunk', 'robot', 'brass', 'escoba', 'broomstick', 
        'adulto', 'anciano', 'elderly', 'old man', 'cyan sphere', 'mature ai'
      ];
      shotList.forEach((shot: any, index: number) => {
        const promptText = (shot.video_prompt || '').toLowerCase();
        const shotId = shot.shot_id || `SHOT_${index + 1}`;
        violations.forEach(v => {
          if (promptText.includes(v)) {
            errors.push(`Shot ${shotId}: Character identity violation. BROOM cannot contain steampunk, robot, brass, escoba, adult, old man, or mature sphere characteristics. Violated concept: "${v}"`);
          }
        });
      });
    }

    shotList.forEach((shot: any, index: number) => {
      const shotId = shot.shot_id || `SHOT_${index + 1}`;
      const imgPath = path.join(projectDir, `${shotId}.png`);
      
      // 1. Check path exists
      if (!fs.existsSync(imgPath)) {
        errors.push(`Shot ${shotId}: Visual asset does not exist at ${imgPath}`);
      } else {
        // 2. Check size and prohibited patterns
        const stats = fs.statSync(imgPath);
        if (stats.size === this.PROHIBITED_SIZE) {
          errors.push(`Shot ${shotId}: Prohibited old-man placeholder detected (matching size ${this.PROHIBITED_SIZE} bytes)`);
        }

        const normPath = imgPath.replace(/\\/g, '/');
        for (const pattern of this.PROHIBITED_PATTERNS) {
          if (pattern.test(normPath)) {
            errors.push(`Shot ${shotId}: Prohibited placeholder pattern detected: ${normPath}`);
            break;
          }
        }

        // 3. Check character-specific fallbacks policy
        const content = normPath.toLowerCase();
        if (mainCharacter === 'nova') {
          // If the image is a fallback, it must be from characters/nova
          if (content.includes('fallback') && !content.includes('characters/nova')) {
            errors.push(`Shot ${shotId}: Fallback policy violation. Main character is NOVA but fallback is from outside characters/nova: ${normPath}`);
          }
        } else if (mainCharacter === 'broom') {
          if (content.includes('fallback') && !content.includes('characters/broom')) {
            errors.push(`Shot ${shotId}: Fallback policy violation. Main character is BROOM but fallback is from outside characters/broom: ${normPath}`);
          }
        }
      }
    });

    return {
      success: errors.length === 0,
      errors
    };
  }
}

// Enable standalone CLI execution
const isMain = process.argv[1] && (
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))
);

if (isMain) {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error("Usage: node asset-validation-engine.js <path_to_production_master> <project_dir>");
    process.exit(1);
  }

  const masterPath = path.resolve(args[0]);
  const projectDir = path.resolve(args[1]);

  if (!fs.existsSync(masterPath)) {
    console.error(`Error: Production master config file not found at ${masterPath}`);
    process.exit(1);
  }

  try {
    const data = JSON.parse(fs.readFileSync(masterPath, 'utf8'));
    const result = AssetValidationEngine.validate(data, projectDir);
    if (!result.success) {
      console.error("Asset validation failed: wrong fallback detected.");
      result.errors.forEach(err => console.error(`  - ${err}`));
      process.exit(1);
    } else {
      console.log("✅ Asset validation passed successfully. Ready for compilation.");
      process.exit(0);
    }
  } catch (err: any) {
    console.error(`Exception during validation: ${err.message}`);
    process.exit(1);
  }
}
