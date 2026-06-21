import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import axios from 'axios';

// Initialize environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('\x1b[35m%s\x1b[0m', '================================================================');
console.log('\x1b[36m%s\x1b[0m', '          🎬  HIGGSFIELD AI - ACTION GENERATION  🎬           ');
console.log('\x1b[35m%s\x1b[0m', '================================================================\n');

const apiKey = process.env.HIGGSFIELD_API_KEY;
if (!apiKey) {
  console.log('\x1b[33m%s\x1b[0m', '⚠️  Nota: HIGGSFIELD_API_KEY no encontrada en el archivo .env');
  console.log('El script se ejecutará en modo DEMOSTRACIÓN de API.\n');
}

// Higgsfield API configuration (Standard developer endpoints)
const HIGGSFIELD_API_URL = 'https://api.higgsfield.ai/v1/video/generate';

async function generateHiggsfieldVideo() {
  const prompt = 'An astronaut inside a temple of golden equations looking up in awe, cinematic dynamic action, volumetric lighting, Disney Pixar animation style, 4k';
  
  console.log('\x1b[34m%s\x1b[0m', `🚀 Preparando solicitud para Higgsfield...`);
  console.log(`Prompt: "${prompt}"`);

  if (!apiKey) {
    console.log('\n\x1b[33m[MODO DEMOSTRACIÓN]\x1b[0m Simulación de envío a Higgsfield:');
    console.log(`POST -> ${HIGGSFIELD_API_URL}`);
    console.log('Headers: { Authorization: "Bearer [HIDDEN]" }');
    console.log('Payload:', JSON.stringify({
      prompt: prompt,
      negative_prompt: 'blurry, low quality, slow motion',
      motion_strength: 0.85,
      camera_movement: 'zoom_in_pan_up',
      aspect_ratio: '16:9',
      duration: 5
    }, null, 2));
    
    console.log('\n🤖 Higgsfield devolverá una tarea en cola (Task ID: hg-task-88371)...');
    console.log('🔄 Estado: En cola -> Procesando -> Listo.');
    console.log('🔗 Link final simulado: https://storage.higgsfield.ai/outputs/hg-task-88371.mp4');
    return;
  }

  try {
    // Real API Call if the user adds their Key
    const response = await axios.post(
      HIGGSFIELD_API_URL,
      {
        prompt: prompt,
        motion_strength: 0.85,
        camera_movement: 'zoom_in_pan_up',
        aspect_ratio: '16:9',
        duration: 5
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const taskId = response.data.task_id;
    console.log(`\n✅ Tarea creada con éxito en Higgsfield. Task ID: ${taskId}`);
    console.log('🔄 Esperando a que el servidor de renderizado de Higgsfield complete el video...');

    // Simple Polling loop
    let status = 'processing';
    let videoUrl = '';
    
    while (status === 'processing' || status === 'queued') {
      await new Promise(resolve => setTimeout(resolve, 5000));
      const pollResponse = await axios.get(`https://api.higgsfield.ai/v1/video/tasks/${taskId}`, {
        headers: { 'Authorization': `Bearer ${apiKey}` }
      });
      
      status = pollResponse.data.status;
      console.log(`   Estado actual: ${status.toUpperCase()}...`);
      
      if (status === 'completed') {
        videoUrl = pollResponse.data.video_url;
      }
    }

    if (videoUrl) {
      console.log('\x1b[32m%s\x1b[0m', `\n🎉 ¡Video generado por Higgsfield con éxito!`);
      console.log(`🔗 Enlace de descarga: ${videoUrl}`);
    }

  } catch (error) {
    console.error('\x1b[31m%s\x1b[0m', '\n❌ Error al conectar con la API de Higgsfield:');
    console.error(error.response ? error.response.data : error.message);
  }
}

generateHiggsfieldVideo();
