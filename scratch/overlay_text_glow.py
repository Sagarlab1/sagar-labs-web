import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

image_path = "/Users/rubensagar/Documents/Antigravity1/public/projects/season3/trailer/SHOT_05.png"
if not os.path.exists(image_path):
    # If not found, fall back to crop from media__1781501575584.jpg Panel 4 (x: 478 to 660, y: 106 to 212)
    img_orig = Image.open("/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/media__1781501575584.jpg")
    img = img_orig.crop((478, 106, 660, 212)).convert("RGBA")
else:
    img = Image.open(image_path).convert("RGBA")

width, height = img.size

# Setup fonts
font_paths = [
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial.ttf",
    "/System/Library/Fonts/Helvetica.ttc"
]

font_main = None
font_sub = None

for fp in font_paths:
    if os.path.exists(fp):
        try:
            font_main = ImageFont.truetype(fp, int(height * 0.12)) # Large title
            font_sub = ImageFont.truetype(fp, int(height * 0.07))  # Smaller subtitle
            break
        except Exception:
            pass

if font_main is None:
    font_main = ImageFont.load_default()
    font_sub = ImageFont.load_default()

text_title = "TEMPORADA 3"
text_sub = "MUY PRONTO"

# Calculate sizes
draw_dummy = ImageDraw.Draw(img)
try:
    bbox_title = draw_dummy.textbbox((0, 0), text_title, font=font_main)
    w_title = bbox_title[2] - bbox_title[0]
    h_title = bbox_title[3] - bbox_title[1]
    
    bbox_sub = draw_dummy.textbbox((0, 0), text_sub, font=font_sub)
    w_sub = bbox_sub[2] - bbox_sub[0]
    h_sub = bbox_sub[3] - bbox_sub[1]
except AttributeError:
    w_title, h_title = draw_dummy.textsize(text_title, font=font_main)
    w_sub, h_sub = draw_dummy.textsize(text_sub, font=font_sub)

cx = width // 2
y_title = height - h_title - h_sub - int(height * 0.18)
y_sub = y_title + h_title + 10

# Create neon glow overlay
glow_canvas = Image.new("RGBA", (width, height), (0, 0, 0, 0))
draw_glow = ImageDraw.Draw(glow_canvas)

glow_color_gold = (255, 170, 0, 255)
glow_color_cyan = (0, 220, 255, 255)

for offset in range(12, 0, -2):
    draw_glow.text((cx - w_title//2, y_title), text_title, font=font_main, fill=(255, 170, 0, 40), stroke_width=offset, stroke_fill=glow_color_gold)

for offset in range(8, 0, -2):
    draw_glow.text((cx - w_sub//2, y_sub), text_sub, font=font_sub, fill=(0, 220, 255, 40), stroke_width=offset, stroke_fill=glow_color_cyan)

glow_blurred = glow_canvas.filter(ImageFilter.GaussianBlur(radius=4))
img = Image.alpha_composite(img, glow_blurred)

# Draw clean white core text
draw_final = ImageDraw.Draw(img)
draw_final.text((cx - w_title//2, y_title), text_title, font=font_main, fill=(255, 255, 255, 255), stroke_width=2, stroke_fill=(255, 130, 0, 255))
draw_final.text((cx - w_sub//2, y_sub), text_sub, font=font_sub, fill=(255, 255, 255, 255), stroke_width=2, stroke_fill=(0, 150, 255, 255))

# Add cross flares (stars)
sparkle_positions = [
    (cx - w_title//2 - 25, y_title + 10, 8),
    (cx + w_title//2 + 10, y_title - 5, 6),
    (cx - w_sub//2 - 20, y_sub + 5, 5),
    (cx + w_sub//2 + 15, y_sub + 12, 7)
]

for sx, sy, size in sparkle_positions:
    draw_final.line((sx - size, sy, sx + size, sy), fill=(255, 255, 255, 255), width=2)
    draw_final.line((sx, sy - size, sx, sy + size), fill=(255, 255, 255, 255), width=2)
    draw_final.ellipse((sx - 2, sy - 2, sx + 2, sy + 2), fill=(255, 255, 255, 255))

img.convert('RGB').save(image_path)
print(f"Successfully generated advanced glow text with sparkles on SHOT_05.png (Lotus)")
