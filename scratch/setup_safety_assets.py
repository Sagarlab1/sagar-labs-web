import os
import shutil

def main():
    print("📁 Setting up official fallback directories...")
    dirs = [
        "public/assets/characters/nova",
        "public/assets/characters/broom",
        "public/assets/fallbacks"
    ]
    for d in dirs:
        os.makedirs(d, exist_ok=True)
        print(f"  - Created/Verified directory: {d}")

    # Map the generated images to their official destinations
    # Note: Using absolute paths of the artifacts saved by the generate_image tool
    mapping = {
        "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/nova_fallback_01_1781403881895.png": "public/assets/characters/nova/nova_fallback_01.png",
        "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/nova_fallback_02_1781403899009.png": "public/assets/characters/nova/nova_fallback_02.png",
        "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/nova_fallback_03_1781403913622.png": "public/assets/characters/nova/nova_fallback_03.png",
        "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/broom_fallback_01_1781403926999.png": "public/assets/characters/broom/broom_fallback_01.png",
        "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/broom_fallback_02_1781403941205.png": "public/assets/characters/broom/broom_fallback_02.png",
        "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/broom_fallback_03_1781403958792.png": "public/assets/characters/broom/broom_fallback_03.png",
    }

    for src, dest in mapping.items():
        if os.path.exists(src):
            shutil.copy(src, dest)
            print(f"  - Copied {src} to {dest}")
            # Also copy Nova/Broom fallback 01 to assets/fallbacks/
            if "fallback_01" in dest:
                filename = os.path.basename(dest)
                shutil.copy(src, os.path.join("public/assets/fallbacks", filename))
                print(f"  - Copied {src} to public/assets/fallbacks/{filename}")
        else:
            print(f"  - Error: Source {src} not found! Check path.")

    print("✅ Fallback assets established.")

if __name__ == "__main__":
    main()
