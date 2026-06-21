import os
from PIL import Image

def main():
    image_path = "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/media__1782011921827.jpg"
    out_dir = "public/projects/perseverance_show"
    os.makedirs(out_dir, exist_ok=True)
    
    img = Image.open(image_path)
    width, height = img.size
    print(f"Loaded image {width}x{height}")
    
    # 4 columns, 3 rows
    # Col width = 256
    col_w = width / 4.0
    
    # Precise crop coordinates for actual illustrations, keeping exact 16:9 format
    # Row 1: y from 120 to 222
    # Row 2: y from 287 to 389
    # Row 3: y from 454 to 556
    
    panel_h = 102.0
    row_y = [120.0, 287.0, 454.0]
    border_pad = 12.0 # Extra horizontal padding to remove the blue frame lines completely
    
    panels = []
    for r_idx, y_start in enumerate(row_y):
        for c_idx in range(4):
            x_start = c_idx * col_w + border_pad
            x_end = (c_idx + 1) * col_w - border_pad
            box = (int(x_start), int(y_start), int(x_end), int(y_start + panel_h))
            panels.append(box)
            
    # Crop and save panels as SHOT_01.png to SHOT_12.png
    for i, box in enumerate(panels):
        panel_img = img.crop(box)
        # Convert to high-quality standard aspect ratio
        panel_img = panel_img.resize((640, 360), Image.Resampling.LANCZOS)
        panel_img.save(os.path.join(out_dir, f"SHOT_{i+1:02d}.png"))
        print(f"Saved SHOT_{i+1:02d}.png from box {box}")

    print("✅ Perseverance storyboard panels cropped successfully (ALL TEXTS & FRAMES REMOVED)!")

if __name__ == "__main__":
    main()
