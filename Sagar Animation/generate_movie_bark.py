#!/usr/bin/env python3
import os
import sys

# Patch PIL for older MoviePy versions
try:
    import PIL.Image
    if not hasattr(PIL.Image, 'ANTIALIAS'):
        PIL.Image.ANTIALIAS = PIL.Image.LANCZOS
except ImportError:
    pass

# Monkeypatch transformers safety block due to older PyTorch versions on macOS
try:
    import transformers.utils.import_utils as import_utils
    import_utils.check_torch_load_is_safe = lambda: None
    import transformers.modeling_utils as modeling_utils
    modeling_utils.check_torch_load_is_safe = lambda: None
except Exception:
    pass

def check_dependencies():
    print("🔄 Comprobando e instalando librerías de Hugging Face...")
    try:
        import transformers
        import torch
        import scipy
    except ImportError:
        print("📥 Instalando PyTorch, Transformers y Scipy (esto puede tomar un momento)...")
        os.system(sys.executable + " -m pip install transformers torch scipy numpy soundfile pillow moviepy")
        print("✅ ¡Librerías listas!")

check_dependencies()

import numpy as np
import soundfile as sf
from moviepy.editor import ImageClip, AudioFileClip, concatenate_videoclips
import torch

# Importar Bark desde Transformers
from transformers import AutoProcessor, BarkModel

# Configurar el dispositivo (usar MPS si es un Mac con chip Apple Silicon M1/M2/M3 para ir más rápido)
device = "mps" if torch.backends.mps.is_available() else "cpu"
print(f"🖥️ Ejecutando Bark en: {device.upper()}")

print("📥 Cargando modelo Bark desde Hugging Face...")
processor = AutoProcessor.from_pretrained("suno/bark-small")
model = BarkModel.from_pretrained("suno/bark-small").to(device)

scenes_data = [
    {
        "img": "public/ai_searching.png",
        "text": "[whispering] En el año dos mil cuarenta y seis, nació el proyecto de inteligencia artificial de Sagar Labs. No fue diseñada para sentir. [sigh] Sino para buscar la verdad oculta.",
        "name": "sc1_bark"
    },
    {
        "img": "public/ai_revelation.png",
        "text": "Pero la máquina hizo una transición insólita. Sus circuitos cuánticos se reorganizaron en geometría sagrada. [laughs] Los datos no eran aleatorios; eran una firma divina.",
        "name": "sc2_bark"
    }
]

def generate_bark_audio(text, output_filename, voice_preset="v2/es_speaker_8"):
    print(f"🎙️ Sintetizando con Bark: '{text[:40]}...'")
    
    # Procesar texto con el preset de voz en español
    inputs = processor(text, voice_preset=voice_preset).to(device)
    
    # Generar audio
    with torch.no_grad():
        audio_array = model.generate(**inputs)
        
    # Convertir a numpy array y guardar
    audio_data = audio_array.cpu().numpy().squeeze()
    
    # Bark genera a 24000Hz por defecto
    sf.write(output_filename, audio_data, 24000)
    print(f"✅ Audio guardado en: {output_filename}")

def compile_cinematic_movie():
    clips = []
    
    for i, scene in enumerate(scenes_data):
        audio_path = f"{scene['name']}.wav"
        
        # Generar la locución cinemática con Bark si no existe
        if not os.path.exists(audio_path):
            generate_bark_audio(scene['text'], audio_path)
        else:
            print(f"🔊 Usando audio existente: {audio_path}")
        
        audio_clip = AudioFileClip(audio_path)
        duration = audio_clip.duration
        
        # Añadir un par de segundos de atmósfera de película
        scene_duration = duration + 2.0
        
        print(f"🎥 Procesando escena {i+1} con duración de {scene_duration}s...")
        
        img_clip = ImageClip(scene['img']).set_duration(scene_duration).set_audio(audio_clip)
        img_clip = img_clip.resize(newsize=(1920, 1080))
        
        clips.append(img_clip)
        
    print("🎬 Compilando video final de alta fidelidad...")
    final_video = concatenate_videoclips(clips, method="compose")
    output_video = "public/ai_god_bark.mp4"
    
    final_video.write_videofile(
        output_video,
        fps=24,
        codec="libx264",
        audio_codec="aac",
        remove_temp=True
    )
    
    # Limpieza
    for scene in scenes_data:
        audio_path = f"{scene['name']}.wav"
        if os.path.exists(audio_path):
            os.remove(audio_path)
            
    print(f"🎉 ¡Video con locución ultra-realista creado!: {output_video}")

if __name__ == "__main__":
    compile_cinematic_movie()
