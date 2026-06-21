import dotenv from 'dotenv';

dotenv.config();

async function diagnoseRemote() {
  console.log(`=========================================`);
  console.log(`📡 SAGAR STORY OS - REMOTE GPU DIAGNOSE 📡`);
  console.log(`=========================================`);

  const remoteUrl = process.env.REMOTE_WAN_URL;
  const apiKey = process.env.REMOTE_WAN_API_KEY || '';

  if (!remoteUrl) {
    throw new Error('STRICT ERROR: REMOTE_WAN_URL environment variable is not defined.');
  }

  console.log(`Pinging remote GPU server at: ${remoteUrl}/diagnose`);
  
  try {
    const response = await fetch(`${remoteUrl}/diagnose`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });

    if (!response.ok) {
      throw new Error(`Server returned status: ${response.status}`);
    }

    const data: any = await response.json();
    console.log(`CUDA Available:     ${data.cuda_available ? '✅ True' : '❌ False'}`);
    console.log(`GPU Name:           ${data.gpu_name}`);
    console.log(`VRAM:               ${data.vram}`);
    console.log(`Wan Repo Valid:     ${data.wan_repo_valid ? '✅ Yes' : '❌ No'}`);
    console.log(`Wan Model Valid:    ${data.wan_model_valid ? '✅ Yes' : '❌ No'}`);
    console.log(`generate.py Found:  ${data.generate_py_found ? '✅ Yes' : '❌ No'}`);
  } catch (err: any) {
    console.error(`❌ Diagnostics failed:`, err.message);
    process.exit(1);
  }
  console.log(`=========================================\n`);
}

diagnoseRemote().catch(console.error);
