import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

async function testRemoteWan() {
  console.log(`=========================================`);
  console.log(`📡 RUNNING REMOTE WAN2.2 GPU STRICT TEST 📡`);
  console.log(`=========================================`);

  const remoteUrl = process.env.REMOTE_WAN_URL;
  const apiKey = process.env.REMOTE_WAN_API_KEY || '';

  if (!remoteUrl) {
    throw new Error('STRICT ERROR: REMOTE_WAN_URL environment variable is not defined.');
  }

  const destPath = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'latest', 'clips', 'scene_01.mp4');
  if (fs.existsSync(destPath)) {
    fs.unlinkSync(destPath);
  }

  console.log(`[Strict Remote Test] Dispatching prompt render...`);
  
  const response = await fetch(`${remoteUrl}/generate-video`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      scene_id: 'SHOT_01',
      prompt: "NOVA, glowing AI entity, awakening in a cosmic digital library, cinematic lighting, slow camera push in",
      duration: 5,
      aspect_ratio: '16:9',
      seed: 12345,
      quality: 'standard'
    })
  });

  if (!response.ok) {
    throw new Error(`STRICT ERROR: Remote server failed with status code ${response.status}`);
  }

  const data: any = await response.json();
  if (data.status === 'completed' && data.video_url) {
    console.log(`[Strict Remote Test] Server succeeded. Downloading from ${data.video_url}...`);
    
    const fileRes = await fetch(data.video_url);
    if (!fileRes.ok) {
      throw new Error(`STRICT ERROR: Failed to download compiled video file from url: ${data.video_url}`);
    }

    const arrayBuffer = await fileRes.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.writeFileSync(destPath, buffer);
    
    console.log(`\n✅ Remote GPU strict test SUCCEEDED. Saved clip to: ${destPath}`);
  } else {
    throw new Error(`STRICT ERROR: Unexpected response payload: ${JSON.stringify(data)}`);
  }
}

testRemoteWan().catch((err) => {
  console.error(`\n❌ REMOTE TEST FAILED:`, err.message);
  process.exit(1);
});
