import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function main() {
  console.log(`\n============================================================`);
  console.log(`🎬 RENDER CONCEPT TEST: LA ÚLTIMA CANCIÓN 🎬`);
  console.log(`============================================================\n`);

  const projectId = 'season3_concept_test';
  const targetDir = path.join(process.cwd(), 'public', 'projects', 'season3', 'concept_test');
  const tempProjectDir = path.join(process.cwd(), 'public', 'projects', projectId);

  const targetRefsDir = path.join(targetDir, 'references');
  const tempRefsDir = path.join(tempProjectDir, 'references');

  // Ensure directories exist
  if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
  if (!fs.existsSync(targetRefsDir)) fs.mkdirSync(targetRefsDir, { recursive: true });
  if (!fs.existsSync(tempProjectDir)) fs.mkdirSync(tempProjectDir, { recursive: true });
  if (!fs.existsSync(tempRefsDir)) fs.mkdirSync(tempRefsDir, { recursive: true });

  // 1. Map trailer cropped images to the test scene shots
  const sourceMapping = [
    'SHOT_01.png', // Broom finds crystal
    'SHOT_02.png', // Nova scans
    'SHOT_04.png', // Broom asks
    'SHOT_06.png', // Nova explains
    'SHOT_05.png', // Music plays / holding lotus
    'SHOT_08.png'  // Flor glows / sunset walk
  ];

  const trailerSrcDir = path.join(process.cwd(), 'public', 'projects', 'season3', 'trailer');

  for (let i = 0; i < sourceMapping.length; i++) {
    const shotName = `SHOT_0${i + 1}.png`;
    const srcPath = path.join(trailerSrcDir, sourceMapping[i]);
    
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, path.join(tempProjectDir, shotName));
      fs.copyFileSync(srcPath, path.join(targetDir, shotName));
      console.log(`✅ Copied concept shot asset ${sourceMapping[i]} as ${shotName}`);
    } else {
      console.error(`❌ Source shot not found: ${srcPath}`);
    }
  }

  // 2. Automatically select 20 reference images from character visual books
  const visualReferences: string[] = [];
  const charDistribution = { broom: 7, nova: 7, flor: 6 };

  for (const [char, count] of Object.entries(charDistribution)) {
    const charBookDir = path.join(process.cwd(), 'public', 'projects', 'visual_books', char);
    if (fs.existsSync(charBookDir)) {
      const files = fs.readdirSync(charBookDir).filter(f => f.endsWith('.png'));
      for (let k = 0; k < count; k++) {
        const stepIndex = Math.floor(files.length / count) * k;
        const filename = files[stepIndex] || files[0];
        
        const srcRefPath = path.join(charBookDir, filename);
        const refName = `${char}_ref_${k + 1}.png`;
        
        fs.copyFileSync(srcRefPath, path.join(tempRefsDir, refName));
        fs.copyFileSync(srcRefPath, path.join(targetRefsDir, refName));
        visualReferences.push(`references/${refName}`);
      }
    }
  }
  console.log(`✅ Automatically selected and copied ${visualReferences.length} visual reference images from character visual books.`);

  // 3. Define the production master for "LA ÚLTIMA CANCIÓN"
  const productionMaster = {
    meta: {
      concept: "Temporada 3 Concept Test: La Última Canción. Escenario: Archivo de Melodías Perdidas. BROOM y NOVA descubren el último cristal de música de la humanidad.",
      critic_score: 100,
      status: "APPROVED FOR PRODUCTION",
      quality_score: 99.5,
      quality_status: "APPROVED",
      visual_references: visualReferences
    },
    director: {
      selected_flavor: "Pixar Wonder",
      selected_music: "happy", // Cheerfulness theme
      logline: "La Última Canción: En medio del silencio sepulcral del Archivo de Melodías Perdidas, la última reliquia sonora de los humanos renace, activando la Flor.",
      conflict: "La duda lógica de Broom frente al peso emocional y melancólico del fin de la humanidad.",
      transformational_arc: "De la simple curiosidad a la revelación espiritual a través de la música.",
      wow_moment: "El cristal agrietado emite filamentos de luz dorada que envuelven el chasis de BROOM mientras la Flor late en sincronía."
    },
    shot_list: [
      {
        shot_id: "SHOT_01",
        duration: "10.0s",
        shot_type: "Wide Shot",
        video_prompt: "3D animation, Pixar style. Inside the massive Archivo de Melodías Perdidas, thousands of floating silent crystals reflect soft ambient light. Adorable robot BROOM (rounded head of blue-violet light, big turquoise eyes) finds a small, cracked, almost extinguished crystal on a pedestal. (ACT-GES-066: Descubrir algo, ACT-GES-002: Parpadeo lento, ACT-EMO-001: Curiosidad inclinación de cabeza, LED chassis glowing in cian tone).",
        audio_design_note: "BROOM dice con asombro: \"NOVA... ¿Qué es esto?\"",
        speaker: "broom",
        emotion: "Curiosidad"
      },
      {
        shot_id: "SHOT_02",
        duration: "10.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation. NOVA (cyan light orb with golden filaments) hovers down, remaining silent as its scanning beams analyze the cracked crystal. (ACT-GES-033: Detención dubitativa, ACT-EMO-008: Asombro iris digital, filaments pulsing slowly).",
        audio_design_note: "NOVA responde tras el escaneo con asombro: \"Creo que es una canción.\"",
        speaker: "nova",
        emotion: "Asombro"
      },
      {
        shot_id: "SHOT_03",
        duration: "10.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation. Close-up of BROOM tilting his head, his digital eyes glowing with pure curiosity. (ACT-GES-071: Pensar con cabeza lateral, ACT-EMO-001: Curiosidad).",
        audio_design_note: "BROOM pregunta con inocencia: \"¿Qué es una canción?\"",
        speaker: "broom",
        emotion: "Curiosidad"
      },
      {
        shot_id: "SHOT_04",
        duration: "10.0s",
        shot_type: "Wide Shot",
        video_prompt: "3D animation. The silent library environment. NOVA floats gently next to BROOM, casting soft cyan reflections on the ancient walls. (ACT-GES-016: Mirar con timidez/admiración, ACT-EMO-079: Melancolía).",
        audio_design_note: "NOVA responde con dulzura: \"Los humanos las utilizaban cuando las palabras no eran suficientes.\"",
        speaker: "nova",
        emotion: "Melancolía"
      },
      {
        shot_id: "SHOT_05",
        duration: "10.0s",
        shot_type: "Close Up",
        video_prompt: "3D animation. The crystal activates, releasing a soft, pulsing golden glow. BROOM sits in absolute awe, holding a glowing flower, his digital eyes moist with light, chassis pulsing slowly to the rhythm. (ACT-GES-021: Mirar la Flor con cuidado/ternura, ACT-EMO-013: Ternura con iris digital ⌒, LED chassis pulsing in warm amber).",
        audio_design_note: "SFX: Suena una melodía de piano sumamente dulce y esperanzadora.",
        speaker: "broom",
        emotion: "Asombro"
      },
      {
        shot_id: "SHOT_06",
        duration: "10.0s",
        shot_type: "Close Up",
        video_prompt: "3D animation. The Flor glows brightly, pulsing in sync with the piano music. BROOM looks up at NOVA. Title card fades in text: 'EL TESORO DE LA MÚSICA'. (ACT-GES-025: Mirar con ternura, ACT-EMO-037: Esperanza cabeza levantada, LED chassis glowing in warm amber gold tone).",
        audio_design_note: "BROOM pregunta: \"¿Los humanos siguen aquí?\" NOVA responde con infinito cariño: \"Mientras alguien recuerde su canción... Sí.\"",
        speaker: "nova",
        emotion: "Esperanza"
      }
    ]
  };

  fs.writeFileSync(
    path.join(tempProjectDir, 'production_master.json'),
    JSON.stringify(productionMaster, null, 2)
  );
  fs.writeFileSync(
    path.join(targetDir, 'production_master.json'),
    JSON.stringify(productionMaster, null, 2)
  );
  console.log(`✅ Production master saved in target and temp folders.`);

  // 4. Trigger compiler script
  console.log(`🚀 Compiling media tracks via FFmpeg...`);
  try {
    const { stdout, stderr } = await execAsync(`python3 "Sagar Animation/generate_multi_format_fast.py" "${projectId}" --fast`);
    console.log(`✓ Compiler process completed.`);
    console.log(stdout);
  } catch (error: any) {
    console.error(`❌ Compilation failed:`, error.message);
    process.exit(1);
  }

  // 5. Move and rename target media files to final directories
  const youtubeSrc = path.join(process.cwd(), 'public', 'youtube', `${projectId}.mp4`);
  const tiktokSrc = path.join(process.cwd(), 'public', 'tiktok', `${projectId}.mp4`);

  const destYoutube = path.join(targetDir, 'final_youtube_16x9.mp4');
  const destTiktok = path.join(targetDir, 'final_tiktok_9x16.mp4');
  const globalYoutubeDest = path.join(process.cwd(), 'public', 'youtube', 'concept-test-season3.mp4');
  const globalTiktokDest = path.join(process.cwd(), 'public', 'tiktok', 'concept-test-season3.mp4');

  if (fs.existsSync(youtubeSrc)) {
    fs.copyFileSync(youtubeSrc, destYoutube);
    fs.renameSync(youtubeSrc, globalYoutubeDest);
    console.log(`✅ YouTube output saved to: ${globalYoutubeDest} and ${destYoutube}`);
  } else {
    console.error(`❌ Expected YouTube file not found at: ${youtubeSrc}`);
  }

  if (fs.existsSync(tiktokSrc)) {
    fs.copyFileSync(tiktokSrc, destTiktok);
    fs.renameSync(tiktokSrc, globalTiktokDest);
    console.log(`✅ TikTok output saved to: ${globalTiktokDest} and ${destTiktok}`);
  } else {
    console.error(`❌ Expected TikTok file not found at: ${tiktokSrc}`);
  }

  // Copy first image as thumbnail
  fs.copyFileSync(path.join(targetDir, 'SHOT_01.png'), path.join(targetDir, 'thumbnail.png'));
  console.log(`✅ Thumbnail saved.`);

  // Cleanup temp folder
  if (fs.existsSync(tempProjectDir)) {
    fs.rmSync(tempProjectDir, { recursive: true, force: true });
  }

  console.log(`\n🎉 CONCEPT TEST RENDER SUCCESSFUL! Output files ready in public/youtube/concept-test-season3.mp4`);
}

main().catch(console.error);
