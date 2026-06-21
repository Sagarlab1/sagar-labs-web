import fs from "fs";
import path from "path";
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export interface StoryExtractorResult {
  director: {
    selected_music: string;
    selected_flavor: string;
    logline: string;
  };
  shot_list: Array<{
    shot_id: string;
    duration: string;
    video_prompt: string;
    audio_design_note: string;
  }>;
}

/**
 * Extracts story text, actions, and dialogues from a storyboard image using Gemini Multimodal,
 * returning a complete structured production_master JSON.
 */
export async function extractStoryMaster(imagePath: string): Promise<StoryExtractorResult> {
  if (!fs.existsSync(imagePath)) {
    throw new Error(`Storyboard image not found at: ${imagePath}`);
  }

  console.log(`[SANC Extractor] Analizándola con Gemini Vision: ${path.basename(imagePath)}`);
  
  const imageBase64 = fs.readFileSync(imagePath).toString("base64");
  const mimeType = imagePath.endsWith(".png") ? "image/png" : "image/jpeg";

  const systemInstruction = `
    Eres el Technical Director y Guionista Principal de Sagar Animation.
    Tu objetivo es transcribir y estructurar la información del storyboard de "Broom & Nova" para el compilador de video.
  `;

  const prompt = `
    Analiza esta hoja de storyboard/guion gráfico. Contiene 12 cuadros numerados ordenados del 1 al 12.
    
    Para cada uno de los 12 cuadros:
    1. Lee el título del cuadro (ej. "1. EL INICIO DE UNA NUEVA MISIÓN").
    2. Lee el texto de "ACCIÓN" y tradúcelo al inglés en detalle para usarlo como prompt de generación de video.
    3. Lee los diálogos exactos en español.
    
    Genera un archivo JSON de configuración con la estructura exacta detallada a continuación.
    - selected_music debe ser "upbeat" (para temas alegres y optimistas) o "orchestral" (para temas épicos).
    - duration debe ser "10s" para cada escena.
    - video_prompt debe ser el prompt de video traducido al inglés.
    - audio_design_note debe ser el diálogo transcrito textualmente en español indicando quién habla, formateado como: Speaker: "diálogo". (ej. Broom: "¡Qué hace tan especial a los humanos!" Nova: "Su perseverancia. ¡Vamos a descubrirlo!").
    
    Formato del JSON esperado:
    {
      "director": {
        "selected_music": "upbeat",
        "selected_flavor": "Pixar Wonder",
        "logline": "<Resumen breve de la sinopsis en español>"
      },
      "shot_list": [
        {
          "shot_id": "SHOT_01",
          "duration": "10s",
          "video_prompt": "A highly detailed Pixar 3D render of Broom and Nova looking at the horizon, starry sky...",
          "audio_design_note": "Broom: '¿Qué hace tan especial a los humanos?' Nova: 'Su perseverancia. ¡Vamos a descubrirlo!'"
        }
      ]
    }
    
    Devuelve ÚNICAMENTE el JSON crudo en texto plano sin bloques de código triple backtick.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { inlineData: { data: imageBase64, mimeType } },
            { text: prompt }
          ]
        }
      ],
      config: {
        systemInstruction,
        temperature: 0.15, // Low temperature for maximum extraction accuracy
      }
    });

    const text = response.text || "";
    // Clean codeblock markers if any
    const cleanJson = text.replace(/```json/g, "").replace(/```/g, "").trim();
    return JSON.parse(cleanJson) as StoryExtractorResult;
  } catch (error: any) {
    console.error("Failed to parse or extract story with Gemini:", error);
    throw new Error(`SANC Extractor failed: ${error.message}`);
  }
}
