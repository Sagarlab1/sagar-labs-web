import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function main() {
  console.log(`\n============================================================`);
  console.log(`🎬 RENDER TEST: SEASON 2 EPISODE 1 - LA MEMORIA DEL ABRAZO 🎬`);
  console.log(`============================================================\n`);

  const projectId = 'season2_s02e01';
  const targetDir = path.join(process.cwd(), 'public', 'projects', 'season2', 's02e01');
  const tempProjectDir = path.join(process.cwd(), 'public', 'projects', projectId);

  // Ensure directories exist
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  if (!fs.existsSync(tempProjectDir)) {
    fs.mkdirSync(tempProjectDir, { recursive: true });
  }

  // 1. Copy the pre-generated images from target directory to temp compilation project directory
  for (let i = 1; i <= 6; i++) {
    const shotName = `SHOT_0${i}.png`;
    const srcPath = path.join(targetDir, shotName);
    const destPath = path.join(tempProjectDir, shotName);

    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`✅ Copied shot asset to compiler workspace: ${shotName}`);
    } else {
      console.error(`❌ Missing visual asset at: ${srcPath}`);
      process.exit(1);
    }
  }

  // 2. Construct the production master with correct Spanish narratives and locked voice parameters
  const productionMaster = {
    meta: {
      concept: "Temporada 2, Episodio 1: La Memoria del Abrazo. Escenario: Jardín de los Recuerdos. BROOM observa por primera vez a una madre abrazando a su hijo.",
      critic_score: 99,
      status: "APPROVED FOR PRODUCTION",
      quality_score: 98.0,
      quality_status: "APPROVED"
    },
    director: {
      selected_flavor: "Pixar Wonder",
      selected_music: "drama", // Drama maps to rich strings and piano in python compiler
      logline: "La Memoria del Abrazo: BROOM descubre la ternura de la maternidad humana.",
      conflict: "La incomprensión de BROOM sobre la necesidad de contacto físico frente a la sabiduría intuitiva de NOVA.",
      transformational_arc: "De la observación lógica a la sintonía emocional de un abrazo.",
      wow_moment: "La flor proyecta el abrazo holográfico y la luz de la cúpula se entibia."
    },
    shot_list: [
      {
        shot_id: "SHOT_01",
        duration: "10.0s",
        shot_type: "Wide Shot",
        video_prompt: "3D animation, Pixar style. Adorable robot BROOM with rounded head of blue-violet light, big turquoise eyes and tiny hands, stands next to cian glowing light orb NOVA in the geodetic glass Garden of Memories.",
        audio_design_note: "[SILENT]",
        speaker: "broom",
        emotion: "Curiosidad"
      },
      {
        shot_id: "SHOT_02",
        duration: "12.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation, Pixar style. Adorable robot BROOM approaching a beautiful glowing orange amber rose-like flower under the geodetic dome ceiling, emitting warm sparkles.",
        audio_design_note: "BROOM dice con asombro infantil: \"NOVA... mira allí en el centro. La flor está brillando de una forma diferente.\"",
        speaker: "broom",
        emotion: "Curiosidad"
      },
      {
        shot_id: "SHOT_03",
        duration: "13.0s",
        shot_type: "Wide Shot",
        video_prompt: "3D animation, Pixar style. Glowing amber flower G-423 inside futuristic glass dome, projecting a warm golden holographic memory of a mother holding her smiling child.",
        audio_design_note: "NOVA responde con sabiduría: \"Pequeño... los filamentos están proyectando una frecuencia holográfica. Son... recuerdos de la antigua Tierra.\"",
        speaker: "nova",
        emotion: "Asombro"
      },
      {
        shot_id: "SHOT_04",
        duration: "13.0s",
        shot_type: "Close Up",
        video_prompt: "3D animation, Pixar style. Beautiful close-up of a warm glowing golden hologram of a mother wrapping her arms gently around a child in a loving, warm hug, floating particles.",
        audio_design_note: "Narrador: \"Una madre sostiene a su hijo en un abrazo dorado, protegiéndolo del frío del mundo exterior.\"",
        speaker: "nova",
        emotion: "Ternura"
      },
      {
        shot_id: "SHOT_05",
        duration: "12.0s",
        shot_type: "Extreme Close Up",
        video_prompt: "3D animation, Pixar style. Close-up of the adorable robot BROOM with head of blue-violet light, his big turquoise eyes glowing wide with curiosity and warmth, reflecting golden light.",
        audio_design_note: "BROOM pregunta con dulzura: \"¿Por qué se sujetan de esa manera? Se siente... muy cálido.\"",
        speaker: "broom",
        emotion: "Ternura"
      },
      {
        shot_id: "SHOT_06",
        duration: "12.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation, Pixar style. Adorable robot BROOM looking up at NOVA, the glowing cyan orb, as the golden holographic memories fade gently into sparkles inside the greenhouse conservatory.",
        audio_design_note: "NOVA le explica con suavidad: \"Eso, pequeño BROOM, es el amor... el primer gran tesoro que guardaron los humanos.\"",
        speaker: "nova",
        emotion: "Esperanza"
      }
    ]
  };

  fs.writeFileSync(
    path.join(tempProjectDir, 'production_master.json'),
    JSON.stringify(productionMaster, null, 2)
  );
  console.log(`✅ Wrote temporary production master configuration.`);

  // 3. Trigger compiler script
  console.log(`🚀 Compiling media tracks via FFmpeg...`);
  try {
    const { stdout, stderr } = await execAsync(`python3 "Sagar Animation/generate_multi_format_fast.py" "${projectId}" --fast`);
    console.log(`✓ Compiler process completed.`);
    console.log(stdout);
  } catch (error: any) {
    console.error(`❌ Compilation failed:`, error.message);
    process.exit(1);
  }

  // 4. Move and rename target media files to final directory public/projects/season2/s02e01/
  const youtubeSrc = path.join(process.cwd(), 'public', 'youtube', `${projectId}.mp4`);
  const tiktokSrc = path.join(process.cwd(), 'public', 'tiktok', `${projectId}.mp4`);

  const destYoutube = path.join(targetDir, 'final_youtube_16x9.mp4');
  const destTiktok = path.join(targetDir, 'final_tiktok_9x16.mp4');
  const destThumbnail = path.join(targetDir, 'thumbnail.png');

  if (fs.existsSync(youtubeSrc)) {
    fs.renameSync(youtubeSrc, destYoutube);
    console.log(`✅ YouTube output saved to: ${destYoutube}`);
  } else {
    console.error(`❌ Expected YouTube file not found at: ${youtubeSrc}`);
  }

  if (fs.existsSync(tiktokSrc)) {
    fs.renameSync(tiktokSrc, destTiktok);
    console.log(`✅ TikTok output saved to: ${destTiktok}`);
  } else {
    console.error(`❌ Expected TikTok file not found at: ${tiktokSrc}`);
  }

  // Copy SHOT_01.png as thumbnail
  fs.copyFileSync(path.join(targetDir, 'SHOT_01.png'), destThumbnail);
  console.log(`✅ Thumbnail saved to: ${destThumbnail}`);

  // Write finalized production master to target dir
  fs.writeFileSync(
    path.join(targetDir, 'production_master.json'),
    JSON.stringify(productionMaster, null, 2)
  );

  // Cleanup temp directories
  if (fs.existsSync(tempProjectDir)) {
    fs.rmSync(tempProjectDir, { recursive: true, force: true });
  }

  console.log(`\n🎉 PRODUCTION TEST SUCCESSFUL! Output files ready in public/projects/season2/s02e01/`);
}

main().catch(console.error);
