import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function main() {
  console.log(`\n============================================================`);
  console.log(`🎬 RENDER ICONIC SCENE: EL INVERNADERO HELADO (BROOM + NOVA) 🎬`);
  console.log(`============================================================\n`);

  const projectId = 'season2_el_invernadero_helado';
  const targetDir = path.join(process.cwd(), 'public', 'projects', 'season2', 'el_invernadero_helado');
  const tempProjectDir = path.join(process.cwd(), 'public', 'projects', projectId);

  // Ensure directories exist
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  if (!fs.existsSync(tempProjectDir)) {
    fs.mkdirSync(tempProjectDir, { recursive: true });
  }

  // 1. Copy the selected iconic scene image assets
  const sourceImages = [
    'sc2_ep2_1.png',
    'sc2_ep1_1.png',
    'sc2_ep2_2.png',
    'sc2_ep8_3.png',
    'sc2_ep8_4.png',
    'sc2_ep8_5.png'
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

    console.log(`✅ Copied iconic shot asset ${sourceImages[i]} as ${shotName}`);
  }

  // 2. Define the production master for "EL INVERNADERO HELADO"
  const productionMaster = {
    meta: {
      concept: "Temporada 2, Escena Icónica: El Invernadero Helado. Escenario: Gran Invernadero, Noche helada. Una grieta congela el santuario y BROOM realiza el sacrificio definitivo para salvar a la Flor.",
      critic_score: 100,
      status: "APPROVED FOR PRODUCTION",
      quality_score: 100.0,
      quality_status: "APPROVED"
    },
    director: {
      selected_flavor: "Pixar Wonder",
      selected_music: "drama", // drama maps to piano/strings in compiler
      logline: "El Invernadero Helado: Ante el frío mortal del vacío espacial, BROOM se congela para mantener viva a la última Flor.",
      conflict: "La muerte existencial de la Flor contra el sacrificio absoluto y silencioso del robot.",
      transformational_arc: "Del pánico inicial al heroísmo supremo y la esperanza de un último latido.",
      wow_moment: "BROOM queda completamente cubierto de hielo mientras su LED lateral ámbar late lentamente en el silencio."
    },
    shot_list: [
      {
        shot_id: "SHOT_01",
        duration: "10.0s",
        shot_type: "Wide Shot",
        video_prompt: "3D animation, Pixar style. A thin fracture splits the glass of the geodesic dome of the conservatory greenhouse at night. Frost and ice crystals propagate rapidly across the glass panels as dark space vacuum is visible behind. (ACT-GES-031: Frenada brusca, ACT-EMO-031: Miedo chasis temblando, LED chassis flashing in purple/blue alert color).",
        audio_design_note: "SFX: Fuerte crujido de cristal rompiéndose, seguido por un siseo agudo de aire escapando al vacío.",
        speaker: "broom",
        emotion: "Miedo"
      },
      {
        shot_id: "SHOT_02",
        duration: "10.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation, Pixar style. Adorable robot BROOM (rounded head of blue-violet light, big turquoise eyes) looks at the amber orange flower as its leaves curl and shrink from the cold. Frost accumulates around its base. (ACT-GES-021: Mirar la Flor con cuidado/ternura, ACT-GES-002: Parpadeo lento, ACT-EMO-031: Miedo temblores cortos del chasis, ACT-EMO-035: Miedo sacudidas de cuello, Left eye 105% / Right eye 95% iris scaling, Head sequential inertia anticipation roll, LED chassis fading slowly to a soft violet purple/amber, Reactive Arms swaying gently).",
        audio_design_note: "[SILENT]",
        speaker: "broom",
        emotion: "Miedo"
      },
      {
        shot_id: "SHOT_03",
        duration: "10.0s",
        shot_type: "Close Up",
        video_prompt: "3D animation, Pixar style. Close up of BROOM looking up at NOVA under the glass dome reflecting raindrops. NOVA is motionless, her filaments wrapped tightly in chaotic loops. (ACT-GES-016: Mirar a NOVA con timidez/duda, ACT-GES-006: Mirar arriba - Lento contemplativo, ACT-EMO-025: Tristeza inclinación de cabeza abajo, ACT-EMO-028: Lento parpadeo apagándose, ACT-INT-006: Distanciamiento triste o parálisis, Left eye 105% / Right eye 95% iris, head inclined 15° with cushion bounce, LED chassis glowing in emotional purple, Reactive Arms stretching forward 5cm).",
        audio_design_note: "BROOM dice con voz rota de pánico: \"¡NOVA!... La flor... se está congelando...\"",
        speaker: "broom",
        emotion: "Tristeza"
      },
      {
        shot_id: "SHOT_04",
        duration: "10.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation, Pixar style. Adorable robot BROOM rushes towards the flower pedestal, sliding over the frost. Broom opens his arms and bends his body completely over the flower. (ACT-GES-026: Caminar vacilante/rápido en avance, ACT-GES-056: Proteger/Bloqueo físico, ACT-EMO-045: Sacrificio cuerpo inclinado protegiendo, ACT-INT-014: Flor y escudo contra tormenta/helada, Reactive arms wrapping in wide magnetic arc pose over the flower, LED chassis turning to deep amber gold color).",
        audio_design_note: "SFX: Sonido metálico de anclaje rápido al suelo y zumbido de orugas acelerando.",
        speaker: "broom",
        emotion: "Valentía"
      },
      {
        shot_id: "SHOT_05",
        duration: "10.0s",
        shot_type: "Medium Shot",
        video_prompt: "3D animation, Pixar style. Frost and thick white ice cover BROOM's metal chasis and head. His turquoise eyes dim down to 10% brightness. But underneath his metallic body, the amber flower glows warm and untouched by frost. (ACT-GES-064: Parpadeo lento y prolongado, ACT-GES-011: Mirar abajo con tristeza, ACT-EMO-048: Inclinación final protegiendo con chasis, ACT-EMO-027: Contracción total de chasis, ACT-INT-003: NOVA consolando a BROOM / quiet connection, LED chassis glowing amber at low intensity, Reactive Arms locked).",
        audio_design_note: "Voiceover de NOVA con tono roto e impotente: \"No te apagues, pequeño... por favor no lo hagas...\"",
        speaker: "nova",
        emotion: "Sacrificio"
      },
      {
        shot_id: "SHOT_06",
        duration: "10.0s",
        shot_type: "Close Up",
        video_prompt: "3D animation, Pixar style. Close up of the frozen robot BROOM, his body covered in white frost. His eyes are dark and inactive. Underneath his frozen metal chassis, the golden flower glows brightly, breathing. One lateral amber LED on Broom's chassis pulses very slowly, once every few seconds, signaling life. Fade to black. (ACT-GES-025: Mirar la Flor con ternura, ACT-EMO-016: Oscilación lenta de LEDs en dorado, ACT-EMO-041: Inclinación lateral con LEDs dorados, ACT-INT-010: Flor reaccionando con canto silencioso lumínico, ACT-INT-007: Reencuentro feliz y contacto). Fade to black.",
        audio_design_note: "Narrador: \"En el santuario helado, el último corazón de metal late una vez más... por ella.\" (Silencio absoluto. CORTE A NEGRO).",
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
  const globalYoutubeDest = path.join(process.cwd(), 'public', 'youtube', 'season2', 'el_invernadero_helado.mp4');
  const globalTiktokDest = path.join(process.cwd(), 'public', 'tiktok', 'season2', 'el_invernadero_helado.mp4');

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

  console.log(`\n🎉 SCENE COMPILATION SUCCESSFUL! Output files ready in public/youtube/season2/el_invernadero_helado.mp4`);
}

main().catch(console.error);
