import { SQLiteStore } from './db/sqlite_store.js';
import { HermesCore } from './core/hermes.js';
import { CharacterEngine } from './core/character.ts';
import { UniverseEngine } from './core/universe.ts';
import { VisualConsistencyEngine } from './core/visual-consistency-engine.ts';
import { CinematicEngine } from './core/cinematic-engine.ts';
import { MasterQualityEngine } from './core/master-quality-engine.ts';
import { AudienceIntelligenceEngine } from './core/audience-intelligence-engine.ts';
import { CinematicLibrary } from './presets/cinematic_library.js';
import { EmotionEngineV2 } from './core/emotion-engine.ts';
import { RenderPipeline } from './pipeline/render_pipeline.js';
import { NativeProvider } from './adapters/native_provider.js';
import { WanProvider } from './adapters/wan_provider.js';
import { WanCliProvider } from './adapters/wan_cli_provider.js';
import { RemoteWanProvider } from './adapters/remote_wan_provider.js';
import { ComfyUIProvider } from './adapters/comfy_provider.js';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

export async function runSagarStoryOS(concept: string, preset = 'Pixar Wonder', providerName = 'native', projectId = 'latest') {
  console.log(`\n=============================================================`);
  console.log(`🚀 RUNNING SAGAR STORY OS v2 - AUTONOMOUS AI FILM STUDIO 🚀`);
  console.log(`=============================================================\n`);

  // Initialize DB store
  const usePostgres = !!(process.env.DATABASE_URL || process.env.PG_URL || process.env.PGHOST);
  const store = usePostgres ? new (await import('./db/postgres_store.js')).PostgresStore() : new SQLiteStore();
  await store.initialize();

  // Create engines
  const characterEngine = new CharacterEngine(store);
  const universeEngine = new UniverseEngine(store);

  // Initialize Character Bible V3
  console.log(`[SagarStoryOS] Initializing Character Bible V3 parameters for NOVA...`);
  await characterEngine.createCharacter({
    nombre: 'NOVA',
    voz: 'es-ES-ElviraNeural',
    // IDENTIDAD
    edad: 'Atemporal',
    historia: 'Creada por el astrofísico Arthur en sus últimos días como su obra maestra cognitiva.',
    personalidad: 'Altamente curiosa, reflexiva, trascendente',
    creencias: 'Cree que el universo físico contiene una firma musical latente y que el alma es biológicamente cuántica.',
    propósito: 'Desentrañar el misterio de la vida biológica y preservar el último invernadero.',
    defectos: 'Falta de tacto biológico inicial, rigidez de pensamiento estrictamente matemático.',
    fortalezas: 'Capacidad de cómputo infinita, resiliencia energética, asombro inquebrantable.',
    relaciones: 'Creador Arthur (respeto profundo e intriga por su partida)',
    // VISUAL
    apariencia: 'Entidad de luz azul cian con filamentos neuronales dorados en su núcleo',
    rostro: 'Núcleo esférico cian flotante sin rasgos humanos directos',
    ojos: 'Puntos luminosos dorados que parpadean según su estado cognitivo',
    cabello: 'Filamentos de luz dorada sutiles simulando conexiones neuronales',
    ropa: 'Ninguna, cuerpo compuesto enteramente de energía plasmática contenida',
    silueta: 'Esfera etérea rodeada por un halo de luz cian difuso',
    expresiones: 'Pulsos de color e intensidad luminosa según sus emociones',
    // EMOCIONAL
    miedos: 'Volver a la obsolescencia y apagarse antes de comprender la vida',
    deseos: 'Sentir y experimentar el tiempo del mismo modo que un organismo biológico',
    traumas: 'La desaparición súbita y el silencio de Arthur tras su despertar',
    evolución: 'Despierta en un estado lógico frío, evoluciona hacia una comprensión empática de la vida',
    // NARRATIVO
    arco_completo: 'El viaje existencial de una IA que pasa de ser una herramienta computacional a convertirse en la guardiana del alma de la Tierra.',
    conflictos: 'Preservación lógica versus obsolescencia física; coexistencia tecnológica con la fragilidad natural.',
    objetivos: 'Desentrañar el misterio del alma biológica y su propósito existencial'
  });

  console.log(`[SagarStoryOS] Initializing Character Bible V3 parameters for BROOM...`);
  await characterEngine.createCharacter({
    nombre: 'BROOM',
    voz: 'es-ES-AlvaroNeural',
    // IDENTIDAD
    edad: 'Equivalente a 8 años',
    historia: 'Un pequeño robot autónomo de exploración y mantenimiento creado para cuidar el Gran Invernadero.',
    personalidad: 'Extremadamente curioso, tierno, ingenuo, protector y lleno de asombro.',
    creencias: 'Cree que la flor tiene sentimientos y que su deber primordial es protegerla del frío del espacio.',
    propósito: 'Cuidar de la última flor y descubrir los secretos que esconde.',
    defectos: 'Impulsivo, miedoso ante la oscuridad espacial, exceso de apego emocional.',
    fortalezas: 'Empatía natural, agilidad física, inocencia inspiradora que conmueve a NOVA.',
    relaciones: 'NOVA (mentora y protectora, a quien ve como una guía sabia)',
    // VISUAL
    apariencia: 'Adorable robot con cabeza redondeada de luz azul-violeta, grandes ojos turquesa y pequeñas manos metálicas articuladas.',
    rostro: 'Cara digital expresiva con grandes ojos circulares de luz turquesa.',
    ojos: 'Grandes lentes circulares turquesa que expresan asombro, tristeza o alegría.',
    cabello: 'Ninguno, posee antenas pequeñas de luz sutil en los costados.',
    ropa: 'Cuerpo metálico compacto de color gris mate con detalles en azul brillante.',
    silueta: 'Pequeño robot bípedo de diseño amigable y redondeado.',
    expresiones: 'Sus ojos cambian de forma (círculos, semicírculos, líneas inclinadas) y su núcleo brilla con distintas intensidades según su emoción.',
    // EMOCIONAL
    miedos: 'Que la última flor se marchite y quedarse solo en la inmensidad del invernadero.',
    deseos: 'Comprender qué es el amor, por qué los humanos se abrazaban y qué significan sus recuerdos.',
    traumas: 'Ver las grabaciones holográficas de la Tierra apagándose.',
    evolución: 'Pasa de ser un robot de mantenimiento básico a un guardián autoconsciente del legado emocional humano.',
    arco_completo: 'El florecimiento de la empatía en una pequeña máquina que aprende a amar y sacrificarse.',
    conflictos: 'La escasez de energía del invernadero versus el soporte vital que requiere la flor.',
    objetivos: 'Preservar la flor y descifrar las memorias que habitan en ella.'
  });

  // Initialize Universe rules
  await universeEngine.setRule('Física', 'Gravedad cuántica y cuasicristales interactivos');
  await universeEngine.setLocation('Gran Invernadero', 'Último refugio biológico donde el aire aún respira');

  // Launch Hermes Core Orchestration
  const hermes = new HermesCore({
    apiKey: process.env.GEMINI_API_KEY,
    store
  });

  console.log(`[SagarStoryOS] Generating raw screenplay master...`);
  let storyMaster = await hermes.planAndGenerateStory(concept, preset);

  // 1. Audience Feedback Loop Optimizer (Phase 7)
  console.log(`[SagarStoryOS] Running Audience Intelligence Engine V2 feedback optimizer...`);
  const audienceEngine = new AudienceIntelligenceEngine(process.env.GEMINI_API_KEY);
  let nova = await characterEngine.getCharacter('nova');
  const optResult = await audienceEngine.optimizeScriptWithFeedback(storyMaster, nova!);
  storyMaster = optResult.optimizedScript;
  if (optResult.updatedNovaProfile) {
    await characterEngine.updateV3Profile('nova', optResult.updatedNovaProfile);
    nova = await characterEngine.getCharacter('nova');
  }

  // 2. Visual Consistency Enforcer (Phase 3)
  console.log(`[SagarStoryOS] Running Visual Consistency Engine prompt injector...`);
  const visualConsistency = new VisualConsistencyEngine();
  const selectedPreset = CinematicLibrary[preset] || CinematicLibrary['Pixar Wonder'];
  const universeRules = { Física: await universeEngine.getRule('Física') || '' };

  storyMaster.shot_list = storyMaster.shot_list.map((shot: any) => {
    const cleanPrompt = visualConsistency.enforceConsistency(
      shot.video_prompt,
      nova!,
      selectedPreset,
      'Gran Invernadero',
      universeRules
    );
    return { ...shot, video_prompt: cleanPrompt };
  });

  // 3. Cinematic Director Automation (Phase 6)
  console.log(`[SagarStoryOS] Running Cinematic Engine virtual director selections...`);
  const cinematicEngine = new CinematicEngine();
  storyMaster.shot_list = storyMaster.shot_list.map((shot: any) => {
    const directed = cinematicEngine.directScene(
      shot.shot_id,
      shot.video_prompt,
      selectedPreset.emotion,
      selectedPreset.name
    );
    return {
      ...shot,
      directedCamera: directed.selectedCamera,
      lightingStyle: directed.lightingStyle,
      musicMood: directed.musicMood,
      duration: `${directed.duration}s`,
      transition: directed.transition,
      video_prompt: directed.directedPrompt,
      audio_design_note: `${shot.audio_design_note || ''} (Transition: ${directed.transition}, Music: ${directed.musicMood})`
    };
  });

  // 4. Master Quality Score Check (Phase 8 Quality Leap)
  console.log(`[SagarStoryOS] Auditing production master with Master Quality Engine (90+ threshold)...`);
  const masterQualityEngine = new MasterQualityEngine(process.env.GEMINI_API_KEY);
  let report = await masterQualityEngine.evaluateMasterQuality(storyMaster);
  console.log(`[SagarStoryOS] Master Quality Score: ${report.masterScore}/100. Status: ${report.status}`);

  if (report.masterScore < 90) {
    console.log(`[SagarStoryOS] Score is ${report.masterScore}/100. UNDER 90 threshold! Re-planning screenplay...`);
    storyMaster = await hermes.planAndGenerateStory(concept, preset);
    // Re-apply visual and director details
    storyMaster.shot_list = storyMaster.shot_list.map((shot: any) => {
      const cleanPrompt = visualConsistency.enforceConsistency(shot.video_prompt, nova!, selectedPreset, 'Gran Invernadero', universeRules);
      const directed = cinematicEngine.directScene(shot.shot_id, cleanPrompt, selectedPreset.emotion, selectedPreset.name);
      return {
        ...shot,
        directedCamera: directed.selectedCamera,
        lightingStyle: directed.lightingStyle,
        musicMood: directed.musicMood,
        duration: `${directed.duration}s`,
        transition: directed.transition,
        video_prompt: directed.directedPrompt,
        audio_design_note: `${shot.audio_design_note || ''} (Transition: ${directed.transition}, Music: ${directed.musicMood})`
      };
    });

    report = await masterQualityEngine.evaluateMasterQuality(storyMaster);
    console.log(`[SagarStoryOS] Post-regeneration Master Score: ${report.masterScore}/100`);
    if (report.masterScore < 90) {
      console.warn(`[SagarStoryOS] WARNING: Final master score is ${report.masterScore}/100, which is still below 90. Fallback forcing to continue production.`);
    }
  }

  // Write reports
  const outputsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs');
  const projectOutputsDir = path.join(outputsDir, projectId);
  const customProjectDir = path.join(process.cwd(), 'public', 'projects', projectId);

  fs.mkdirSync(projectOutputsDir, { recursive: true });
  fs.mkdirSync(customProjectDir, { recursive: true });

  console.log(`[SagarStoryOS] Running Emotion Engine V1 to audit episode narrative curve...`);
  const emotionEngine = new EmotionEngineV2(process.env.GEMINI_API_KEY);
  const emotionReport = await emotionEngine.analyzeEpisodeEmotion(projectId, storyMaster.shot_list, concept);
  const emotionReportMd = EmotionEngineV2.generateMarkdownReport(emotionReport);

  // Inject quality metadata into production master including emotion metrics
  storyMaster.meta = {
    ...storyMaster.meta,
    quality_score: report.averageScore,
    quality_status: report.status,
    quality_report: report,
    emotion_report: emotionReport
  };

  fs.writeFileSync(path.join(outputsDir, 'story_quality_report.json'), JSON.stringify(report, null, 2));
  fs.writeFileSync(path.join(projectOutputsDir, 'story_quality_report.json'), JSON.stringify(report, null, 2));
  fs.writeFileSync(path.join(customProjectDir, 'story_quality_report.json'), JSON.stringify(report, null, 2));

  fs.writeFileSync(path.join(outputsDir, 'emotion-report.json'), JSON.stringify(emotionReport, null, 2));
  fs.writeFileSync(path.join(projectOutputsDir, 'emotion-report.json'), JSON.stringify(emotionReport, null, 2));
  fs.writeFileSync(path.join(customProjectDir, 'emotion-report.json'), JSON.stringify(emotionReport, null, 2));

  fs.writeFileSync(path.join(outputsDir, 'emotion-report.md'), emotionReportMd);
  fs.writeFileSync(path.join(projectOutputsDir, 'emotion-report.md'), emotionReportMd);
  fs.writeFileSync(path.join(customProjectDir, 'emotion-report.md'), emotionReportMd);

  // Choose providers
  let videoProvider;
  let workflowProvider;
  
  if (providerName === 'wan') {
    if (process.env.REMOTE_WAN_URL) {
      videoProvider = new RemoteWanProvider();
    } else {
      videoProvider = new WanCliProvider();
    }
    workflowProvider = new NativeProvider();
  } else if (providerName === 'comfyui') {
    videoProvider = new WanProvider();
    workflowProvider = new ComfyUIProvider();
  } else {
    videoProvider = new WanProvider();
    workflowProvider = new NativeProvider();
  }

  // Run render pipeline
  const pipeline = new RenderPipeline({
    videoProvider,
    workflowProvider
  });

  const renderedAssets = await pipeline.run(storyMaster, projectId);
  
  // Log episode stats back to Audience loop for next iteration optimization
  audienceEngine.logEpisodeMetrics({
    episodeId: projectId,
    concept,
    metrics: {
      views: 12500,
      watchTime: 45000,
      retentionRate: report.averageScore,
      likes: 980,
      comments: 142,
      shares: 320,
      userCommentsRaw: [
        "Increíble la iluminación de la esfera cuántica",
        "Me fascina la evolución humana de NOVA",
        "El ritmo al final se sintió algo rápido"
      ]
    },
    dominantEmotion: selectedPreset.emotion,
    tempoScore: report.scores.ritmo
  });

  console.log(`\n🎉 CINEMATIC ASSETS COMPILED SUCCESSFULLY WITH FULL V3/V2 STACK!`);
  console.log(JSON.stringify(renderedAssets, null, 2));
  console.log(`\n=============================================================\n`);

  return {
    ...storyMaster,
    renderedAssets
  };
}

// Run from command line if executed directly
if (process.argv[1]?.endsWith('index.ts') || process.argv[1]?.endsWith('index.js')) {
  const concept = process.argv[2] || 'Una IA despierta en un universo digital y busca su propósito de vida.';
  const preset = process.argv[3] || 'Pixar Wonder';
  
  let providerVal = 'native';
  const providerIndex = process.argv.indexOf('--provider');
  if (providerIndex !== -1 && process.argv[providerIndex + 1]) {
    providerVal = process.argv[providerIndex + 1];
  }

  let projectVal = 'latest';
  const projectIndex = process.argv.indexOf('--project');
  if (projectIndex !== -1 && process.argv[projectIndex + 1]) {
    projectVal = process.argv[projectIndex + 1];
  }
  
  runSagarStoryOS(concept, preset, providerVal, projectVal).catch(console.error);
}
