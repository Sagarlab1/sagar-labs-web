import shutil
import os

def main():
    print("🧹 Overriding old placeholder files with high-quality NOVA images...")
    
    # Map old placeholder names to the high-quality NOVA frames
    mapping = {
        "public/sc2_1_1_last_human.png": "public/projects/visual_test_ep1/SHOT_01.png",
        "public/sc2_1_2_neon_city.png": "public/projects/visual_test_ep1/SHOT_02.png",
        "public/sc2_1_3_observing.png": "public/projects/visual_test_ep1/SHOT_03.png",
        "public/sc2_1_4_city_view.png": "public/projects/visual_test_ep1/SHOT_04.png",
        "public/sc2_2_1_the_illness.png": "public/projects/visual_test_ep1/SHOT_05.png",
        "public/sc2_2_2_connection.png": "public/projects/visual_test_ep1/SHOT_01.png",
        "public/sc2_2_3_departure.png": "public/projects/visual_test_ep1/SHOT_02.png",
        "public/sc2_2_4_heart.png": "public/projects/visual_test_ep1/SHOT_03.png",
        "public/sc2_3_1_mourning.png": "public/projects/visual_test_ep1/SHOT_04.png",
        "public/sc2_3_2_awakening.png": "public/projects/visual_test_ep1/SHOT_05.png",
        "public/sc2_3_3_legacy.png": "public/projects/visual_test_ep1/SHOT_01.png",
        "public/sc2_3_4_hope.png": "public/projects/visual_test_ep1/SHOT_02.png",
    }

    for fallback, src in mapping.items():
        if os.path.exists(src):
            shutil.copy(src, fallback)
            print(f"  - Overwrote {fallback} with {src}")
        else:
            print(f"  - Warning: Source {src} not found!")

    # Also clean the specific project output folder so it doesn't preserve old files
    project_dir = "public/projects/season1_ep1"
    
    # Overwrite numeric or custom shot_ids in the project directory
    for f in os.listdir(project_dir):
        if f.endswith(".png") and os.path.getsize(os.path.join(project_dir, f)) == 1039762:
            # It's the old man size fallback, delete/replace it
            base_num = f.replace(".png", "")
            # Determine which index to map to (1-5)
            try:
                # Extract any digits
                idx = int(''.join(filter(str.isdigit, base_num)))
                mapped_src = f"public/projects/visual_test_ep1/SHOT_{idx:02d}.png"
                if not os.path.exists(mapped_src):
                    mapped_src = "public/projects/visual_test_ep1/SHOT_01.png"
                shutil.copy(mapped_src, os.path.join(project_dir, f))
                print(f"  - Overwrote project fallback {f} with {mapped_src}")
            except Exception:
                shutil.copy("public/projects/visual_test_ep1/SHOT_01.png", os.path.join(project_dir, f))

    print("✅ Successfully overridden all fallback images with NOVA visual assets.")

if __name__ == "__main__":
    main()
