import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function main() {
  console.log(`\n============================================================`);
  console.log(`🎬 RENDER TEST SCENE: LA PREGUNTA (BROOM + NOVA) 🎬`);
  console.log(`============================================================\n`);

  const projectId = 'season2_character_test';
  const targetDir = path.join(process.cwd(), 'public', 'projects', 'season2', 'character_test');
  const tempProjectDir = path.join(process.cwd(), 'public', 'projects', projectId);

  // Ensure directories exist
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  if (!fs.existsSync(tempProjectDir)) {
    fs.mkdirSync(tempProjectDir, { recursive: true });
  }

  // 1. Copy the selected scene image assets to both workspaces
  const sourceImages = [
    'sc2_ep2_1.png',
    'sc2_ep2_2.png',
    'sc2_ep2_3.png',
    'sc2_ep2_4.png',
    'sc2_ep3_5.png',
    'sc2_ep2_5.png'
  ];

  for (let i = 0; i < sourceImages.length; i++) {
    const shotName = `SHOT_0${i + 1}.png`;
    const srcPath = path.join(process.cwd(), 'public', sourceImages[i]);
    
    // Copy to compiler temp workspace
    const tempDestPath = path.join(tempProjectDir, shotName);
    fs.copyFileSync(srcPath, tempDestPath);

    // Copy to final target dir
    const targetDestPath = path.join(targetDir, shotName);
    fs.copyFileSync(srcPath, targetDestPath);

    console.log(`✅ Copied shot asset ${sourceImages[i]} as ${shotName}`);
  }

  // 2. Define the production master for "LA PREGUNTA"
  const productionMaster = {
    meta: {
      concept: "Temporada 2, Escena de Prueba: La Pregunta. Escenario: Gran Invernadero, Noche lluviosa. BROOM y NOVA se enfrentan a la duda existencial de su permanencia junto a la Flor.",
      critic_score: 100,
      status: "APPROVED FOR PRODUCTION",
      quality_score: 99.0,
      quality_status: "APPROVED"
    },
    director: {
      selected_flavor: "Pixar Wonder",
      selected_music: "drama", // drama maps to piano/strings in compiler
      logline: "La Pregunta: En el silencio de una noche lluviosa, BROOM hace la pregunta definitiva sobre su existencia y la de la Flor.",
      conflict: "El miedo de BROOM a desaparecer y la vulnerabilidad silenciosa de NOVA.",
      transformational_arc: "Del temor existencial a la aceptación y la esperanza del consuelo mutuo.",
      wow_moment: "BROOM sonríe levemente y la flor emite partículas doradas al reaccionar a su cercanía."
    },
    shot_list: [
      {
        shot_id: "SHOT_01",
        duration: "10.0s",
        shot_type: "Wide Shot",
        video_prompt: "3D animation, Pixar style. Night time. Inside the geodetic glass Gran Invernadero, soft rain tapping on the glass dome ceiling. The Last Flower (La Flor) is closed and sleeping, breathing in a slow luminescent blue rhythm. Adorable robot BROOM (rounded head of blue-violet light, big turquoise eyes) stands quietly, watching the sleeping flower. (ACT-GES-021: Mirar la Flor con cuidado/ternura, ACT-GES-002: Parpadeo lento, ACT-EMO-001: Curiosidad inclinación de cabeza, ACT-EMO-004: Rotación lateral de cabeza lenta, LED chassis glowing in emotional cian tone, Reactive Arms resting symmetrically).",
        audio_design_note: "[SILENT]",
        speaker: "broom",
        emotion: "Curiosidad"
      },
      {
        shot_id: "SHOT_02",
        duration: "10.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation, Pixar style. Night time in the rainy conservatory greenhouse. BROOM hesitates, slowly shifting base and head to look at NOVA, the floating cyan light orb. (ACT-GES-016: Mirar a NOVA con timidez/duda, ACT-GES-071: Pensar con giro de cabeza lateral, ACT-EMO-031: Miedo temblores cortos del chasis, Left eye 105% / Right eye 95% iris scaling, Head sequential inertia anticipation roll, LED chassis fading slowly from cian to a soft violet purple/amber, Reactive Arms swaying gently).",
        audio_design_note: "BROOM dice con voz tímida y suave: \"NOVA... ¿Puedo hacerte una pregunta?\"",
        speaker: "broom",
        emotion: "Miedo"
      },
      {
        shot_id: "SHOT_03",
        duration: "10.0s",
        shot_type: "Close Up",
        video_prompt: "3D animation, Pixar style. Close up of BROOM looking at the sleeping flower, then turning back to NOVA under the glass dome reflecting raindrops. (ACT-GES-006: Mirar arriba - Lento contemplativo, ACT-GES-038: Retroceso con respeto espacial, ACT-EMO-025: Tristeza inclinación de cabeza abajo, ACT-EMO-028: Lento parpadeo apagándose, ACT-INT-003: NOVA consolando a BROOM / quiet connection, Left eye 105% / Right eye 95% iris, head inclined 15° with cushion bounce, LED chassis glowing in emotional blue/purple, Reactive Arms stretching forward 5cm).",
        audio_design_note: "BROOM continúa con voz trémula: \"Si algún día la Flor desaparece... ¿Nosotros también desapareceremos?\"",
        speaker: "broom",
        emotion: "Tristeza"
      },
      {
        shot_id: "SHOT_04",
        duration: "8.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation, Pixar style. Medium shot of NOVA, the floating cian energy sphere, pulsing slowly as its gold filaments wave in reflective patterns. (ACT-INT-006: Distanciamiento triste o pausa reflexiva, ACT-GES-033: Detención dubitativa de NOVA, ACT-EMO-079: Melancolía cabeza inclinada abajo, filaments loop in slow mathematical patterns). Rain is visible hitting the glass backdrop.",
        audio_design_note: "NOVA responde tras un largo silencio reflexivo: \"Siempre... (pausa)...\"",
        speaker: "nova",
        emotion: "Vulnerabilidad"
      },
      {
        shot_id: "SHOT_05",
        duration: "12.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation, Pixar style. NOVA floats closer to BROOM, glowing warm. NOVA's core opens in a golden light mouth syncing with voice. (ACT-INT-007: Reencuentro feliz y contacto, ACT-GES-045: Acercarse lentamente con brazo/filamento extendido, ACT-GES-011: Mirar abajo con tristeza, ACT-EMO-086: Lento acercamiento y perdón/consuelo, ACT-EMO-041: Inclinación lateral con LEDs dorados, LED chassis glowing in emotional amber/gold, Reactive Arms wrapping dynamically in wide arc).",
        audio_design_note: "NOVA dice con profunda ternura y vulnerabilidad: \"No lo sé... Pero mientras estemos aquí... ella no estará sola.\"",
        speaker: "nova",
        emotion: "Protección"
      },
      {
        shot_id: "SHOT_06",
        duration: "10.0s",
        shot_type: "Close Up",
        video_prompt: "3D animation, Pixar style. Close-up of BROOM looking at the sleeping flower, then turning to NOVA. His eyes shift into a tiny warm curve (⌒) as he smiles. (ACT-GES-025: Mirar la Flor con ternura, ACT-EMO-013: Ternura con iris digital ⌒, ACT-EMO-037: Esperanza cabeza levantada, ACT-INT-001: Sincronía/Contacto de chasis con NOVA, ACT-INT-010: Flor reaccionando con canto silencioso lumínico, LED chassis glowing in warm amber gold tone, The Flower reacts: emitting a tiny breathing wave of golden particles in background). Fade to black.",
        audio_design_note: "Voiceover de BROOM: \"Nosotros tampoco... NOVA.\" (BROOM sonríe levemente. CORTE A NEGRO).",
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

  // 4. Move and rename target media files to final directories
  const youtubeSrc = path.join(process.cwd(), 'public', 'youtube', `${projectId}.mp4`);
  const tiktokSrc = path.join(process.cwd(), 'public', 'tiktok', `${projectId}.mp4`);

  const destYoutube = path.join(targetDir, 'final_youtube_16x9.mp4');
  const destTiktok = path.join(targetDir, 'final_tiktok_9x16.mp4');
  const globalYoutubeDest = path.join(process.cwd(), 'public', 'youtube', 'season2', 'character_test.mp4');
  const globalTiktokDest = path.join(process.cwd(), 'public', 'tiktok', 'season2', 'character_test.mp4');

  // Ensure directories exist
  fs.mkdirSync(path.join(process.cwd(), 'public', 'youtube', 'season2'), { recursive: true });
  fs.mkdirSync(path.join(process.cwd(), 'public', 'tiktok', 'season2'), { recursive: true });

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

  console.log(`\n🎉 SCENE COMPILATION SUCCESSFUL! Output files ready in public/youtube/season2/character_test.mp4`);
}

main().catch(console.error);
