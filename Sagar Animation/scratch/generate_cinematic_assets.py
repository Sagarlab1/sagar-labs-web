import os
import sys
from PIL import Image, ImageEnhance, ImageOps, ImageDraw

def apply_color_grade(img, ep_idx, shot_idx):
    # Create copy to avoid modifying original
    im = img.copy()
    
    # 1. Flip horizontally on odd episodes to vary composition
    if ep_idx % 2 == 1:
        im = ImageOps.mirror(im)
        
    # 2. Crop/Zoom variation
    w, h = im.size
    crop_factor = 0.90 + (shot_idx * 0.02) # zoom range 90% to 98%
    new_w = int(w * crop_factor)
    new_h = int(h * crop_factor)
    left = (w - new_w) // 2
    top = (h - new_h) // 2
    im = im.crop((left, top, left + new_w, top + new_h)).resize((w, h), Image.Resampling.LANCZOS)
    
    # 3. Apply color tinting based on episode to differentiate environments
    r, g, b = im.split()
    
    # Define distinct color profiles
    if ep_idx in [1, 5, 9]:
        # Cybernetic blue/cyan boost
        r = r.point(lambda i: i * 0.8)
        g = g.point(lambda i: min(255, int(i * 1.15)))
        b = b.point(lambda i: min(255, int(i * 1.3)))
    elif ep_idx in [2, 6, 10]:
        # Amber/warm sunrise boost
        r = r.point(lambda i: min(255, int(i * 1.25)))
        g = g.point(lambda i: min(255, int(i * 1.1)))
        b = b.point(lambda i: i * 0.7)
    elif ep_idx in [3, 7]:
        # Magenta/cosmic nebula tint
        r = r.point(lambda i: min(255, int(i * 1.2)))
        g = g.point(lambda i: i * 0.8)
        b = b.point(lambda i: min(255, int(i * 1.25)))
    else:
        # High contrast cinematic
        enhancer = ImageEnhance.Contrast(im)
        im = enhancer.enhance(1.2)
        r, g, b = im.split()
        
    im = Image.merge("RGB", (r, g, b))
    
    # 4. Draw a tech border and title overlay
    draw = ImageDraw.Draw(im)
    draw.rectangle([15, 15, w-15, h-15], outline=(255, 255, 255, 40), width=1)
    
    # Text info
    draw.text((35, 35), "SAGAR ANIMATION STUDIO", fill=(255, 255, 255, 120))
    draw.text((35, 55), f"S01E{ep_idx:02d} | SHOT 0{shot_idx}", fill=(255, 255, 255, 180))
    
    return im

def main():
    print("🎨 Processing cinematic master images into 50 unique diverse shot assets...")
    
    # Master image paths
    broom_master_path = "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/broom_playful_1781457586845.png"
    nova_master_path = "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/nova_normal_1781457603074.png"
    flor_master_path = "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/flor_blooming_1781457620831.png"
    
    if not os.path.exists(broom_master_path) or not os.path.exists(nova_master_path) or not os.path.exists(flor_master_path):
        print("❌ Error: Cinematic master images not found.")
        sys.exit(1)
        
    broom_master = Image.open(broom_master_path)
    nova_master = Image.open(nova_master_path)
    flor_master = Image.open(flor_master_path)
    
    for ep in range(1, 11):
        ep_name = f"season1_ep" + str(ep)
        proj_dir = f"public/projects/{ep_name}"
        dest_dir = f"public/projects/broom_season1/S01E{ep:02d}"
        
        os.makedirs(proj_dir, exist_ok=True)
        os.makedirs(dest_dir, exist_ok=True)
        
        for shot_idx in range(1, 6):
            shot_id = f"SHOT_0{shot_idx}"
            
            # Select master template
            if shot_idx == 1:
                # NOVA
                graded = apply_color_grade(nova_master, ep, shot_idx)
            elif shot_idx in [2, 4]:
                # BROOM
                graded = apply_color_grade(broom_master, ep, shot_idx)
            else:
                # LA FLOR
                graded = apply_color_grade(flor_master, ep, shot_idx)
                
            # Save to both project inputs and final outputs
            graded.save(f"{proj_dir}/{shot_id}.png", "PNG")
            graded.save(f"{dest_dir}/{shot_id}.png", "PNG")
            
            # Set thumbnail for episode
            if shot_idx == 1:
                graded.save(f"{proj_dir}/thumbnail.png", "PNG")
                graded.save(f"{dest_dir}/thumbnail.png", "PNG")
                
        print(f"✅ Generated 5 unique cinematic shots for S01E{ep:02d}.")
        
    print("🎉 All 50 cinematic shot files successfully generated and copied!")

if __name__ == "__main__":
    main()
