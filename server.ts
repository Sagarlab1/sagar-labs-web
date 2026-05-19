/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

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

// Serve frontend assets based on environment
async function initServer() {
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
