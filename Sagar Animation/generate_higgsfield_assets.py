#!/usr/bin/env python3
import os
import sys
import json
import subprocess
import urllib.request

print("========================================================================")
print("     🎨  HIGGSFIELD AI - SCENE GENERATION PIPELINE 🎨 ")
print("========================================================================\n")

HF_PATH = "/Users/rubensagar/Documents/Antigravity1/bin/hf"
OUTPUT_DIR = "/Users/rubensagar/Documents/Antigravity1/public/projects/latest"
os.makedirs(OUTPUT_DIR, exist_ok=True)

SHOTS_FILE = "/Users/rubensagar/Documents/Antigravity1/Sagar Animation/outputs/shot_list.json"

if not os.path.exists(SHOTS_FILE):
    print(f"❌ Shot list not found at {SHOTS_FILE}")
    sys.exit(1)

with open(SHOTS_FILE, "r") as f:
    data = json.load(f)
    shots = data.get("shots", [])

def run_higgsfield_command(model, prompt, is_video=False):
    env = os.environ.copy()
    env["PATH"] = f"/Users/rubensagar/Documents/Antigravity1/bin:{env.get('PATH', '')}"
    
    cmd = [
        HF_PATH, "generate", "create", model,
        "--prompt", prompt,
        "--wait", "--json"
    ]
    
    if is_video:
        cmd.extend(["--aspect_ratio", "16:9", "--duration", "4", "--resolution", "720p"])
    else:
        cmd.extend(["--aspect_ratio", "16:9"])
        
    print(f"🚀 Running: {' '.join(cmd)}")
    
    result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, env=env)
    
    if result.returncode != 0:
        print(f"❌ Command failed! Error: {result.stderr}")
        return None
        
    try:
        # The output might contain some status logs before the JSON array/object
        # Let's extract the JSON block
        output = result.stdout.strip()
        json_start = output.find("[")
        if json_start == -1:
            json_start = output.find("{")
        if json_start == -1:
            print(f"❌ Could not find JSON in output: {output}")
            return None
            
        json_data = json.loads(output[json_start:])
        if isinstance(json_data, list) and len(json_data) > 0:
            return json_data[0]
        return json_data
    except Exception as e:
        print(f"❌ Failed to parse JSON response: {e}. Output was: {result.stdout}")
        return None

# We will generate SHOT_02 via Seedance 1.5, and SHOT_03 to SHOT_09 via Z Image
for shot in shots:
    shot_id = shot["shot_id"]
    prompt = shot["video_prompt"]
    
    # Clean up prompt slightly if it is too long for CLI or contains complex characters
    prompt_clean = prompt.split(".")[0] + ". " + (prompt.split(".")[1] if len(prompt.split(".")) > 1 else "")
    prompt_clean = prompt_clean.replace('"', '\\"').strip()
    
    if shot_id == "SHOT_01":
        print("⏭️ SHOT_01 is already being generated in the background, skipping submission.")
        continue
        
    elif shot_id == "SHOT_02":
        dest_file = os.path.join(OUTPUT_DIR, f"{shot_id}.mp4")
        if os.path.exists(dest_file):
            print(f"✅ {shot_id}.mp4 already exists. Skipping.")
            continue
            
        print(f"\n🎬 Generating Video for {shot_id} (Seedance 1.5)...")
        job = run_higgsfield_command("seedance1_5", prompt_clean, is_video=True)
        if job and job.get("result_url"):
            url = job["result_url"]
            print(f"📥 Downloading video from {url}...")
            urllib.request.urlretrieve(url, dest_file)
            print(f"💾 Saved to {dest_file}")
        else:
            print(f"⚠️ Failed to generate video for {shot_id}")
            
    else:
        dest_file = os.path.join(OUTPUT_DIR, f"{shot_id}.png")
        if os.path.exists(dest_file):
            print(f"✅ {shot_id}.png already exists. Skipping.")
            continue
            
        print(f"\n🎨 Generating Image for {shot_id} (Z Image)...")
        job = run_higgsfield_command("z_image", prompt_clean, is_video=False)
        if job and job.get("result_url"):
            url = job["result_url"]
            print(f"📥 Downloading image from {url}...")
            urllib.request.urlretrieve(url, dest_file)
            print(f"💾 Saved to {dest_file}")
        else:
            print(f"⚠️ Failed to generate image for {shot_id}")

print("\n✨ Done submitting and downloading Higgsfield assets! ✨")
