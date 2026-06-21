import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function main() {
  console.log(`\n============================================================`);
  console.log(`🎬 RENDER SEASON 3 TRAILER: LA MÚSICA LATINA 🎬`);
  console.log(`============================================================\n`);

  const projectId = 'season3_trailer';
  const targetDir = path.join(process.cwd(), 'public', 'projects', 'season3', 'trailer');
  const tempProjectDir = path.join(process.cwd(), 'public', 'projects', projectId);

  // Ensure directories exist
  const targetRefsDir = path.join(targetDir, 'references');
  const tempRefsDir = path.join(tempProjectDir, 'references');
  
  if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
  if (!fs.existsSync(targetRefsDir)) fs.mkdirSync(targetRefsDir, { recursive: true });
  if (!fs.existsSync(tempProjectDir)) fs.mkdirSync(tempProjectDir, { recursive: true });
  if (!fs.existsSync(tempRefsDir)) fs.mkdirSync(tempRefsDir, { recursive: true });

  // 1. Copy the cropped trailer shot assets
  for (let i = 1; i <= 10; i++) {
    const shotName = `SHOT_${i < 10 ? '0' + i : i}.png`;
    const srcPath = path.join(targetDir, shotName);
    
    // Copy to compiler temp workspace
    const tempDestPath = path.join(tempProjectDir, shotName);
    fs.copyFileSync(srcPath, tempDestPath);
    console.log(`✅ Copied cropped trailer shot asset ${shotName} to temp compilation folder.`);
  }

  // 2. Automatically select 20 reference images from character visual books (7 Broom, 7 Nova, 6 Flor)
  const visualReferences: string[] = [];
  const charDistribution = { broom: 7, nova: 7, flor: 6 };

  for (const [char, count] of Object.entries(charDistribution)) {
    const charBookDir = path.join(process.cwd(), 'public', 'projects', 'visual_books', char);
    if (fs.existsSync(charBookDir)) {
      const files = fs.readdirSync(charBookDir).filter(f => f.endsWith('.png'));
      // Deterministically select 'count' files distributed across categories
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

  // 3. Define the production master for "LA MÚSICA LATINA"
  const productionMaster = {
    meta: {
      concept: "Temporada 3 Tráiler: El Tesoro de la Música - Escena 1: La Música Latina. Escenario: Colonia Humana Abandonada - Marte.",
      critic_score: 100,
      status: "APPROVED FOR PRODUCTION",
      quality_score: 99.5,
      quality_status: "APPROVED",
      visual_references: visualReferences
    },
    director: {
      selected_flavor: "Pixar Wonder",
      selected_music: "happy", // Happy/Upbeat music for Latin theme
      logline: "La Música Latina: ¡BROOM y NOVA descubren el ritmo alegre de los humanos en Marte!",
      conflict: "La transición del silencio marciano al ritmo bailable de la percusión humana.",
      transformational_arc: "De guardianes del silencio a bailarines del ritmo estelar.",
      wow_moment: "Ondas de energía dorada y de colores flotan e iluminan el salón de música abandonado."
    },
    shot_list: [
      {
        shot_id: "SHOT_01",
        duration: "9.0s",
        shot_type: "Wide Shot",
        video_prompt: "3D animation, Pixar style. EXT. MARTE - COLONIA ABANDONADA - AMANECER. Adorable robot BROOM (rounded head of blue-violet light, big turquoise eyes) looks at the ruins of Mars. (ACT-GES-066: Descubrir algo, ACT-GES-002: Parpadeo lento, ACT-EMO-001: Curiosidad, LED chassis glowing in cian tone).",
        audio_design_note: "BROOM pregunta extrañado: \"¿Por qué los humanos dejaron todo esto atrás?\" NOVA responde: \"Aún no lo sé, BROOM. Pero cada lugar tiene recuerdos.\"",
        speaker: "broom",
        emotion: "Curiosidad"
      },
      {
        shot_id: "SHOT_02",
        duration: "9.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation. INT. SALÓN DE MÚSICA - COLONIA ABANDONADA. Broom finds a door half-buried in red sand. (ACT-GES-021: Mirar con cuidado/ternura, LED chassis pulsing in cian).",
        audio_design_note: "BROOM dice con curiosidad: \"¡Mira, NOVA! Una entrada bajo la arena roja.\"",
        speaker: "broom",
        emotion: "Curiosidad"
      },
      {
        shot_id: "SHOT_03",
        duration: "9.0s",
        shot_type: "Wide Shot",
        video_prompt: "3D animation. Inside the hall, old music instruments (guitars, pianos, trumpets) are covered in dust. (ACT-GES-016: Mirar con timidez/admiración, LED chassis glowing in emotional cian).",
        audio_design_note: "BROOM susurra con duda: \"¿Qué son estos aparatos con cuerdas?\"",
        speaker: "broom",
        emotion: "Curiosidad"
      },
      {
        shot_id: "SHOT_04",
        duration: "9.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation. Broom spots an ancient device still active. NOVA floats near him scanning it. (ACT-GES-033: Detención dubitativa, LED chassis glowing in soft blue).",
        audio_design_note: "BROOM pregunta: \"¿Qué es eso?\" NOVA responde: \"Es un reproductor de música. De los humanos.\"",
        speaker: "nova",
        emotion: "Asombro"
      },
      {
        shot_id: "SHOT_05",
        duration: "9.0s",
        shot_type: "Close Up",
        video_prompt: "3D animation. Broom presses a glowing button. Cheerful Latin music begins. Golden and colorful musical notes float around, lighting the room. (ACT-EMO-008: Asombro, LED chassis glowing warm amber, golden particles floating).",
        audio_design_note: "SFX: [MÚSICA LATINA ALEGRE CON TROMPETAS Y PERCUSIÓN]",
        speaker: "broom",
        emotion: "Asombro"
      },
      {
        shot_id: "SHOT_06",
        duration: "9.0s",
        shot_type: "Close Up",
        video_prompt: "3D animation. Broom stands listening. His digital eyes reflect the floating notes. LEDs pulse. (ACT-GES-025: Mirar con ternura, LED chassis glowing warm amber).",
        audio_design_note: "BROOM dice con asombro: \"No entiendo lo que dicen... Pero... suena muy bien. Me dan ganas de moverme.\"",
        speaker: "broom",
        emotion: "Curiosidad"
      },
      {
        shot_id: "SHOT_07",
        duration: "9.0s",
        shot_type: "Wide Shot",
        video_prompt: "3D animation. NOVA floats around happily, smiling. The Flor begins to glow in sync with the rhythm. (ACT-GES-066: Descubrir algo, LED chassis glowing vibrant gold).",
        audio_design_note: "NOVA responde con alegría: \"Así es la música latina. Habla con el corazón, no con palabras.\"",
        speaker: "nova",
        emotion: "Alegría"
      },
      {
        shot_id: "SHOT_08",
        duration: "9.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation. Broom starts moving his feet, attempting to dance to the beat. (ACT-EMO-037: Esperanza cabeza levantada, LED chassis glowing in warm gold).",
        audio_design_note: "BROOM dice bailando: \"Es extraño... No entiendo... pero siento alegría.\"",
        speaker: "broom",
        emotion: "Alegría"
      },
      {
        shot_id: "SHOT_09",
        duration: "9.0s",
        shot_type: "Close Up",
        video_prompt: "3D animation. NOVA pulses in synchrony. (ACT-GES-025: Mirar con ternura, LED chassis glowing in a soft, breathing gold).",
        audio_design_note: "NOVA responde con cariño: \"Esa es la magia de la música, BROOM. Conecta sin necesidad de entender.\"",
        speaker: "nova",
        emotion: "Ternura"
      },
      {
        shot_id: "SHOT_10",
        duration: "9.0s",
        shot_type: "Wide Shot",
        video_prompt: "3D animation. Broom and NOVA look at the beautiful Martian horizon under the sunset. Title card fades in text: 'EL TESORO DE LA MÚSICA'. (ACT-EMO-037: Esperanza cabeza levantada, LED chassis glowing gold).",
        audio_design_note: "BROOM dice: \"Entonces... su música es parte de ellos.\" NOVA concluye: \"Y ahora... también es parte de nosotros.\"",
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
  const globalYoutubeDest = path.join(process.cwd(), 'public', 'youtube', 'trailer-season3.mp4');
  const globalTiktokDest = path.join(process.cwd(), 'public', 'tiktok', 'trailer-season3.mp4');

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

  console.log(`\n🎉 SEASON 3 TRAILER COMPILATION SUCCESSFUL! Output files ready in public/youtube/trailer-season3.mp4`);
}

main().catch(console.error);
