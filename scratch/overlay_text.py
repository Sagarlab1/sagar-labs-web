import os
from PIL import Image, ImageDraw, ImageFont

img_path = "/Users/rubensagar/Documents/Antigravity1/public/projects/season3/trailer/SHOT_09.png"
if not os.path.exists(img_path):
    print(f"Error: {img_path} does not exist.")
    exit(1)

img = Image.open(img_path)
width, height = img.size

# Create drawing context
draw = ImageDraw.Draw(img)

# Try loading Helvetica or Arial, fallback to default if not found
font_paths = [
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial.ttf",
    "/System/Library/Fonts/Helvetica.ttc",
    "/System/Library/Fonts/Cache/Avenir.otf"
]

font = None
for fp in font_paths:
    if os.path.exists(fp):
        try:
            font = ImageFont.truetype(fp, int(height * 0.08)) # Size relative to height
            break
        except Exception:
            pass

if font is None:
    font = ImageFont.load_default()

text = "Temporada 3 - Muy pronto"

# Calculate text width/height
try:
    # PIL 10.0+ uses getbbox
    bbox = draw.textbbox((0, 0), text, font=font)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]
except AttributeError:
    # Older PIL version fallback
    text_w, text_h = draw.textsize(text, font=font)

# Centered at the bottom (15% up from the bottom)
x = (width - text_w) // 2
y = height - text_h - int(height * 0.15)

# Draw a subtle semi-transparent backdrop for maximum legibility (premium pass)
# Bounding box coordinates with padding
pad_x = 20
pad_y = 10
backdrop_box = (x - pad_x, y - pad_y, x + text_w + pad_x, y + text_h + pad_y)

# Draw rounded rectangle backdrop
overlay = Image.new('RGBA', img.size, (0, 0, 0, 0))
draw_overlay = ImageDraw.Draw(overlay)
draw_overlay.rounded_rectangle(backdrop_box, radius=10, fill=(0, 0, 0, 160)) # dark semi-transparent
img = Image.alpha_composite(img.convert('RGBA'), overlay)

# Draw text over composite image
draw_final = ImageDraw.Draw(img)
draw_final.text((x, y), text, font=font, fill=(255, 255, 255, 255)) # clean white

# Save back as PNG (RGB format)
img.convert('RGB').save(img_path)
print(f"Successfully drew text overlay on {img_path} at position ({x}, {y})")
