import os
from PIL import Image

def main():
    image_path = "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/media__1781932437521.jpg"
    out_dir = "public/projects/story_show"
    os.makedirs(out_dir, exist_ok=True)
    
    img = Image.open(image_path)
    width, height = img.size
    print(f"Loaded image {width}x{height}")
    
    # Coordinates of the "Historia Continua" grid:
    # It has 3 rows of story panels starting below the second title.
    # Total rows: 
    # Row 1 (Expressions): Y from ~10 to ~135
    # Row 2 (Actions): Y from ~145 to ~270
    # Row 3 (Story Part 1 - Panels 1-6): Y from ~280 to ~405. X has 6 columns.
    # Row 4 (Story Part 2 - Panels 7-12): Y from ~405 to ~530. X has 6 columns.
    # Row 5 (Story Part 3 - Panels 13-16): Y from ~530 to ~655. X has 4 columns (out of 6 space).
    
    col_w = width / 6.0
    row_h = 122.0
    
    # We will extract 16 panels:
    panels = []
    
    # Row 3 (Panels 1 to 6)
    y_start_r3 = 276.0
    for col in range(6):
        box = (int(col * col_w), int(y_start_r3), int((col + 1) * col_w), int(y_start_r3 + row_h))
        panels.append(box)
        
    # Row 4 (Panels 7 to 12)
    y_start_r4 = 398.0
    for col in range(6):
        box = (int(col * col_w), int(y_start_r4), int((col + 1) * col_w), int(y_start_r4 + row_h))
        panels.append(box)
        
    # Row 5 (Panels 13 to 16)
    y_start_r5 = 520.0
    for col in range(4): # Panels 13, 14, 15, 16
        box = (int(col * col_w), int(y_start_r5), int((col + 1) * col_w), int(y_start_r5 + row_h))
        panels.append(box)
        
    # Crop and save panels as SHOT_01.png to SHOT_16.png
    for i, box in enumerate(panels):
        panel_img = img.crop(box)
        # Resize to standard aspect ratio if needed, or keep original crop
        panel_img.save(os.path.join(out_dir, f"SHOT_{i+1:02d}.png"))
        print(f"Saved SHOT_{i+1:02d}.png from box {box}")

    print("✅ Storyboard panels cropped successfully!")

if __name__ == "__main__":
    main()
