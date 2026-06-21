import os
import sys
from PIL import Image

def crop_storyboard(image_path, num_rows=3, num_cols=4, out_dir="public/projects/temp_show", header_pct=0.19, footer_pct=0.10):
    """
    Crops any storyboard sheet into individual sequential shot files.
    - image_path: path to the storyboard JPG/PNG sheet.
    - num_rows: number of rows of story panels (default: 3).
    - num_cols: number of columns of story panels (default: 4).
    - out_dir: target directory to save SHOT_01.png, SHOT_02.png...
    - header_pct: percentage of height at the top to skip (header title/sinopsis).
    - footer_pct: percentage of height at the bottom to skip (directors notes/color palette).
    """
    if not os.path.exists(image_path):
        print(f"❌ Image not found at: {image_path}")
        return False
        
    os.makedirs(out_dir, exist_ok=True)
    
    img = Image.open(image_path)
    width, height = img.size
    print(f"[SANC Cropper] Processing {width}x{height} storyboard...")
    
    # Calculate crop area
    y_start = height * header_pct
    y_end = height * (1.0 - footer_pct)
    grid_h = y_end - y_start
    
    col_w = width / num_cols
    row_h = grid_h / num_rows
    
    panel_index = 1
    for r in range(num_rows):
        r_y = y_start + (r * row_h)
        for c in range(num_cols):
            box = (
                int(c * col_w),
                int(r_y),
                int((c + 1) * col_w),
                int(r_y + row_h * 0.96) # Crop slightly above to avoid capturing bottom borders/dialogues in image
            )
            panel_img = img.crop(box)
            out_path = os.path.join(out_dir, f"SHOT_{panel_index:02d}.png")
            panel_img.save(out_path)
            print(f"  - Cropped panel {panel_index} to: {out_path} (box: {box})")
            panel_index += 1
            
    return True

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 storyboard_cropper.py <image_path> [rows] [cols] [out_dir]")
        sys.exit(1)
        
    path = sys.argv[1]
    rows = int(sys.argv[2]) if len(sys.argv) > 2 else 3
    cols = int(sys.argv[3]) if len(sys.argv) > 3 else 4
    output = sys.argv[4] if len(sys.argv) > 4 else "public/projects/temp_show"
    
    crop_storyboard(path, rows, cols, output)
