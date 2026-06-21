import os
import sys
import subprocess
import json
import time

def get_video_duration(ffmpeg_path, video_path):
    cmd = [ffmpeg_path, '-i', video_path]
    result = subprocess.run(cmd, stderr=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
    import re
    match = re.search(r'Duration:\s*(\d+):(\d+):([\d.]+)', result.stderr)
    if match:
        hours = int(match.group(1))
        minutes = int(match.group(2))
        seconds = float(match.group(3))
        return hours * 3600 + minutes * 60 + seconds
    return 0.0

def main():
    t_start = time.time()
    ffmpeg_path = "/Users/rubensagar/Library/Python/3.9/lib/python/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-x86_64-v7.1"
    if not os.path.exists(ffmpeg_path):
        ffmpeg_path = "ffmpeg"
        
    print("========================================================================")
    print("🚀 STARTING COMPILATION & VALIDATION FOR SEASON 1 (ALL EPISODES)")
    print("========================================================================\n")
    
    import concurrent.futures

    def compile_episode(i):
        ep_name = f"season1_ep{i}"
        dest_name = f"S01E{i:02d}"
        dest_dir = f"public/projects/broom_season1/{dest_name}"
        os.makedirs(dest_dir, exist_ok=True)
        
        print(f"\n🎬 Compiling {ep_name} -> {dest_name}...")
        t_ep = time.time()
        
        cmd = [
            "python3",
            "Sagar Animation/generate_multi_format_fast.py",
            ep_name,
            "--fast"
        ]
        proc = subprocess.run(cmd, text=True)
        if proc.returncode != 0:
            print(f"❌ Error compiling {ep_name}.")
            return False
        
        print(f"✅ Finished compilation for {ep_name} in {time.time() - t_ep:.2f} seconds.")
            
        # Copy videos to final destination
        yt_src = f"public/youtube/{ep_name}.mp4"
        tk_src = f"public/tiktok/{ep_name}.mp4"
        yt_dest = f"{dest_dir}/final_youtube_16x9.mp4"
        tk_dest = f"{dest_dir}/final_tiktok_9x16.mp4"
        
        if os.path.exists(yt_src):
            subprocess.run(["cp", yt_src, yt_dest])
        if os.path.exists(tk_src):
            subprocess.run(["cp", tk_src, tk_dest])
            
        # Copy shot images & production_master
        src_proj_dir = f"public/projects/{ep_name}"
        if os.path.exists(src_proj_dir):
            for filename in os.listdir(src_proj_dir):
                if filename.endswith(".png") or filename == "production_master.json":
                    subprocess.run(["cp", f"{src_proj_dir}/{filename}", f"{dest_dir}/{filename}"])
        return True

    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as executor:
        futures = {executor.submit(compile_episode, i): i for i in range(0, 11)}
        for future in concurrent.futures.as_completed(futures):
            ep_idx = futures[future]
            try:
                future.result()
            except Exception as e:
                print(f"❌ Exception compiling episode {ep_idx}: {e}")
                
    # 2. Build full validation report for all 10 episodes
    validation_report = []
    for i in range(1, 11):
        dest_name = f"S01E{i:02d}"
        dest_dir = f"public/projects/broom_season1/{dest_name}"
        yt_dest = f"{dest_dir}/final_youtube_16x9.mp4"
        tk_dest = f"{dest_dir}/final_tiktok_9x16.mp4"
        
        yt_exists = os.path.exists(yt_dest)
        tk_exists = os.path.exists(tk_dest)
        
        yt_size = os.path.getsize(yt_dest) if yt_exists else 0
        tk_size = os.path.getsize(tk_dest) if tk_exists else 0
        
        yt_dur = get_video_duration(ffmpeg_path, yt_dest) if yt_exists else 0.0
        tk_dur = get_video_duration(ffmpeg_path, tk_dest) if tk_exists else 0.0
        
        # Validate metadata & rules
        master_path = f"{dest_dir}/production_master.json"
        has_invalid_human = False
        
        if os.path.exists(master_path):
            try:
                with open(master_path, "r") as f:
                    master_data = json.load(f)
                for shot in master_data.get("shot_list", []):
                    video_prompt = shot.get("video_prompt", "").lower()
                    prohibited_names = [
                        "sc2_1_1_last_human.png", "sc2_1_2_neon_city.png", "sc2_1_3_observing.png", 
                        "sc2_1_4_city_view.png", "sc2_2_1_the_illness.png", "sc2_2_2_connection.png", 
                        "sc2_2_3_departure.png", "sc2_2_4_heart.png", "sc2_3_1_mourning.png", 
                        "sc2_3_2_awakening.png", "sc2_3_3_legacy.png", "sc2_3_4_hope.png"
                    ]
                    if any(p in video_prompt for p in prohibited_names):
                        has_invalid_human = True
            except Exception as e:
                print(f"⚠️ Error parsing master for validation of {dest_name}: {e}")
                
        status = "PASSED"
        if not yt_exists or not tk_exists:
            status = "FAILED (Missing videos)"
        elif yt_size < 1000000 or tk_size < 1000000:
            status = "FAILED (File size too small)"
        elif has_invalid_human:
            status = "FAILED (Prohibited human assets detected)"
            
        print(f"📊 Verification {dest_name}: Status={status}, YT_Size={yt_size/1024/1024:.2f}MB, YT_Dur={yt_dur:.1f}s, TK_Size={tk_size/1024/1024:.2f}MB, TK_Dur={tk_dur:.1f}s")
        
        validation_report.append({
            "episode": dest_name,
            "status": status,
            "yt_size_mb": round(yt_size/1024/1024, 2),
            "tk_size_mb": round(tk_size/1024/1024, 2),
            "yt_duration": round(yt_dur, 1),
            "tk_duration": round(tk_dur, 1)
        })
        
    with open("public/projects/broom_season1/validation_report.json", "w") as f:
        json.dump(validation_report, f, indent=2)
        
    print("\n========================================================================")
    print(f"🎉 BATCH COMPILATION & VERIFICATION COMPLETE in {time.time() - t_start:.2f} seconds!")
    print("========================================================================")

if __name__ == "__main__":
    main()
