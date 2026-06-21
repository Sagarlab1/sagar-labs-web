import os
from PIL import Image

image_path = "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/media__1781492935617.jpg"
img = Image.open(image_path)
width, height = img.size

# Target directory
out_dir = "/Users/rubensagar/Documents/Antigravity1/public/projects/season3/trailer"
os.makedirs(out_dir, exist_ok=True)

# Bounding box coordinates for the 9 panels: (left, top, right, bottom)
# These are approximate and cover the borders nicely
crops = {
    "SHOT_01.png": (0, 0, 312, 195),         # Confetti
    "SHOT_02.png": (315, 0, 690, 178),       # Stargazing
    "SHOT_03.png": (692, 0, 1024, 215),      # Laughing/lying in flowers
    "SHOT_04.png": (0, 198, 248, 464),       # Checking flower in grass
    "SHOT_05.png": (202, 180, 780, 515),     # Big Center (holding lotus)
    "SHOT_06.png": (752, 218, 1024, 462),     # Reading book
    "SHOT_07.png": (0, 466, 335, 682),       # Splashing in water
    "SHOT_08.png": (320, 518, 668, 682),     # Sunset walk/look
    "SHOT_09.png": (650, 465, 1024, 682)      # Sleep in hammock
}

for name, box in crops.items():
    cropped = img.crop(box)
    cropped.save(os.path.join(out_dir, name))
    print(f"Saved {name} with size {cropped.size}")
