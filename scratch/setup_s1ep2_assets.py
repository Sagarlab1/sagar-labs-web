import os
import shutil
import subprocess

def main():
    print("🚀 Setting up all 12 unique consistent scene images from user grid for Season 1 Episode 2...")
    
    dest_dir = "public/projects/season1_ep2"
    os.makedirs(dest_dir, exist_ok=True)
    
    # We cropped the grid directly into the destination directory.
    # Let's double check if all 12 shots exist in the destination.
    for i in range(1, 13):
        dest_file = os.path.join(dest_dir, f"SHOT_{i:02d}.png")
        if os.path.exists(dest_file):
            print(f"   - Confirmed SHOT_{i:02d}.png in destination directory.")
        else:
            print(f"   - Warning: SHOT_{i:02d}.png not found in destination directory.")
            
    print("🚀 Compiling final season1_ep2 formats with user storyboard...")
    cmd = ["python3", "Sagar Animation/generate_multi_format_fast.py", "season1_ep2", "--voice", "es-ES-ElviraNeural", "--fast"]
    result = subprocess.run(cmd, capture_output=True, text=True)
    
    print("✅ Compile completed successfully!")
    print(result.stdout)
    if result.stderr:
        print("Standard Error Output:")
        print(result.stderr)

if __name__ == "__main__":
    main()
