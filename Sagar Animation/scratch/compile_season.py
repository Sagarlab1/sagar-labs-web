import subprocess
import os
import sys
import time

def main():
    t_start = time.time()
    episodes = [f"season1_ep{i}" for i in range(1, 11)]
    
    print("========================================================================")
    
    for ep in episodes:
        print(f"\n🎬 Starting compilation for: {ep}...")
        t_ep = time.time()
        
        # Run compile script
        cmd = [
            "python3",
            "Sagar Animation/generate_multi_format_fast.py",
            ep,
            "--fast"
        ]
        
        proc = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        if proc.returncode != 0:
            print(f"❌ Error compiling {ep}:")
            print(proc.stderr)
            continue
            
        print(f"✅ Finished compilation for {ep} in {time.time() - t_ep:.2f} seconds!")
        
        # Copy to project folders as v10 cache-busters
        yt_src = f"public/youtube/{ep}.mp4"
        tk_src = f"public/tiktok/{ep}.mp4"
        
        yt_dest = f"public/projects/{ep}/final_youtube_real_v10.mp4"
        tk_dest = f"public/projects/{ep}/final_tiktok_real_v10.mp4"
        
        if os.path.exists(yt_src):
            subprocess.run(["cp", yt_src, yt_dest])
            print(f"   - Copied YouTube to {yt_dest}")
        if os.path.exists(tk_src):
            subprocess.run(["cp", tk_src, tk_dest])
            print(f"   - Copied TikTok to {tk_dest}")
            
    print("\n========================================================================")
    print(f"🎉 BATCH COMPILATION COMPLETE in {time.time() - t_start:.2f} seconds!")

if __name__ == "__main__":
    main()
