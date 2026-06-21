import os
from PIL import Image

def main():
    image_path = "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/media__1782011064729.jpg"
    out_dir = "public/projects/stars_show"
    os.makedirs(out_dir, exist_ok=True)
    
    img = Image.open(image_path)
    width, height = img.size
    print(f"Loaded image {width}x{height}")
    
    # 3 rows, 4 columns:
    # Top header takes about 130px.
    # Bottom notes/metadata takes about 70px.
    # Available height for grid is ~480px.
    # Height of each panel: 160px.
    # Row Y coordinates:
    # Row 1: ~130 to ~290
    # Row 2: ~300 to ~460
    # Row 3: ~470 to ~630
    
    col_w = width / 4.0
    panel_h = 160.0
    
    row_y = [130.0, 297.0, 464.0]
    
    # Crop 12 panels:
    panels = []
    for r_idx, y_start in enumerate(row_y):
        for c_idx in range(4):
            box = (int(c_idx * col_w), int(y_start), int((c_idx + 1) * col_w), int(y_start + panel_h))
            panels.append(box)
            
    # Crop and save panels as SHOT_01.png to SHOT_12.png
    for i, box in enumerate(panels):
        panel_img = img.crop(box)
        panel_img.save(os.path.join(out_dir, f"SHOT_{i+1:02d}.png"))
        print(f"Saved SHOT_{i+1:02d}.png from box {box}")

    print("✅ Storyboard panels cropped successfully!")

if __name__ == "__main__":
    main()
