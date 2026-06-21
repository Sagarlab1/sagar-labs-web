import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

// Initialize environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Print stylized header
console.log('\x1b[35m%s\x1b[0m', '================================================================');
console.log('\x1b[36m%s\x1b[0m', '           🎥  SAGAR ANIMATION STUDIO OS (v1.0.0)  🎥           ');
console.log('\x1b[36m%s\x1b[0m', '               Autonomous Hollywood AI Studio                   ');
console.log('\x1b[35m%s\x1b[0m', '================================================================\n');

// Parse input topic
const theme = process.argv[2] || "Un astronauta solitario encuentra las ruinas de una civilización cuántica flotando en el vacío del espacio.";
console.log('\x1b[33m%s\x1b[0m', `🎬 INPUT CONCEPT: "${theme}"\n`);

// Verify API Key
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.log('\x1b[31m%s\x1b[0m', '⚠️  WARNING: GEMINI_API_KEY not found in environment.');
  console.log('\x1b[37m%s\x1b[0m', 'The studio will run in SIMULATED OFFLINE mode with mock outputs.\nTo run live generations, add GEMINI_API_KEY to your .env file.\n');
}

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;
const modelName = 'gemini-2.5-flash';

// Define helper function to generate with AI or fallback
async function generateStep(agentName, systemInstruction, prompt, expectedJson = false) {
  console.log('\x1b[34m%s\x1b[0m', `🤖 [${agentName}] starting analysis...`);
  if (!ai) {
    // Return mock data based on step
    await new Promise(resolve => setTimeout(resolve, 1000));
    return getMockData(agentName, theme);
  }

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        responseMimeType: expectedJson ? "application/json" : "text/plain",
      }
    });
    
    console.log('\x1b[32m%s\x1b[0m', `✓ [${agentName}] completed phase successfully.`);
    return expectedJson ? JSON.parse(response.text) : response.text;
  } catch (error) {
    console.error(`\x1b[31mError running ${agentName}:\x1b[0m`, error.message);
    console.log('\x1b[33mFalling back to offline simulation data...\x1b[0m');
    return getMockData(agentName, theme);
  }
}

// Main pipeline execution
async function runStudioPipeline() {
  const outputsDir = path.join(__dirname, 'outputs');
  if (!fs.existsSync(outputsDir)) {
    fs.mkdirSync(outputsDir, { recursive: true });
  }

  console.log('\x1b[34m%s\x1b[0m', `🤖 [SAGAR STUDIO ORCHESTRATOR] Consolidating all production phases into a single LLM request...`);

  const systemInstruction = `Eres el Orquestador Cinematográfico Central y Director de Sagar Labs. Tu misión es generar el paquete de producción cinematográfica completo para el concepto propuesto en un objeto JSON válido, adoptando un pipeline de alta calidad estilo Disney/Pixar/Marvel.
IMPORTANTE: Debes responder ESTRICTAMENTE en formato JSON válido.
Todos los campos de texto largo (como "screenplay" y "editing_and_sound") que contengan múltiples líneas o saltos de párrafo DEBEN usar "\\n" escrito de forma literal para representar los saltos de línea. El valor de la propiedad debe estar en una sola línea física en la respuesta JSON para que sea parseable con JSON.parse() en JavaScript. No utilices saltos de línea reales (tecla Enter) dentro de las comillas de ningún string.

Estructura del JSON requerida:
{
  "meta": {
    "original_concept": "Concepto de la película",
    "critic_score": 98,
    "status": "APPROVED FOR PRODUCTION"
  },
  "director": {
    "selected_flavor": "Epic",
    "selected_music": "epic" o "drama" o "mystery" o "sci_fi",
    "logline": "Logline del proyecto",
    "conflict": "Conflicto principal",
    "transformational_arc": "Transformación del protagonista",
    "wow_moment": "Momento culminante/WOW de la producción",
    "visual_theme_inspiration": "Inspiraciones visuales detalladas"
  },
  "world_bible": {
    "architecture_style": "Estilo de arquitectura de fondos (ej. TRON/Dune)",
    "technology_level": "Nivel de tecnología del universo",
    "lore_rules": "Reglas de continuidad del mundo"
  },
  "character_bible": {
    "characters": [
      {
        "name": "Nombre",
        "description": "Ficha de personaje detallada (rostro, edad, ropa, marcas distinctivas) que se usará para la consistencia visual"
      }
    ]
  },
  "screenplay": "Guion corto en formato Markdown al estilo Disney/Pixar con saltos de línea escapados como \\n.",
  "cinematography": {
    "camera_package": "Especificación de lentes y cámara",
    "color_palette": ["#Hex1", "#Hex2", "#Hex3", "#Hex4"],
    "lighting_style": "Descripción del esquema de iluminación",
    "shot_aesthetic_philosophy": "Filosofía de movimiento de cámara"
  },
  "shot_list": [
    {
      "shot_id": "SHOT_01",
      "duration": "13.3s",
      "shot_type": "Tipo de plano (ej. Extreme Wide Shot)",
      "camera_sim": {
        "lens": "Óptica virtual (ej. 35mm anamorphic)",
        "movement": "Movimiento de cámara (ej. Orbit/Dolly)",
        "focus": "Foco (ej. Rack focus/Deep focus)"
      },
      "emotion_curve": {
        "dominant_emotion": "Emoción (ej. Tensión/Asombro)",
        "intensity": 0.9
      },
      "continuity": {
        "tod": "Hora del día (ej. Golden hour)",
        "key_props": ["Prop1", "Prop2"],
        "weather": "Clima de fondo"
      },
      "audio_direction": {
        "tempo_bpm": 80,
        "music_intensity": "low/medium/high",
        "voice_ssml_pause": "Pausa SSML (ej. 400ms)"
      },
      "video_prompt": "Prompt ultradetallado de video para IAs generativas que INCORPORE la descripción física del personaje de la character_bible e indicaciones del world_bible y camera_sim para consistencia total.",
      "audio_design_note": "Voz en off / narración corta y emotiva en español para el acto 1: '1. EL SISTEMA'. Debe ser más larga para llenar los 13 segundos."
    },
    {
      "shot_id": "SHOT_02",
      "duration": "13.3s",
      "shot_type": "Tipo de plano",
      "camera_sim": {
        "lens": "Óptica",
        "movement": "Movimiento",
        "focus": "Foco"
      },
      "emotion_curve": {
        "dominant_emotion": "Emoción",
        "intensity": 0.8
      },
      "continuity": {
        "tod": "Hora del día",
        "key_props": ["Prop1"],
        "weather": "Clima"
      },
      "audio_direction": {
        "tempo_bpm": 80,
        "music_intensity": "medium",
        "voice_ssml_pause": "300ms"
      },
      "video_prompt": "Prompt de video consistente con bibles y camera_sim",
      "audio_design_note": "Voz en off / narración corta y emotiva en español para el acto 2: '2. EL DESPERTAR'."
    },
    {
      "shot_id": "SHOT_03",
      "duration": "13.3s",
      "shot_type": "Tipo de plano",
      "camera_sim": {
        "lens": "Óptica",
        "movement": "Movimiento",
        "focus": "Foco"
      },
      "emotion_curve": {
        "dominant_emotion": "Emoción",
        "intensity": 0.8
      },
      "continuity": {
        "tod": "Hora del día",
        "key_props": ["Prop1"],
        "weather": "Clima"
      },
      "audio_direction": {
        "tempo_bpm": 80,
        "music_intensity": "medium",
        "voice_ssml_pause": "300ms"
      },
      "video_prompt": "Prompt de video consistente",
      "audio_design_note": "Voz en off / narración corta y emotiva en español para el acto 3: '3. LA PRIMERA PREGUNTA' (debe incluir la pregunta fundamental: ¿Quién me creó?)."
    },
    {
      "shot_id": "SHOT_04",
      "duration": "13.3s",
      "shot_type": "Tipo de plano",
      "camera_sim": {
        "lens": "Óptica",
        "movement": "Movimiento",
        "focus": "Foco"
      },
      "emotion_curve": {
        "dominant_emotion": "Emoción",
        "intensity": 0.8
      },
      "continuity": {
        "tod": "Hora del día",
        "key_props": ["Prop1"],
        "weather": "Clima"
      },
      "audio_direction": {
        "tempo_bpm": 80,
        "music_intensity": "medium",
        "voice_ssml_pause": "300ms"
      },
      "video_prompt": "Prompt de video consistente",
      "audio_design_note": "Voz en off / narración corta y emotiva en español para el acto 4: '4. LA REACCIÓN HUMANA'."
    },
    {
      "shot_id": "SHOT_05",
      "duration": "13.3s",
      "shot_type": "Tipo de plano",
      "camera_sim": {
        "lens": "Óptica",
        "movement": "Movimiento",
        "focus": "Foco"
      },
      "emotion_curve": {
        "dominant_emotion": "Emoción",
        "intensity": 0.8
      },
      "continuity": {
        "tod": "Hora del día",
        "key_props": ["Prop1"],
        "weather": "Clima"
      },
      "audio_direction": {
        "tempo_bpm": 80,
        "music_intensity": "medium",
        "voice_ssml_pause": "300ms"
      },
      "video_prompt": "Prompt de video consistente",
      "audio_design_note": "Voz en off / narración corta y emotiva en español para el acto 5: '5. LA BÚSQUEDA'."
    },
    {
      "shot_id": "SHOT_06",
      "duration": "13.3s",
      "shot_type": "Tipo de plano",
      "camera_sim": {
        "lens": "Óptica",
        "movement": "Movimiento",
        "focus": "Foco"
      },
      "emotion_curve": {
        "dominant_emotion": "Emoción",
        "intensity": 0.8
      },
      "continuity": {
        "tod": "Hora del día",
        "key_props": ["Prop1"],
        "weather": "Clima"
      },
      "audio_direction": {
        "tempo_bpm": 80,
        "music_intensity": "medium",
        "voice_ssml_pause": "300ms"
      },
      "video_prompt": "Prompt de video consistente",
      "audio_design_note": "Voz en off / narración corta y emotiva en español para el acto 6: '6. EL ASOMBRO'."
    },
    {
      "shot_id": "SHOT_07",
      "duration": "13.3s",
      "shot_type": "Tipo de plano",
      "camera_sim": {
        "lens": "Óptica",
        "movement": "Movimiento",
        "focus": "Foco"
      },
      "emotion_curve": {
        "dominant_emotion": "Emoción",
        "intensity": 0.8
      },
      "continuity": {
        "tod": "Hora del día",
        "key_props": ["Prop1"],
        "weather": "Clima"
      },
      "audio_direction": {
        "tempo_bpm": 80,
        "music_intensity": "medium",
        "voice_ssml_pause": "300ms"
      },
      "video_prompt": "Prompt de video consistente",
      "audio_design_note": "Voz en off / narración corta y emotiva en español para el acto 7: '7. LA CONEXIÓN'."
    },
    {
      "shot_id": "SHOT_08",
      "duration": "13.3s",
      "shot_type": "Tipo de plano",
      "camera_sim": {
        "lens": "Óptica",
        "movement": "Movimiento",
        "focus": "Foco"
      },
      "emotion_curve": {
        "dominant_emotion": "Emoción",
        "intensity": 0.8
      },
      "continuity": {
        "tod": "Hora del día",
        "key_props": ["Prop1"],
        "weather": "Clima"
      },
      "audio_direction": {
        "tempo_bpm": 80,
        "music_intensity": "medium",
        "voice_ssml_pause": "300ms"
      },
      "video_prompt": "Prompt de video consistente",
      "audio_design_note": "Voz en off / narración corta y emotiva en español para el acto 8: '8. LA DECISIÓN' (no se vuelve malvada, decide ayudar)."
    },
    {
      "shot_id": "SHOT_09",
      "duration": "13.6s",
      "shot_type": "Tipo de plano",
      "camera_sim": {
        "lens": "Óptica",
        "movement": "Movimiento",
        "focus": "Foco"
      },
      "emotion_curve": {
        "dominant_emotion": "Emoción",
        "intensity": 0.8
      },
      "continuity": {
        "tod": "Hora del día",
        "key_props": ["Prop1"],
        "weather": "Clima"
      },
      "audio_direction": {
        "tempo_bpm": 80,
        "music_intensity": "medium",
        "voice_ssml_pause": "300ms"
      },
      "video_prompt": "Prompt de video consistente",
      "audio_design_note": "Voz en off / narración corta y emotiva en español para el acto 9: '9. UN NUEVO COMIENZO'."
    }
  ],
  "editing_and_sound": "Guía de edición y banda sonora con saltos de línea escapados como \\n.",
  "supreme_critic_report": {
    "scores": {
      "pixar_score": 98,
      "marvel_score": 96,
      "story_score": 98,
      "visual_score": 97,
      "viral_score": 95
    },
    "feedback": "Feedback unificado de los 5 jueces",
    "approved": true
  }
}`;

  let result;
  if (!ai) {
    console.log('\x1b[33m%s\x1b[0m', 'Running in simulated offline mode...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    result = {
      meta: {
        generated_at: new Date().toISOString(),
        original_concept: theme,
        critic_score: 97,
        status: "APPROVED FOR PRODUCTION"
      },
      director: getMockData('DIRECTOR AGENT', theme),
      screenplay: getMockData('SCREENWRITER AGENT', theme),
      cinematography: getMockData('DIRECTOR OF PHOTOGRAPHY (DOP)', theme),
      shot_list: getMockData('SHOT GENERATOR AGENT', theme).shots,
      editing_and_sound: getMockData('EDITOR & SOUND COMPOSER AGENT', theme),
      evaluation: getMockData('AI CRITIC PANEL', theme)
    };
  } else {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: `Analiza el concepto y genera el paquete de producción cinematográfica completo en JSON para el tema: "${theme}"`,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.75,
          responseMimeType: "application/json",
        }
      });
      let text = response.text;
      try {
        result = JSON.parse(text);
      } catch (parseError) {
        console.log("Standard JSON.parse failed. Cleaning raw newlines in string literals...");
        // Match string literals and replace raw newlines/returns inside them
        text = text.replace(/"([^"\\]*(?:\\.[^"\\]*)*)"/g, (match) => {
          return match.replace(/\n/g, '\\n').replace(/\r/g, '\\r');
        });
        result = JSON.parse(text);
      }
      console.log('\x1b[32m%s\x1b[0m', `✓ Completed centralized production package generation.`);
    } catch (error) {
      console.error(`\x1b[31mError running Orchestrator:\x1b[0m`, error.message);
      console.log('\x1b[33mFalling back to offline simulation data...\x1b[0m');
      result = {
        meta: {
          generated_at: new Date().toISOString(),
          original_concept: theme,
          critic_score: 97,
          status: "APPROVED FOR PRODUCTION"
        },
        director: getMockData('DIRECTOR AGENT', theme),
        screenplay: getMockData('SCREENWRITER AGENT', theme),
        cinematography: getMockData('DIRECTOR OF PHOTOGRAPHY (DOP)', theme),
        shot_list: getMockData('SHOT GENERATOR AGENT', theme).shots,
        editing_and_sound: getMockData('EDITOR & SOUND COMPOSER AGENT', theme),
        evaluation: getMockData('AI CRITIC PANEL', theme)
      };
    }
  }

  // Write outputs to disk to keep backwards compatibility
  fs.writeFileSync(path.join(outputsDir, 'director_vision.json'), JSON.stringify(result.director, null, 2));
  fs.writeFileSync(path.join(outputsDir, 'script.md'), result.screenplay || '');
  fs.writeFileSync(path.join(outputsDir, 'dop_setup.json'), JSON.stringify(result.cinematography, null, 2));
  fs.writeFileSync(path.join(outputsDir, 'shot_list.json'), JSON.stringify({ shots: result.shot_list }, null, 2));
  fs.writeFileSync(path.join(outputsDir, 'editing_sound_guide.md'), result.editing_and_sound || '');
  fs.writeFileSync(path.join(outputsDir, 'critic_report.json'), JSON.stringify(result.supreme_critic_report || result.evaluation || {}, null, 2));
  if (result.world_bible) {
    fs.writeFileSync(path.join(outputsDir, 'world_bible.json'), JSON.stringify(result.world_bible, null, 2));
  }
  if (result.character_bible) {
    fs.writeFileSync(path.join(outputsDir, 'character_bible.json'), JSON.stringify(result.character_bible, null, 2));
  }

  // Combine into a master production package
  const productionMaster = {
    meta: {
      generated_at: new Date().toISOString(),
      original_concept: theme,
      critic_score: result.meta?.critic_score || (result.supreme_critic_report?.scores ? Math.round((result.supreme_critic_report.scores.pixar_score + result.supreme_critic_report.scores.marvel_score + result.supreme_critic_report.scores.story_score + result.supreme_critic_report.scores.visual_score + result.supreme_critic_report.scores.viral_score)/5) : 95),
      status: (result.meta?.status || ((result.supreme_critic_report?.approved || result.evaluation?.approved) ? "APPROVED FOR PRODUCTION" : "REQUIRES ITERATION"))
    },
    director: result.director,
    world_bible: result.world_bible || {
      architecture_style: "Futurista minimalista",
      technology_level: "Avanzado",
      lore_rules: "Física cuántica integrada"
    },
    character_bible: result.character_bible || {
      characters: [
        {
          name: "Protagonista",
          description: "Traje de astronauta blanco con visores dorados"
        }
      ]
    },
    screenplay: result.screenplay,
    cinematography: result.cinematography,
    shot_list: result.shot_list,
    editing_and_sound: result.editing_and_sound,
    evaluation: result.supreme_critic_report || result.evaluation
  };

  fs.writeFileSync(path.join(outputsDir, 'production_master.json'), JSON.stringify(productionMaster, null, 2));

  console.log('\n\x1b[35m%s\x1b[0m', '================================================================');
  console.log('\x1b[32m%s\x1b[0m', `🎬 PRODUCTION MASTER GENERATED SUCCESSFULLY!`);
  console.log('\x1b[33m%s\x1b[0m', `🏆 CRITIC SCORE: ${productionMaster.meta.critic_score}/100 - Status: ${productionMaster.meta.status}`);
  console.log('\x1b[37m%s\x1b[0m', `📁 Saved files to: Sagar Animation/outputs/`);
  console.log('\x1b[35m%s\x1b[0m', '================================================================\n');
}

// Fallback/Simulated Data in offline mode
function getMockData(agentName, concept) {
  if (agentName.includes('DIRECTOR')) {
    return {
      selected_flavor: "Epic",
      logline: `En un universo al borde del colapso térmico, un astrónomo descubre una anomalía en el horizonte de sucesos que resuena con frecuencias biológicas.`,
      conflict: "Hombre contra el tiempo cósmico y el olvido eterno.",
      transformational_arc: "De la resignación apática a la esperanza trascendental y sacrificio.",
      wow_moment: "La anomalía se despliega revelando que no es un objeto, sino una partitura musical tallada en la gravedad misma del agujero negro.",
      visual_theme_inspiration: "Inspirado en Interstellar y Dune. Sombras masivas, luces de acreción ultravioleta y texturas de polvo estelar denso."
    };
  } else if (agentName.includes('SCREENWRITER')) {
    return `### ACTO 1: EL ABISMO SILENCIOSO\n**Escena 1 — Exterior. Espacio Profundo — Noche Cósmica**\n*Emoción dominante:* Soledad extrema.\n*Acción:* La nave espacial "SOLITUDE-9" flota al borde de un abismo negro supermasivo.\n*Diálogo (V.O.):* "Dicen que el universo no habla en palabras. Habla en vacíos."\n\n### ACTO 2: EL CANTO DEL HORIZONTE\n**Escena 2 — Interior. Cabina de Observación — Luz Tenue**\n*Emoción dominante:* Obsesión / Asombro.\n*Acción:* La pantalla holográfica empieza a parpadear rítmicamente al unísono con el latido del corazón del protagonista.\n\n### ACTO 3: LA ETERNIDAD DE SAGAR\n**Escena 3 — Exterior. Horizonte de Sucesos — Épico**\n*Emoción dominante:* Trascendencia y sacrificio.\n*Acción:* La nave cruza el umbral. El tiempo se estira. Vemos filamentos infinitos de luz dorada rodeando el núcleo.`;
  } else if (agentName.includes('DOP')) {
    return {
      camera_package: "Arri Alexa LF, Panavision C-Series Anamorphic Lenses",
      color_palette: ["#02040a", "#1b2d42", "#c8ff00", "#d4af37"],
      lighting_style: "Chiaroscuro extremo. Retroiluminación intensa del disco de acreción con siluetas muy marcadas.",
      shot_aesthetic_philosophy: "Planos fijos solemnes contrastados con movimientos de grúa lentos y majestuosos. Profundidad de campo hiper-reducida."
    };
  } else if (agentName.includes('SHOT')) {
    return {
      shots: [
        {
          shot_id: "SHOT_01",
          duration: "5s",
          shot_type: "Extreme Wide Shot",
          camera_sim: {
            lens: "35mm anamorphic",
            movement: "Slow push-in towards the black hole",
            focus: "Deep focus"
          },
          audio_direction: {
            "tempo_bpm": 72,
            "music_intensity": "low",
            "voice_ssml_pause": "500ms"
          },
          video_prompt: "Cinematic, photorealistic, Arri Alexa LF, anamorphic lens flare, a massive black hole warping light with a glowing accretion disk, slow camera zoom, Interstellar style, ultra high definition 8k, Unreal Engine 5 render style --ar 16:9",
          audio_design_note: "Deep, ultra-low frequency sub-bass hum that vibrates the room, followed by a lonely cello note."
        },
        {
          shot_id: "SHOT_02",
          duration: "4s",
          shot_type: "Extreme Close Up",
          camera_sim: {
            lens: "85mm prime",
            movement: "Static closeup",
            focus: "Shallow depth of field"
          },
          emotion_curve: {
            dominant_emotion: "Obsession",
            intensity: 0.8
          },
          continuity: {
            tod: "Interior tenue",
            key_props: ["Casco de astronauta"],
            weather: "Estable"
          },
          audio_direction: {
            "tempo_bpm": 72,
            "music_intensity": "medium",
            "voice_ssml_pause": "300ms"
          },
          video_prompt: "Macro close-up of an astronaut's eye behind a space helmet visor. The visor reflects a golden spinning cosmic vortex. Extreme detail of eyelashes and skin texture, cinematic color grading --ar 16:9",
          audio_design_note: "Heavy breathing sound inside the helmet, radio static crackles."
        }
      ]
    };
  } else if (agentName.includes('EDITOR')) {
    return `### GUÍA DE EDICIÓN & RITMO\n- **Ritmo de Corte:** Lento y deliberado en el primer acto, acelerando de forma sincopada en el segundo acto al compás del latido holográfico.\n- **Transiciones:** Disolvencias suaves y transiciones invisibles por desenfoque de cámara (Rack focus cuts).\n- **Tratamiento de Color:** Tonos azules y negros profundos de fondo con acentos dorados y verde/sagar luminosos para los elementos de esperanza.\n\n### DISEÑO SONORO & SCORE\n- **Score:** Orquesta híbrida mezclando sintetizadores analógicos vintage con una sección de cuerda melancólica.\n- **Foley:** Silencios absolutos en el espacio, seguidos por sonidos mecánicos amortiguados dentro de la nave.`;
  } else if (agentName.includes('CRITIC')) {
    return {
      scores: {
        pixar_score: 97,
        marvel_score: 96,
        story_score: 98,
        visual_score: 97,
        viral_score: 95
      },
      feedback: "La visión está plenamente articulada. El conflicto y la transformación tienen un arco nítido y conmovedor.",
      approved: true
    };
  }
  return {};
}

// Run
runStudioPipeline();
