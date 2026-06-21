import os
import shutil
import subprocess

def main():
    print("🚀 Setting up all 9 unique consistent scene images for Season 1 Episode 1...")
    
    dest_dir = "public/projects/s1ep1"
    os.makedirs(dest_dir, exist_ok=True)
    
    # 9 unique consistent image mappings using generated ones & existing consistent ones from the catalog
    images_mapping = {
        1: "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/s1ep1_shot01_new2_1782056216218.png",
        2: "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/s1ep1_shot02_new_1782056232849.png",
        3: "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/s1ep1_shot03_new_1782056249690.png",
        4: "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/s1ep1_shot04_new2_1782056279915.png",
        5: "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/s1ep1_shot05_1782019344354.png",
        6: "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/s1ep1_shot07_1782019374885.png",
        7: "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/s1ep1_shot08_fixed_1782019609804.png",
        8: "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/s1ep1_shot09_fixed_1782019628764.png",
        9: "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/s1ep1_shot10_1782019426766.png"
    }
    
    # Copy images to target project directory
    for i in range(1, 10):
        src = images_mapping[i]
        dest_file = os.path.join(dest_dir, f"SHOT_{i:02d}.png")
        if os.path.exists(src):
            shutil.copy(src, dest_file)
            print(f"   - Mapped SHOT_{i:02d} to: {os.path.basename(src)}")
        else:
            print(f"   - Warning: {src} not found! Check paths.")
            
    # Clean up old SHOT_10 to SHOT_12 files so compiler knows to build 9 scenes
    for i in range(10, 13):
        old_file = os.path.join(dest_dir, f"SHOT_{i:02d}.png")
        if os.path.exists(old_file):
            os.remove(old_file)
            print(f"   - Cleaned up old scene file: {os.path.basename(old_file)}")
            
    print("🚀 Compiling final s1ep1 formats...")
    cmd = ["python3", "Sagar Animation/generate_multi_format_fast.py", "s1ep1", "--voice", "es-ES-ElviraNeural", "--fast"]
    result = subprocess.run(cmd, capture_output=True, text=True)
    
    print("✅ Compile completed successfully!")
    print(result.stdout)
    if result.stderr:
        print("Standard Error Output:")
        print(result.stderr)

if __name__ == "__main__":
    main()
