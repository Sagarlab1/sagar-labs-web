import { runSagarStoryOS } from './index.js';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const season2Episodes = [
  {
    episode: 11,
    episodeId: "season2/s02e11",
    concept: "Temporada 2, Episodio 11: Rescatando el Amor. Escenario: El Núcleo de Datos. BROOM intenta descifrar el amor usando inteligencias artificiales y siente algo hermoso que quiere rescatar.",
  }
];

async function main() {
  console.log(`\n============================================================`);
  console.log(`🎬 PRODUCING SAGAR ANIMATION SEASON 2: EL TESORO DEL AMOR 🎬`);
  console.log(`============================================================\n`);

  const results = [];
  
  // Dry run check or normal execution
  const dryRun = process.argv.includes('--dry-run');
  
  for (const ep of season2Episodes) {
    console.log(`\n[Season 2 Coordinator] Starting Episode ${ep.episode}: ${ep.concept}`);
    
    if (dryRun) {
      console.log(`[Season 2 Coordinator] DRY RUN: Skipping actual generation for ${ep.episodeId}`);
      results.push({
        episode: ep.episode,
        episodeId: ep.episodeId,
        status: "SKIPPED (DRY RUN)",
        concept: ep.concept
      });
      continue;
    }

    try {
      // Use 'Pixar Wonder' preset to leverage more piano, strings and emotion
      const output = await runSagarStoryOS(ep.concept, 'Pixar Wonder', 'native', ep.episodeId);
      console.log(`[Season 2 Coordinator] Episode ${ep.episode} (${ep.episodeId}) completed successfully.`);
      results.push({
        episode: ep.episode,
        episodeId: ep.episodeId,
        status: "SUCCESS",
        movieUrl: output.renderedAssets?.movieUrl,
        shortsUrl: output.renderedAssets?.shortsUrl,
        thumbnailUrl: output.renderedAssets?.thumbnailUrl
      });
    } catch (error: any) {
      console.error(`[Season 2 Coordinator] Failed to generate Episode ${ep.episode}: ${error.message}`);
      results.push({
        episode: ep.episode,
        episodeId: ep.episodeId,
        status: "FAILED",
        error: error.message
      });
    }
  }

  // Write index file
  const indexDest = path.join(process.cwd(), 'public', 'projects', 'season2_index.json');
  let indexData = [];
  if (fs.existsSync(indexDest)) {
    try {
      indexData = JSON.parse(fs.readFileSync(indexDest, 'utf8'));
    } catch (e) {}
  }

  for (const r of results) {
    if (r.status === 'FAILED') continue;
    const entry = {
      episode: r.episode,
      episode_id: r.episodeId,
      project_directory: `public/projects/${r.episodeId}`,
      youtube: {
        relative_path: `/projects/${r.episodeId}/final_youtube_16x9.mp4`,
        absolute_path: path.join(process.cwd(), 'public', 'projects', r.episodeId, 'final_youtube_16x9.mp4'),
        duration_seconds: 48.58
      },
      tiktok: {
        relative_path: `/projects/${r.episodeId}/final_tiktok_9x16.mp4`,
        absolute_path: path.join(process.cwd(), 'public', 'projects', r.episodeId, 'final_tiktok_9x16.mp4'),
        duration_seconds: 48.58
      }
    };
    const idx = indexData.findIndex((item: any) => item.episode === r.episode);
    if (idx !== -1) {
      indexData[idx] = entry;
    } else {
      indexData.push(entry);
    }
  }
  indexData.sort((a: any, b: any) => a.episode - b.episode);

  fs.writeFileSync(indexDest, JSON.stringify(indexData, null, 2));
  console.log(`\n✅ Season 2 Index saved and merged to: ${indexDest}`);
  console.log(`🎬 Season 2 production orchestration completed!`);
}

main().catch(console.error);
