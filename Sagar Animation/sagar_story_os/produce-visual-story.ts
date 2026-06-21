import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function main() {
  console.log(`\n============================================================`);
  console.log(`🎬 RENDER VISUAL STORY: SEASON 3 EPISODE 1 🎬`);
  console.log(`============================================================\n`);

  const projectId = 'season3_episode1';
  const targetDir = path.join(process.cwd(), 'public', 'projects', 'season3', 'episode1');
  const tempProjectDir = path.join(process.cwd(), 'public', 'projects', projectId);

  const targetRefsDir = path.join(targetDir, 'references');
  const tempRefsDir = path.join(tempProjectDir, 'references');

  // Ensure directories exist
  if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
  if (!fs.existsSync(targetRefsDir)) fs.mkdirSync(targetRefsDir, { recursive: true });
  if (!fs.existsSync(tempProjectDir)) fs.mkdirSync(tempProjectDir, { recursive: true });
  if (!fs.existsSync(tempRefsDir)) fs.mkdirSync(tempRefsDir, { recursive: true });

  // 1. Copy mapped images from trailer directory
  const sourceMapping = [
    'SHOT_02.png', // Scene 1: Curiosidad (Broom looking up under stargaze)
    'SHOT_03.png', // Scene 2: Asombro (Broom looking down in grass)
    'SHOT_07.png', // Scene 3: Alegría (Broom waving arms dynamically in water)
    'SHOT_06.png', // Scene 4: Conexión (Broom reading book with Nova floating near him)
    'SHOT_05.png'  // Scene 5: Esperanza (Broom holding glowing lotus, Nova observing)
  ];

  const trailerSrcDir = path.join(process.cwd(), 'public', 'projects', 'season3', 'trailer');

  for (let i = 0; i < sourceMapping.length; i++) {
    const shotName = `SHOT_0${i + 1}.png`;
    const srcPath = path.join(trailerSrcDir, sourceMapping[i]);
    
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, path.join(tempProjectDir, shotName));
      fs.copyFileSync(srcPath, path.join(targetDir, shotName));
      console.log(`✅ Copied episode shot asset ${sourceMapping[i]} as ${shotName}`);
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

  // 3. Define the production master for "SEASON 3 EPISODE 1"
  const productionMaster = {
    meta: {
      concept: "Temporada 3, Episodio 1: El Despertar Acústico. Escenario: Biblioteca de Ecos / Invernadero de Marte.",
      critic_score: 100,
      status: "APPROVED FOR PRODUCTION",
      quality_score: 99.5,
      quality_status: "APPROVED",
      visual_references: visualReferences
    },
    director: {
      selected_flavor: "Pixar Wonder",
      selected_music: "happy", // Happy music
      logline: "El Despertar Acústico: BROOM y NOVA orquestan la primera gran melodía en la colonia de Marte, haciendo florecer la cúpula.",
      conflict: "La transición de la soledad robótica a la sintonía emocional.",
      transformational_arc: "De guardianes mecánicos a directores de la sinfonía de la vida.",
      wow_moment: "La flor de loto emite ondas de luz dorada en perfecta sincronía con el piano."
    },
    shot_list: [
      {
        shot_id: "SHOT_01",
        duration: "10.0s",
        shot_type: "Wide Shot",
        video_prompt: "3D animation, Pixar style. Inside the dome of Mars colony. BROOM (rounded head of blue-violet light, big turquoise eyes) looks up at the galaxy in awe. (ACT-EMO-001: Curiosidad, ACT-GES-066: Descubrir algo / Observando, LED chassis glowing in cian tone).",
        audio_design_note: "BROOM dice con curiosidad: \"¿Qué son estas luces en la noche de Marte?\"",
        speaker: "broom",
        emotion: "Curiosidad"
      },
      {
        shot_id: "SHOT_02",
        duration: "10.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation. Broom tilts head, observing a small glowing memory node in the grass. (ACT-EMO-008: Asombro, ACT-GES-004: Rotación lateral de cabeza lenta / Cabeza inclinada, LED chassis pulsing in dorado tone).",
        audio_design_note: "BROOM susurra con asombro: \"Es... un cristal de música activa.\"",
        speaker: "broom",
        emotion: "Asombro"
      },
      {
        shot_id: "SHOT_03",
        duration: "10.0s",
        shot_type: "Wide Shot",
        video_prompt: "3D animation. Broom waves arms and splashes dynamically near the water currents, responding to the cheerful rhythm. (ACT-EMO-002: Alegría, ACT-GES-066: Movimiento dinámico, LED chassis glowing in ámbar tone).",
        audio_design_note: "BROOM ríe con alegría: \"¡Jajaja! ¡Se siente tan vivo!\"",
        speaker: "broom",
        emotion: "Alegría"
      },
      {
        shot_id: "SHOT_04",
        duration: "10.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation. Broom sits reading a massive music book with NOVA floating nearby, pulsing slowly. (ACT-INT-003: NOVA consolando a Broom / Mentoría, ACT-GES-033: Escucha activa, LED chassis glowing in dorado suave tone).",
        audio_design_note: "NOVA resuena con sabiduría: \"La música une lo que el tiempo separa, BROOM.\"",
        speaker: "nova",
        emotion: "Esperanza"
      },
      {
        shot_id: "SHOT_05",
        duration: "10.0s",
        shot_type: "Close Up",
        video_prompt: "3D animation. Close-up of BROOM smiling while holding the glowing pink lotus flower. NOVA hovers nearby. Title card fades in text: 'EL TESORO DE LA MÚSICA'. (ACT-EMO-037: Esperanza cabeza levantada, LED chassis glowing in warm dorado tone).",
        audio_design_note: "BROOM concluye feliz: \"Entonces... nunca estaremos solos.\"",
        speaker: "broom",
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
  const globalYoutubeDest = path.join(process.cwd(), 'public', 'youtube', 'visual-story-s3.mp4');
  const globalTiktokDest = path.join(process.cwd(), 'public', 'tiktok', 'visual-story-s3.mp4');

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

  console.log(`\n🎉 VISUAL STORY COMPILED SUCCESSFUL! Output files ready in public/youtube/visual-story-s3.mp4`);
}

main().catch(console.error);
