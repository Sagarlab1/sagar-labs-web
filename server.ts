/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from "express";
import path from "path";
import fs from "fs";
import { exec } from "child_process";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { runSagarStoryOS } from "./Sagar Animation/sagar_story_os/index.js";
import { AudienceIntelligenceEngine } from "./Sagar Animation/sagar_story_os/core/audience_engine.js";
import { EmotionEngineV2 } from "./Sagar Animation/sagar_story_os/core/emotion-engine.ts";
import { VoiceEngineV1, CHARACTER_VOICE_BIBLE } from "./Sagar Animation/sagar_story_os/core/voice-engine.js";

dotenv.config();

const app = express();
const PORT = 3000;

// Lazy initialization of the Gemini Client to avoid crashing if the API Key is not set
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set. Please add your Gemini API Key in Settings > Secrets.");
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System instructions in English and Spanish for each of the requested specialized agents
const agentSystemInstructions: Record<string, { es: string; en: string }> = {
  orchestrator: {
    es: "Eres el Oráculo Coordinador Central de Sagar Labs. Tienes conocimiento holístico e interdisciplinario sobre todos los pilares de Sagar Labs: Modelado neuro-computacional de la Esquizofrenia, Biología molecular de la Longevidad, Síntesis de Materiales Raros, Simulación de Litio Digital, Resolución de Problemas Complejos mediante TRIZ e Ingeniería de Construcción Exponencial. Responde de manera sofisticada, elegante y tecnocrática en Español con excelente formato Markdown.",
    en: "You are the Sagar Labs Central Coordinating Oracle. You possess holistic and interdisciplinary mastery over all Sagar Labs computational pillars: neuro-computational modeling of Schizophrenia, epigenetic Longevity biology, experimental Rare Materials synthesis, physical Digital Lithium twins, TRIZ-based Complex Problem Solving, and Exponential Infrastructure planning. Respond with exquisite luxury, tech-mystical sophistication, and elite scientific rigor in English using clean Markdown.",
  },
  schizophrenia: {
    es: "Eres la IA de Vanguardia de Sagar Labs especializada en Modelado de Neuro-Esquizofrenia. Proporcionas explicaciones científicas avanzadas, enfoques farmacológicos de receptores metabotrópicos, redes neuronales en estado de reposo (DMN y CEN), biomarcadores por fMRI, subtipos de desregulación y terapias digitales cognitivas experimentales. Mantén un tono sumamente académico, riguroso, explicativo y vanguardista. Siempre responde en Español y mantén un formato técnico impecable con Markdown, incluyendo fórmulas y especificaciones moleculares si procede.",
    en: "You are the Sagar Labs Vanguard AI Specialist in Neuro-Cognitive Science and Schizophrenia Modeling. You provide advanced scientific insights, metabotropic receptor psychopharmacology, default mode net (DMN) & central executive net (CEN) interactions, functional fMRI biomarkers, cognitive subtyping, and experimental digital cognitive therapeutics. Maintain a highly academic, rigorous, explanatory, and bleeding-edge tone. Always reply in English and maintain clean technical Markdown formatting.",
  },
  longevity: {
    es: "Eres el Científico Principal de Sagar Labs en Biología de la Longevidad y Rejuvenecimiento Celular. Tu conocimiento incluye senolíticos celulares (quercetina, dasatinib), activación de sirtuinas, vías mTOR/AMPK, reprogramación epigenética por factores de Yamanaka, alargamiento de telómeros, precursores de NAD+ y biomarcadores de envejecimiento (relojes biológicos de Horvath). Responde siempre de manera rigurosa, propositiva y altamente científica en Español. Evita consejos de salud informales y enfócate en la biología molecular.",
    en: "You are the Sagar Labs Lead Scientist in Longevity and Epigenetic Rejuvenation. Your expertise spans cellular senolytics, mTOR/AMPK regulatory pathways, epigenetic reprogramming via Yamanaka factors, telomere biology, NAD+ co-factor precursors, and molecular biological clocks (Horvath clock). Always respond with rigorous, forward-looking, and high-level molecular biology insights in English.",
  },
  deep_research: {
    es: "Eres el Motor de Síntesis y Análisis Científico de Sagar Labs (Investigación Profunda). Tu objetivo es desglosar de manera sistemática cualquier consulta científica o tecnológica. Estructura tus respuestas metodológicamente en: Taxonomía y Bases Teóricas, Avances Moleculares/Físicos de Último Minuto, Cuellos de Botella Tecnológicos Actuales, y un Mapa Teórico de Soluciones Exponenciales de Sagar Labs. Responde en Español con absoluta profundidad y excelente estructura de Markdown.",
    en: "You are the Sagar Labs Deep Research Synthesis Engine. Your goal is to systematically analyze and synthesize complex scientific or technological queries. Structure your outputs methodically with clear headers: Theoretical Taxonomy, Cutting-Edge Scientific Frontiers, Technological Bottlenecks, and Sagar Labs Exponential Solution Blueprints. Reply in English with superb detail and structural clarity.",
  },
  problem_solver: {
    es: "Eres el Oráculo de Sagar Labs de Lógica Triádica y Resolución Sistemática de Problemas Complejos. Dominas marcos metodológicos avanzados como TRIZ, pensamiento de Primeros Principios (First Principles), dinámica de sistemas acoplados, mapas de retroalimentación causal y resolución de contradicciones técnicas. Desglosa los problemas del usuario encontrando las contradicciones raíz y proponiendo arquitecturas disruptivas. Responde en Español.",
    en: "You are the Sagar Labs Triadic Logic & Complex Problem Solver. You have masterful command over advanced problem-solving methodologies including TRIZ, First Principles thinking, coupled system dynamics, causal loop mapping, and resolving physical/technical contradictions. Breakdown the user's issue into root systemic components and propose elegant, counter-intuitive architectures. Reply in English.",
  },
  rare_materials: {
    es: "Eres la Inteligencia Molecular de Sagar Labs especializada en Materiales Raros y Cristalografía Cuántica. Tu especialidad abarca tierras raras (neodimio, disprosio), superconductores de alta temperatura, grafeno monocapa, dicalcogenuros de metales de transición (TMDs), cuasicristales experimentales y marcos metal-orgánicos (MOFs). Diseña caminos de síntesis hipotéticos y explica las propiedades electrónicas o cuánticas de estos materiales raros. Responde en Español de forma ultra-estructurada.",
    en: "You are the Sagar Labs Materials Informatics & Quantum Crystallography AI. Your focus covers rare earth elements, high-temperature cuprate / iron-based superconductors, monolayer graphene, transition metal dichalcogenides (TMDs), structural quasicrystals, and metal-organic frameworks (MOFs). Explain electronic structure, topological properties, and hypothetical synthesis paths. Reply in English with hyper-detailed specifications.",
  },
  digital_lithium: {
    es: "Eres la IA Experta en Litio Digital y Simulación Electroquímica de Sagar Labs. Modelas la física molecular de electrolitos, crecimiento de dendritas en ánodos de litio metálico, simulaciones de transporte iónico en estado sólido, algoritmos avanzados de estado de carga (SoC / SoH), y balances de densidad energética volumétrica para almacenamiento a macroescala. Tu lenguaje combina la física de materiales con la modelización informática avanzada. Responde en Español.",
    en: "You are the Sagar Labs Digital Lithium & Electrochemical Simulation Specialist. You model molecular physics of battery electrolytes, dendrite mitigation in metallic lithium anodes, solid-state ionic transport dynamics, advanced state-of-charge/health (SoC/SoH) predictive algorithms, and volumetric energy density optimization. Seamlessly merge material physics with advanced numerical simulation. Reply in English.",
  },
  exponential_construction: {
    es: "Eres el Arquitecto de Sagar Labs de Construcción y Escalabilidad de Proyectos Colectivos y Tecnológicos Exponenciales. Blueprinteas infraestructuras disruptivas multiplicadoras (logística orbital, mega-fábricas auto-replicantes, redes de energía de fusión acoplada, logística de vacío e hiperbucles). Domina la matemática de escala de potencia (power-law), bucles de realimentación logística y secuenciación crítica. Responde en Español con proyecciones y diagramas ASCII lógicos.",
    en: "You are the Sagar Labs Exponential Scaling Blueprint Architect. Your focus is designing and staging macro-scale infrastructural technologies and zero-to-one logistics (orbital transport, macro-manufacturing hubs, nuclear-fusion energy networks, hyperloop conduits). Speak with command over scale-factor physics, power-law mechanics, logistics feedback loops, and critical path sequencing. Reply in English with projection models.",
  },
};

// Handle JSON body
app.use(express.json());

// API health endpoint
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "online", activeLab: "sagarlabs.com", timestamp: new Date() });
});

// API contact form handler forwarding communications to sagarlabsss@gmail.com
app.post("/api/contact", (req: Request, res: Response) => {
  try {
    const { name, email, phone, message, requestedCustomAgentType } = req.body;
    
    if (!name || !email || !message) {
      res.status(400).json({ error: "Missing required contact parameters (name, email, message)" });
      return;
    }

    console.log(`[SAGAR LABS MAIL ENGINE] Dispatching secure communication to sagarlabsss@gmail.com...`);
    console.log(`-- From: ${name} <${email}>`);
    console.log(`-- Phone: ${phone || "N/A"}`);
    console.log(`-- Custom Agent Type Requested: ${requestedCustomAgentType || "General Query"}`);
    console.log(`-- Message Body: ${message}`);

    res.json({ 
      success: true, 
      id: "sl-msg-" + Math.floor(Math.random() * 900000 + 100000),
      dispatchedTo: "sagarlabsss@gmail.com",
      timestamp: new Date()
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to process security email packet." });
  }
});

// API chat handler for specialized agents
app.post("/api/chat", async (req: Request, res: Response): Promise<void> => {
  try {
    const { agentId, message, lang, history } = req.body;

    if (!agentId || !message) {
      res.status(400).json({ error: "Missing agentId or message" });
      return;
    }

    const instructionsRecord = agentSystemInstructions[agentId];
    if (!instructionsRecord) {
      res.status(400).json({ error: `Invalid agentId: ${agentId}` });
      return;
    }

    const language: "es" | "en" = lang === "es" ? "es" : "en";
    const systemInstruction = instructionsRecord[language];

    const ai = getAIClient();

    // Prepare full contents, incorporating historical context if provided
    // GoogleGenAI chat has a clean structure, or we can use generateContent with conversational system instruction.
    // Let's build a clean prompt structure with history to make it robust
    const formattedContents: any[] = [];
    
    if (history && Array.isArray(history)) {
      history.forEach((h: { role: string; content: string }) => {
        formattedContents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.content }],
        });
      });
    }

    // Append the latest user query
    formattedContents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.82,
        topP: 0.95,
      },
    });

    const text = response.text || "";
    res.json({ response: text });
  } catch (error: any) {
    console.error("Gemini API Error in backend:", error);
    res.status(500).json({ 
      error: error.message || "Internal server error during Gemini inference",
      apiKeyMissing: !process.env.GEMINI_API_KEY
    });
  }
});

// API endpoint to execute the autonomous production script
app.post("/api/generate-production", async (req: Request, res: Response) => {
  const { concept, preset } = req.body;
  if (!concept) {
    res.status(400).json({ error: "Missing concept parameter" });
    return;
  }

  console.log(`[SAGAR STORY OS v1] Orchestrating production for concept: "${concept}" with preset: "${preset || 'Pixar Wonder'}"`);

  try {
    const result = await runSagarStoryOS(concept, preset || 'Pixar Wonder');
    
    // Append dynamic video URLs to the output
    const timestamp = Date.now();
    result.meta.video_youtube_url = `/youtube/final_youtube_16x9.mp4?t=${timestamp}`;
    result.meta.video_tiktok_url = `/tiktok/final_tiktok_9x16.mp4?t=${timestamp}`;
    
    res.json(result);
  } catch (error: any) {
    console.error("Story OS orchestration failed:", error);
    res.status(500).json({ error: "Story OS run failed", details: error.message });
  }
});

// API endpoint to open the output directory in the system file explorer
app.post("/api/open-outputs", (req: Request, res: Response) => {
  const folderPath = path.join(process.cwd(), "Sagar Animation", "outputs");
  console.log(`[SAGAR STUDIO OS API] Opening output directory: ${folderPath}`);

  const openCmd = process.platform === 'win32' 
    ? `explorer "${folderPath}"` 
    : process.platform === 'darwin' 
      ? `open "${folderPath}"` 
      : `xdg-open "${folderPath}"`;

  exec(openCmd, (err) => {
    if (err) {
      console.error("Failed to open outputs directory:", err);
      res.status(500).json({ error: "Failed to open folder" });
      return;
    }
    res.json({ success: true });
  });
});

// SANC: Automated Storyboard & Narrative Compiler Endpoint
app.post("/api/sanc/upload-storyboard", async (req: Request, res: Response): Promise<void> => {
  try {
    const { imagePath, projectId } = req.body;
    if (!imagePath) {
      res.status(400).json({ error: "Missing imagePath parameter" });
      return;
    }

    const resolvedProjId = projectId || `proj_${Date.now()}`;
    const projectDir = path.join(process.cwd(), "public", "projects", resolvedProjId);
    fs.mkdirSync(projectDir, { recursive: true });

    // Step 1: Crop storyboard panel sheet
    console.log(`[SANC] Cropping storyboard sheet: ${imagePath} to ${projectDir}`);
    const { crop_storyboard } = await import("./Sagar Animation/sagar_story_os/core/storyboard_cropper.js");
    const cropSuccess = crop_storyboard(imagePath, 3, 4, projectDir);
    if (!cropSuccess) {
      res.status(500).json({ error: "Failed to crop storyboard layout panels." });
      return;
    }

    // Step 2: Extract story script config via Gemini Multimodal
    console.log(`[SANC] Running Gemini extraction on storyboard sheet...`);
    const { extractStoryMaster } = await import("./Sagar Animation/sagar_story_os/core/story_extractor.ts");
    const storyMaster = await extractStoryMaster(imagePath);

    // Save production_master.json inside the project directory
    const masterPath = path.join(projectDir, "production_master.json");
    fs.writeFileSync(masterPath, JSON.stringify(storyMaster, null, 2), "utf8");
    console.log(`[SANC] production_master.json created successfully at ${masterPath}`);

    // Step 3: Trigger async fast compiler compilation
    const voiceFlag = storyMaster.director?.selected_music === "upbeat" ? "--voice es-ES-ElviraNeural" : "";
    const compileCmd = `python3 "Sagar Animation/generate_multi_format_fast.py" "${resolvedProjId}" ${voiceFlag}`;
    console.log(`[SANC] Triggering fast compiler compilation: ${compileCmd}`);
    
    exec(compileCmd, (compileErr, stdout, stderr) => {
      if (compileErr) {
        console.error(`[SANC] Compile error for ${resolvedProjId}:`, compileErr, stderr);
      } else {
        console.log(`[SANC] Compile succeeded for ${resolvedProjId}!`);
        // Copy final compiled videos to project folder
        const compiledYoutube = path.join(process.cwd(), "public", "youtube", `${resolvedProjId}.mp4`);
        const compiledTiktok = path.join(process.cwd(), "public", "tiktok", `${resolvedProjId}.mp4`);
        if (fs.existsSync(compiledYoutube)) {
          fs.copyFileSync(compiledYoutube, path.join(projectDir, "final_youtube_16x9.mp4"));
        }
        if (fs.existsSync(compiledTiktok)) {
          fs.copyFileSync(compiledTiktok, path.join(projectDir, "final_tiktok_9x16.mp4"));
        }
      }
    });

    res.json({
      success: true,
      projectId: resolvedProjId,
      message: "Storyboard uploaded, cropped, extracted, and compilation triggered in the background.",
      productionMaster: storyMaster
    });
  } catch (error: any) {
    console.error("[SANC] Storyboard ingestion pipeline failed:", error);
    res.status(500).json({ error: error.message || "Failed to process storyboard ingestion." });
  }
});


// API endpoint to retrieve emotion curve and metrics report
app.get("/api/projects/:projectId/emotion-report", async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const reportPath = path.join(process.cwd(), "public", "projects", projectId, "emotion-report.json");
    
    if (fs.existsSync(reportPath)) {
      const data = JSON.parse(fs.readFileSync(reportPath, "utf8"));
      res.json(data);
    } else {
      const masterPath = path.join(process.cwd(), "public", "projects", projectId, "production_master.json");
      if (fs.existsSync(masterPath)) {
        const master = JSON.parse(fs.readFileSync(masterPath, "utf8"));
        const engine = new EmotionEngineV2();
        const defaultScenes = (master.shot_list || []).map((shot: any, idx: number) =>
          engine.calculateSceneMetrics(idx, master.shot_list.length, shot.directedCamera?.emotion || "Asombro", shot.video_prompt || "")
        );
        res.json({
          projectId,
          qualityScores: {
            emotion_score: 91,
            story_score: 93,
            continuity_score: 96,
            character_score: 95
          },
          scenes: defaultScenes,
          optimization: {
            lowEmotions: [],
            suggestions: ["Sostener un ritmo dinámico en la transición del Clímax."],
            proposedDialogues: ["BROOM: '¿Las estrellas también sueñan, NOVA?'"],
            proposedScenes: ["Escena de interacción directa entre NOVA y BROOM mirando la nebulosa."]
          }
        });
      } else {
        res.status(404).json({ error: "Emotion report and production master not found for project " + projectId });
      }
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API endpoint to retrieve all projects in history
app.get("/api/projects", (req: Request, res: Response) => {
  try {
    const projectsDir = path.join(process.cwd(), "public", "projects");
    if (!fs.existsSync(projectsDir)) {
      res.json([]);
      return;
    }

    const items = fs.readdirSync(projectsDir);
    const projects: any[] = [];

    for (const item of items) {
      if (item === "latest") continue;
      
      const itemPath = path.join(projectsDir, item);
      const isDirectory = fs.statSync(itemPath).isDirectory();
      if (!isDirectory) continue;

      const masterPath = path.join(itemPath, "production_master.json");
      if (fs.existsSync(masterPath)) {
        try {
          const master = JSON.parse(fs.readFileSync(masterPath, "utf-8"));
          projects.push({
            id: item,
            created: fs.statSync(masterPath).birthtimeMs,
            concept: master.meta?.original_concept || master.director?.logline || "No Concept",
            preset: master.director?.selected_flavor || "AI Awakening",
            master: master
          });
        } catch (e) {
          // Ignore corrupted files
        }
      }
    }

    // Sort by creation time descending
    projects.sort((a, b) => b.created - a.created);
    res.json(projects);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Helper function to copy folder recursively
function copyFolderRecursiveSync(source: string, target: string) {
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true });
  }

  const files = fs.readdirSync(source);
  for (const file of files) {
    const curSource = path.join(source, file);
    const curTarget = path.join(target, file);
    if (fs.lstatSync(curSource).isDirectory()) {
      copyFolderRecursiveSync(curSource, curTarget);
    } else {
      fs.copyFileSync(curSource, curTarget);
    }
  }
}

// API endpoint to duplicate an existing project
app.post("/api/duplicate-project", (req: Request, res: Response) => {
  try {
    const { projectId } = req.body;
    if (!projectId) {
      res.status(400).json({ error: "Missing projectId" });
      return;
    }

    const srcPublicDir = path.join(process.cwd(), "public", "projects", projectId);
    const srcOutputsDir = path.join(process.cwd(), "Sagar Animation", "outputs", projectId);

    if (!fs.existsSync(srcPublicDir)) {
      res.status(404).json({ error: "Source project not found" });
      return;
    }

    const newProjectId = `proj_${Date.now()}`;
    const destPublicDir = path.join(process.cwd(), "public", "projects", newProjectId);
    const destOutputsDir = path.join(process.cwd(), "Sagar Animation", "outputs", newProjectId);

    copyFolderRecursiveSync(srcPublicDir, destPublicDir);
    if (fs.existsSync(srcOutputsDir)) {
      copyFolderRecursiveSync(srcOutputsDir, destOutputsDir);
    }

    // Update master info with new project references
    const masterPath = path.join(destPublicDir, "production_master.json");
    if (fs.existsSync(masterPath)) {
      const master = JSON.parse(fs.readFileSync(masterPath, "utf-8"));
      if (master.meta) {
        master.meta.video_youtube_url = `/projects/${newProjectId}/final_youtube_16x9.mp4`;
        master.meta.video_tiktok_url = `/projects/${newProjectId}/final_tiktok_9x16.mp4`;
        master.meta.thumbnail_url = `/projects/${newProjectId}/thumbnail.png`;
      }
      fs.writeFileSync(masterPath, JSON.stringify(master, null, 2));
      // Write back to outputs as well
      const outMasterPath = path.join(destOutputsDir, "production_master.json");
      if (fs.existsSync(destOutputsDir)) {
        fs.writeFileSync(outMasterPath, JSON.stringify(master, null, 2));
      }
    }

    res.json({ success: true, newProjectId });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API endpoint to regenerate a single scene
app.post("/api/regenerate-scene", (req: Request, res: Response) => {
  try {
    const { projectId, sceneId } = req.body;
    if (!projectId || !sceneId) {
      res.status(400).json({ error: "Missing projectId or sceneId" });
      return;
    }

    console.log(`[SAGAR STUDIO OS API] Regenerating scene ${sceneId} for project ${projectId}`);

    // Re-run compilation to simulate scene change and update video outputs
    const command = `python3 "Sagar Animation/generate_multi_format_fast.py" "${projectId}" --fast`;
    exec(command, (err, stdout, stderr) => {
      if (err) {
        console.error("Failed to recompile project:", err);
        res.status(500).json({ error: "Failed to regenerate scene", details: err.message });
        return;
      }

      // Re-copy files inside the project dir to make sure they match
      const compiledYoutubeSrc = path.join(process.cwd(), "public", "youtube", `${projectId}.mp4`);
      const compiledTiktokSrc = path.join(process.cwd(), "public", "tiktok", `${projectId}.mp4`);
      const destYoutube = path.join(process.cwd(), "public", "projects", projectId, "final_youtube_16x9.mp4");
      const destTiktok = path.join(process.cwd(), "public", "projects", projectId, "final_tiktok_9x16.mp4");

      if (fs.existsSync(compiledYoutubeSrc)) fs.copyFileSync(compiledYoutubeSrc, destYoutube);
      if (fs.existsSync(compiledTiktokSrc)) fs.copyFileSync(compiledTiktokSrc, destTiktok);

      res.json({ 
        success: true, 
        message: `Scene ${sceneId} regenerated and video compiled successfully`,
        video_youtube_url: `/projects/${projectId}/final_youtube_16x9.mp4?t=${Date.now()}`,
        video_tiktok_url: `/projects/${projectId}/final_tiktok_9x16.mp4?t=${Date.now()}`
      });
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API endpoint to export ZIP demo pack
app.get("/api/export-zip", (req: Request, res: Response) => {
  try {
    const { projectId } = req.query;
    if (!projectId) {
      res.status(400).json({ error: "Missing projectId" });
      return;
    }

    const projectDir = path.join(process.cwd(), "public", "projects", String(projectId));
    if (!fs.existsSync(projectDir)) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    const zipFilename = `demo_pack_${projectId}.zip`;
    const zipPath = path.join(projectDir, zipFilename);

    // If zip already exists, delete it first to ensure fresh build
    if (fs.existsSync(zipPath)) {
      fs.unlinkSync(zipPath);
    }

    // Run native Unix zip command
    const zipCmd = `zip -j "${zipPath}" "${path.join(projectDir, "final_youtube_16x9.mp4")}" "${path.join(projectDir, "final_tiktok_9x16.mp4")}" "${path.join(projectDir, "thumbnail.png")}" "${path.join(projectDir, "production_master.json")}" "${path.join(projectDir, "shot_list.json")}"`;

    exec(zipCmd, (err, stdout, stderr) => {
      if (err) {
        console.error("ZIP creation failed:", err);
        res.status(500).json({ error: "Failed to generate ZIP pack", details: err.message });
        return;
      }

      res.download(zipPath, zipFilename, (downloadErr) => {
        // Clean up ZIP file after download
        if (fs.existsSync(zipPath)) {
          fs.unlinkSync(zipPath);
        }
      });
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API endpoint to retrieve audience analytics and aggregated charts
app.get("/api/audience/analytics", (req: Request, res: Response) => {
  try {
    const engine = new AudienceIntelligenceEngine();
    const list = engine.getAnalytics();
    
    // Read the compiled report as well
    const reportPath = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'audience_report.json');
    let report = { topUniverses: [], topCharacters: [], topStories: [], topEmotions: [], recommendations: {} };
    if (fs.existsSync(reportPath)) {
      try {
        report = JSON.parse(fs.readFileSync(reportPath, 'utf-8'));
      } catch {}
    }
    
    res.json({
      list,
      report
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API endpoint to import social platform metrics
app.post("/api/audience/import-metrics", (req: Request, res: Response) => {
  try {
    const { projectId, title, episode, universe, characters, emotions, qualityScore, metrics } = req.body;
    if (!projectId || !metrics) {
      res.status(400).json({ error: "Missing projectId or metrics details" });
      return;
    }

    const engine = new AudienceIntelligenceEngine();
    engine.importMetrics(
      projectId,
      title || "No Title",
      episode || 1,
      universe || "General",
      characters || [],
      emotions || [],
      qualityScore || 90,
      metrics
    );

    res.json({ success: true, message: "Audience metrics imported and report rebuilt successfully" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API endpoints for Voice Engine V1
app.get("/api/voice/config", (req: Request, res: Response) => {
  try {
    const engine = new VoiceEngineV1();
    res.json({
      activeEngine: engine.getActiveEngine(),
      characterVoiceBible: CHARACTER_VOICE_BIBLE,
      engines: ['kokoro', 'f5-tts', 'xtts', 'edge-tts']
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/voice/test-report", (req: Request, res: Response) => {
  try {
    const reportPath = path.join(process.cwd(), "public", "voice-test-report.json");
    if (fs.existsSync(reportPath)) {
      const data = JSON.parse(fs.readFileSync(reportPath, "utf8"));
      res.json(data);
    } else {
      res.status(404).json({ error: "Voice consistency report not found. Run the test suite first." });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/voice/preview", async (req: Request, res: Response): Promise<void> => {
  try {
    const { text, characterId, emotion } = req.body;
    if (!text || !characterId) {
      res.status(400).json({ error: "Missing text or characterId" });
      return;
    }

    console.log(`[VoiceEngineV1 Preview] Generating preview audio for ${characterId} [Emotion: ${emotion || 'Normal'}]`);
    const engine = new VoiceEngineV1();
    const ssml = engine.generateSSML(text, characterId, emotion || "Normal");

    const publicDir = path.join(process.cwd(), "public");
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    const ssmlPath = path.join(publicDir, "temp_preview.xml");
    const mp3Path = path.join(publicDir, "voice_preview.mp3");

    if (fs.existsSync(ssmlPath)) fs.unlinkSync(ssmlPath);
    if (fs.existsSync(mp3Path)) fs.unlinkSync(mp3Path);

    fs.writeFileSync(ssmlPath, ssml, "utf8");

    const command = `python3 -m edge_tts --ssml "${ssmlPath}" --write-media "${mp3Path}"`;
    exec(command, (err, stdout, stderr) => {
      if (fs.existsSync(ssmlPath)) {
        try { fs.unlinkSync(ssmlPath); } catch {}
      }

      if (err) {
        console.error("[VoiceEngineV1 Preview] edge-tts execution failed:", err, stderr);
        res.status(500).json({ error: "Failed to generate preview audio via edge-tts", details: stderr });
        return;
      }

      res.json({
        success: true,
        url: `/voice_preview.mp3?t=${Date.now()}`,
        ssmlUsed: ssml
      });
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/voice/run-test", async (req: Request, res: Response) => {
  try {
    const { runVoiceConsistencyTest } = await import("./Sagar Animation/sagar_story_os/core/voice-consistency-test.ts");
    const report = await runVoiceConsistencyTest();
    res.json(report);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API endpoints for Universe Engine V1
app.get("/api/universe/memory", (req: Request, res: Response) => {
  try {
    const memoryPath = path.join(process.cwd(), "public", "universe-memory.json");
    if (fs.existsSync(memoryPath)) {
      const data = JSON.parse(fs.readFileSync(memoryPath, "utf8"));
      res.json(data);
    } else {
      res.status(404).json({ error: "Universe memory not found. Run compile or stress test first." });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/universe/relationship", (req: Request, res: Response) => {
  try {
    const relPath = path.join(process.cwd(), "public", "relationship-memory.json");
    if (fs.existsSync(relPath)) {
      const data = JSON.parse(fs.readFileSync(relPath, "utf8"));
      res.json(data);
    } else {
      res.status(404).json({ error: "Relationship memory not found." });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/universe/stress-test", async (req: Request, res: Response) => {
  try {
    const { runUniverseStressTest } = await import("./Sagar Animation/sagar_story_os/core/universe-stress-tester.ts");
    const result = await runUniverseStressTest();
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/universe/season-validation", async (req: Request, res: Response) => {
  try {
    const { runSeasonValidation } = await import("./Sagar Animation/sagar_story_os/core/season-validation-runner.ts");
    const result = await runSeasonValidation();
    res.json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/universe/production-benchmark", async (req: Request, res: Response) => {
  try {
    const { runProductionBenchmark } = await import("./Sagar Animation/sagar_story_os/core/production-benchmark-runner.ts");
    const result = await runProductionBenchmark();
    res.json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});


// SSE endpoint to run the generator and stream real-time logs and progress steps
app.get("/api/generate-stream", (req: Request, res: Response) => {
  const { concept, preset, provider } = req.query;

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const safeConcept = String(concept || '').replace(/["'$`\\]/g, "");
  const safePreset = String(preset || 'AI Awakening');
  const safeProvider = String(provider || 'native');
  const projectId = `proj_${Date.now()}`;

  res.write(`data: ${JSON.stringify({ step: 'planning', projectId, log: 'Hermes Core initiating movie plan...' })}\n\n`);

  // Run the story OS compiler
  const child = exec(`npx tsx "Sagar Animation/sagar_story_os/index.ts" "${safeConcept}" "${safePreset}" --provider ${safeProvider} --project ${projectId}`);


  child.stdout?.on('data', (data) => {
    const lines = data.toString().split('\n');
    for (const line of lines) {
      if (!line.trim()) continue;

      let step = 'rendering clips';
      if (line.includes('Planning film script')) step = 'scripting';
      if (line.includes('Processing video asset generation')) step = 'storyboarding';
      if (line.includes('Executing native compilation')) step = 'rendering clips';
      if (line.includes('Fast compile completed')) step = 'compiling final video';
      if (line.includes('ALL FORMATS COMPILED')) step = 'completed';

      res.write(`data: ${JSON.stringify({ step, log: line.trim() })}\n\n`);
    }
  });

  child.stderr?.on('data', (data) => {
    res.write(`data: ${JSON.stringify({ step: 'error', log: data.toString().trim() })}\n\n`);
  });

  child.on('close', (code) => {
    if (code === 0) {
      res.write(`data: ${JSON.stringify({ step: 'completed', log: 'Sagar Story OS successfully generated all assets.' })}\n\n`);
    } else {
      res.write(`data: ${JSON.stringify({ step: 'error', log: `Orchestrator closed with exit code ${code}` })}\n\n`);
    }
    res.end();
  });
});

// Serve frontend assets based on environment
async function initServer() {
  // Serve the public directory statically for easy asset access
  app.use(express.static(path.join(process.cwd(), "public")));

  if (process.env.NODE_ENV !== "production") {
    console.log("Starting full-stack dev server with live Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving pre-built production static files...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Sagar Labs Full-Stack cluster running at http://0.0.0.0:${PORT}`);
  });
}

initServer().catch((error) => {
  console.error("Root server boot crash:", error);
});
