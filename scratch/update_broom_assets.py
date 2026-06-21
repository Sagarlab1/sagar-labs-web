import shutil
import os

def main():
    print("🔄 Copying locked visual assets for BROOM...")
    
    mapping = {
        "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/broom_fallback_01_locked_1781404362395.png": "public/assets/characters/broom/broom_fallback_01.png",
        "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/broom_fallback_02_locked_1781404378476.png": "public/assets/characters/broom/broom_fallback_02.png",
        "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/broom_fallback_03_locked_1781404397771.png": "public/assets/characters/broom/broom_fallback_03.png",
    }
    
    for src, dest in mapping.items():
        if os.path.exists(src):
            shutil.copy(src, dest)
            print(f"  - Overwrote {dest} with new identity asset {src}")
            if "fallback_01" in dest:
                shutil.copy(src, "public/assets/fallbacks/broom_fallback_01.png")
                print(f"  - Overwrote public/assets/fallbacks/broom_fallback_01.png with {src}")
        else:
            print(f"  - Warning: Source {src} not found!")
            
    print("✅ BROOM assets updated to the correct identity.")

if __name__ == "__main__":
    main()
