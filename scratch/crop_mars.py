import os
from PIL import Image

image_path = "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/media__1781501575584.jpg"
img = Image.open(image_path)

out_dir = "/Users/rubensagar/Documents/Antigravity1/public/projects/season3/trailer"
os.makedirs(out_dir, exist_ok=True)

# Define crops: (left, top, right, bottom)
crops = {
    "SHOT_01.png": (0, 0, 478, 320),          # Mars Human Colony Dawn
    "SHOT_02.png": (478, 0, 660, 106),        # Storyboard Panel 1: Broom finding door
    "SHOT_03.png": (660, 0, 842, 106),        # Storyboard Panel 2: Entering hall
    "SHOT_04.png": (842, 0, 1024, 106),       # Storyboard Panel 3: Pressing button
    "SHOT_05.png": (478, 106, 660, 212),      # Storyboard Panel 4: Latin music starts
    "SHOT_06.png": (660, 106, 842, 212),      # Storyboard Panel 5: Foot tapping
    "SHOT_07.png": (842, 106, 1024, 212),     # Storyboard Panel 6: Dancing try
    "SHOT_08.png": (478, 212, 660, 320),      # Storyboard Panel 7: Dancing outside
    "SHOT_09.png": (660, 212, 842, 320),      # Storyboard Panel 8: Tap foot close
    "SHOT_10.png": (842, 212, 1024, 320)      # Storyboard Panel 9: Sunset horizon
}

for name, box in crops.items():
    cropped = img.crop(box)
    # Resize to have standard widths for compilation
    cropped.save(os.path.join(out_dir, name))
    print(f"Saved {name} with size {cropped.size}")
