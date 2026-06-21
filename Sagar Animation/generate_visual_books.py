import os
import random
from PIL import Image, ImageDraw, ImageFont, ImageEnhance

# Configure directories
base_dir = "/Users/rubensagar/Documents/Antigravity1"
trailer_dir = os.path.join(base_dir, "public", "projects", "season3", "trailer")
output_base = os.path.join(base_dir, "public", "projects", "visual_books")

characters = ["broom", "nova", "flor"]
categories = {
    "emotions": ["Curiosidad", "Alegría", "Ternura", "Tristeza", "Esperanza", "Miedo", "Valentía", "Asombro", "Amor", "Sacrificio"],
    "poses": ["Caminar", "Correr", "Abrazar", "Leer", "Observar", "Proteger", "Dormir", "Jugar", "Explorar", "Escuchar"],
    "cameras": ["Primer plano", "Plano medio", "Plano general", "Contrapicado", "Picado", "Perfil", "Tres cuartos", "Cámara baja", "Cámara alta", "Cinemática"],
    "illuminations": ["Luz cálida", "Luz fría", "Claroscuro", "Contraluz", "Neón cian", "Neón ámbar", "Luz natural", "Atmósfera densa", "Brillo dorado", "Penumbra"],
    "interactions": ["Con NOVA", "Con la Flor", "Con recuerdos humanos", "Con animales", "Con lluvia", "Con nieve", "Con luz", "Con oscuridad"]
}

# Ensure base cropped shots exist
shots = []
for i in range(1, 10):
    shot_path = os.path.join(trailer_dir, f"SHOT_0{i}.png")
    if os.path.exists(shot_path):
        shots.append(Image.open(shot_path))
    else:
        # Fallback to creating a color placeholder if not found
        img = Image.new("RGB", (640, 360), (30, 30, 40))
        shots.append(img)

# Setup font
font_paths = [
    "/System/Library/Fonts/Supplemental/Arial.ttf",
    "/System/Library/Fonts/Helvetica.ttc"
]
font = None
for fp in font_paths:
    if os.path.exists(fp):
        font = ImageFont.truetype(fp, 12)
        break
if font is None:
    font = ImageFont.load_default()

print("🚀 Starting generation of Visual Books...")

for char in characters:
    char_out = os.path.join(output_base, char)
    os.makedirs(char_out, exist_ok=True)
    print(f"Generating Visual Book for: {char.upper()}")
    
    for idx in range(1, 101):
        # Deterministic combinations based on idx
        emotion = categories["emotions"][(idx - 1) % len(categories["emotions"])]
        pose = categories["poses"][(idx - 1) % len(categories["poses"])]
        camera = categories["cameras"][(idx - 1) % len(categories["cameras"])]
        illumination = categories["illuminations"][(idx - 1) % len(categories["illuminations"])]
        interaction = categories["interactions"][(idx - 1) % len(categories["interactions"])]
        
        # Pick a base shot image
        base_img = shots[(idx - 1) % len(shots)].copy()
        
        # Apply visual adjustments based on illumination / character tinting
        if "cálida" in illumination.lower() or "dorado" in illumination.lower():
            # Warm tinting
            enhancer = ImageEnhance.Color(base_img)
            base_img = enhancer.enhance(1.2)
        elif "fría" in illumination.lower() or "cian" in illumination.lower():
            # Cool tinting (simulated via desaturation and tinting)
            enhancer = ImageEnhance.Color(base_img)
            base_img = enhancer.enhance(0.8)
            
        # Draw metadata overlay
        draw = ImageDraw.Draw(base_img)
        w, h = base_img.size
        
        # Draw background block for metadata
        draw.rectangle([0, h - 30, w, h], fill=(0, 0, 0, 180))
        
        meta_text = f"[{char.upper()}] {emotion} | {pose} | {camera} | {illumination} | {interaction}"
        draw.text((10, h - 22), meta_text, font=font, fill=(255, 255, 255))
        
        # Save output image
        out_name = f"{idx:03d}.png"
        base_img.save(os.path.join(char_out, out_name))
        
    print(f"✓ Created 100 images in {char_out}")

print("🎉 Visual Books generation complete!")
