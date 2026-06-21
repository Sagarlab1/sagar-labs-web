import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

async function runOneShotTest() {
  console.log(`=========================================`);
  console.log(`🎬 RUNNING WAN2.2 ONE-SHOT TEST (STRICT) 🎬`);
  console.log(`=========================================`);

  const repoPath = process.env.WAN_REPO_PATH;
  const modelDir = process.env.WAN_MODEL_DIR;
  const task = process.env.WAN_TASK || 't2v-A14B';
  const size = process.env.WAN_SIZE || '1280*720';
  const sampleSteps = process.env.WAN_SAMPLE_STEPS || '30';
  const guideScale = process.env.WAN_GUIDE_SCALE || '5';
  const offloadModel = process.env.WAN_OFFLOAD_MODEL || 'true';

  if (!repoPath || !fs.existsSync(repoPath)) {
    throw new Error(`STRICT ERROR: WAN_REPO_PATH is not set or does not exist: "${repoPath}"`);
  }

  const clipsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'latest', 'clips');
  fs.mkdirSync(clipsDir, { recursive: true });
  
  const destPath = path.join(clipsDir, 'scene_01.mp4');
  if (fs.existsSync(destPath)) {
    fs.unlinkSync(destPath);
  }

  const prompt = "NOVA, glowing AI entity, awakening in a cosmic digital library, cinematic lighting, slow camera push in";

  console.log(`[Strict Test] Launching Wan2.2...`);
  console.log(`-- Prompt: "${prompt}"`);
  console.log(`-- Output: "${destPath}"`);

  const args = [
    'generate.py',
    '--task', task,
    '--size', size,
    '--ckpt_dir', modelDir || '',
    '--prompt', prompt,
    '--sample_steps', sampleSteps,
    '--guide_scale', guideScale,
    '--offload_model', offloadModel,
    '--output_file', destPath
  ];

  return new Promise<void>((resolve, reject) => {
    const proc = spawn('python3', args, { cwd: repoPath });

    proc.stdout.on('data', (data) => {
      console.log(`[Wan2.2 CLI stdout]: ${data}`);
    });

    proc.stderr.on('data', (data) => {
      console.error(`[Wan2.2 CLI stderr]: ${data}`);
    });

    proc.on('close', (code) => {
      if (code === 0 && fs.existsSync(destPath) && fs.statSync(destPath).size > 0) {
        console.log(`\n✅ Wan2.2 strict generation SUCCEEDED. Saved clip to: ${destPath}`);
        resolve();
      } else {
        reject(new Error(`STRICT ERROR: Wan2.2 process failed with exit code: ${code}. No mock applied.`));
      }
    });

    proc.on('error', (err) => {
      reject(new Error(`STRICT ERROR: Failed to launch Wan2.2 CLI script: ${err.message}`));
    });
  });
}

runOneShotTest().catch((err) => {
  console.error(`\n❌ ONE-SHOT TEST FAILED:`, err.message);
  process.exit(1);
});
