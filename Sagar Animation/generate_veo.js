import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

// Initialize environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('\x1b[35m%s\x1b[0m', '================================================================');
console.log('\x1b[36m%s\x1b[0m', '          🎬  GOOGLE VEO - CINEMATIC GENERATION  🎬           ');
console.log('\x1b[35m%s\x1b[0m', '================================================================\n');

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.log('\x1b[31m%s\x1b[0m', '⚠️  Error: GEMINI_API_KEY no encontrada en el archivo .env');
  console.log('Por favor, añade tu API key para poder hacer peticiones a Google Veo.\n');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

// Veo Model ID in the Google Gen AI SDK
const VEO_MODEL = 'veo-2.0-generateVideo-001';

async function generateVeoVideo() {
  const prompt = 'An astronaut floating in an infinite ocean of golden code, looking at a towering portal of white light, cosmic, mystical, IMAX format, Dune and Interstellar aesthetic, 8k resolution, photorealistic, cinematic movement';
  
  console.log('\x1b[34m%s\x1b[0m', `🚀 Enviando solicitud a Google Veo (${VEO_MODEL})...`);
  console.log(`Prompt: "${prompt}"\n`);
  console.log('Nota: La generación de video con Veo suele tardar entre 2 y 5 minutos. Esperando respuesta...');

  try {
    // Calling the video generation API
    // The SDK supports video generation under the models namespace
    const response = await ai.models.generateVideos({
      model: VEO_MODEL,
      prompt: prompt,
      config: {
        aspectRatio: '16:9',
        durationSeconds: 5,
        fps: 24,
        outputMimeType: 'video/mp4',
      }
    });

    if (response.generatedVideos && response.generatedVideos.length > 0) {
      const videoData = response.generatedVideos[0].video.imageBytes;
      const buffer = Buffer.from(videoData, 'base64');
      
      const outputDir = path.join(__dirname, 'outputs');
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      const outputPath = path.join(outputDir, 'veo_scene.mp4');
      fs.writeFileSync(outputPath, buffer);
      
      console.log('\x1b[32m%s\x1b[0m', `\n🎉 ¡Video de Google Veo generado con éxito!`);
      console.log(`📁 Guardado en: ${outputPath}`);
    } else {
      console.log('\x1b[31m%s\x1b[0m', 'No se recibieron videos en la respuesta de Veo.');
    }

  } catch (error) {
    console.error('\x1b[31m%s\x1b[0m', '\n❌ Error al llamar a la API de Google Veo:');
    console.error(error.message);
    console.log('\n💡 Tip: Asegúrate de que tu clave de API de Google AI Studio tenga acceso al modelo Veo.');
    console.log('El acceso a Veo a veces requiere estar en la lista de espera o tener habilitado el plan de pago en Google AI Studio.');
  }
}

generateVeoVideo();
