import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import dotenv from 'dotenv';

dotenv.config();

function diagnose() {
  console.log(`=========================================`);
  console.log(`🔍 SAGAR STORY OS - WAN2.2 DIAGNOSTICS 🔍`);
  console.log(`=========================================`);

  const repoPath = process.env.WAN_REPO_PATH || '';
  const modelDir = process.env.WAN_MODEL_DIR || '';

  console.log(`WAN_REPO_PATH:  "${repoPath}" -> ${fs.existsSync(repoPath) ? '✅ Válido' : '❌ Inválido o vacío'}`);
  console.log(`WAN_MODEL_DIR:  "${modelDir}" -> ${fs.existsSync(modelDir) ? '✅ Válido' : '❌ Inválido o vacío'}`);

  const hasGenerate = fs.existsSync(path.join(repoPath, 'generate.py'));
  console.log(`generate.py:     ${hasGenerate ? '✅ Encontrado' : '❌ No encontrado'}`);

  // Query PyTorch & CUDA status using Python
  try {
    const pythonCmd = `python3 -c "
import torch
print('TORCH_VERSION:' + torch.__version__)
print('CUDA_AVAILABLE:' + str(torch.cuda.is_available()))
if torch.cuda.is_available():
    print('GPU_NAME:' + torch.cuda.get_device_name(0))
    print('VRAM:' + str(round(torch.cuda.get_device_properties(0).total_memory / (1024**3), 2)) + ' GB')
else:
    print('GPU_NAME:None')
    print('VRAM:0')
"`;
    const output = execSync(pythonCmd, { encoding: 'utf-8' });
    
    // Parse output lines
    const torchVersion = output.match(/TORCH_VERSION:(.*)/)?.[1] || 'Unknown';
    const cudaAvailable = output.match(/CUDA_AVAILABLE:(.*)/)?.[1] || 'false';
    const gpuName = output.match(/GPU_NAME:(.*)/)?.[1] || 'None';
    const vram = output.match(/VRAM:(.*)/)?.[1] || '0';

    console.log(`Python Version:  ${execSync('python3 --version', { encoding: 'utf-8' }).trim()}`);
    console.log(`Torch Version:   ✅ ${torchVersion}`);
    console.log(`CUDA Available:  ${cudaAvailable === 'True' ? '✅ True' : '❌ False'}`);
    console.log(`GPU Name:        ${gpuName}`);
    console.log(`VRAM:            ${vram}`);
  } catch (err: any) {
    console.log(`Python/Torch:    ❌ Failed to run python verification script. Make sure python3 & torch are installed.`);
    console.error(err.message);
  }
  console.log(`=========================================\n`);
}

diagnose();
