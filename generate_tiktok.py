#!/usr/bin/env python3
import os
import sys

# Monkeypatch PIL.Image to support older MoviePy versions
try:
    import PIL.Image
    if not hasattr(PIL.Image, 'ANTIALIAS'):
        PIL.Image.ANTIALIAS = PIL.Image.LANCZOS
except ImportError:
    pass

def check_dependencies():
    print("🔄 Comprobando e instalando dependencias...")
    try:
        import gtts
        import moviepy
        import numpy
    except ImportError:
        print("📥 Instalando gTTS, MoviePy y NumPy...")
        os.system(sys.executable + " -m pip install gtts moviepy numpy pillow")
        print("✅ ¡Instalación completa!")

check_dependencies()

from gtts import gTTS
import numpy as np
from moviepy.editor import ImageClip, AudioFileClip, concatenate_videoclips

# Datos del guion en español
scenes_data = [
    {
        "img": "supplement.png",
        "text": "Este hombre tiene 56 años... pero su cuerpo funciona como el de alguien de 30. Él es el Doctor David Sinclair, genetista de Harvard, y asegura haber descifrado el código de la eterna juventud.",
        "name": "sc1_intro"
    },
    {
        "img": "cellular.png",
        "text": "Su primer secreto diario es el NMN. Una súper molécula que recarga el NAD+ de todas tus células. El NAD+ es la batería de tu cuerpo, pero cae a la mitad al envejecer. Al tomar NMN, Sinclair reactiva la energía celular de su juventud.",
        "name": "sc2_nmn"
    },
    {
        "img": "dna.png",
        "text": "Su segundo secreto: Resveratrol. El súper antioxidante concentrado del vino tinto. Él lo llama el acelerador que activa los genes de la longevidad, reparando tu ADN dañado. Además, añade Berberina y Vitamina D3 con K2.",
        "name": "sc3_resveratrol"
    },
    {
        "img": "supplement.png",
        "text": "¿Listo para rejuvenecer tus células y vivir más tiempo? Haz clic en el enlace de mi perfil para conseguir los suplementos exactos que usa David Sinclair. ¡Sígueme para más ciencia y biohacking!",
        "name": "sc4_cta"
    }
]

def apply_ken_burns(clip, zoom_ratio=0.10):
    """
    Aplica el efecto cinematográfico 'Ken Burns' (zoom lento y suave hacia el centro)
    utilizando manipulación de frames de NumPy y Pillow.
    """
    duration = clip.duration
    
    def effect(get_frame, t):
        img = get_frame(t)
        h, w, c = img.shape
        
        # Calcular el nivel de zoom actual según el tiempo (0.0 a zoom_ratio)
        scale = 1.0 + zoom_ratio * (t / duration)
        
        # Calcular las nuevas dimensiones recortadas
        new_w = int(w / scale)
        new_h = int(h / scale)
        x1 = (w - new_w) // 2
        y1 = (h - new_h) // 2
        
        # Convertir a imagen PIL, recortar y redimensionar con alta calidad (LANCZOS)
        pil_img = PIL.Image.fromarray(img)
        cropped = pil_img.crop((x1, y1, x1 + new_w, y1 + new_h))
        resized = cropped.resize((w, h), PIL.Image.Resampling.LANCZOS)
        
        return np.array(resized)
        
    return clip.fl(effect)

def generate_video():
    clips = []
    
    print("\n🎙️ Generando locución en español...")
    for i, scene in enumerate(scenes_data):
        audio_filename = f"{scene['name']}.mp3"
        print(f"   [Escena {i+1}] Sintetizando audio...")
        
        tts = gTTS(text=scene['text'], lang='es', slow=False)
        tts.save(audio_filename)
        
        audio_clip = AudioFileClip(audio_filename)
        duration = audio_clip.duration
        
        print(f"   🎥 Aplicando efecto cinematográfico 'Ken Burns' a la imagen '{scene['img']}'...")
        
        if not os.path.exists(scene['img']):
            print(f"❌ Error: Falta el archivo '{scene['img']}'")
            return
            
        # Crear el clip de imagen ajustado al tamaño de TikTok (1080x1920)
        img_clip = ImageClip(scene['img']).set_duration(duration).set_audio(audio_clip)
        img_clip = img_clip.resize(newsize=(1080, 1920))
        
        # Aplicar el efecto de cámara lenta cinematográfica zoom
        cinematic_clip = apply_ken_burns(img_clip)
        
        clips.append(cinematic_clip)
        
    print("\n🎬 Concatenando y renderizando video cinemático...")
    final_video = concatenate_videoclips(clips, method="compose")
    
    output_filename = "video_tiktok_sinclair_cinematic.mp4"
    
    final_video.write_videofile(
        output_filename, 
        fps=24, 
        codec="libx264", 
        audio_codec="aac",
        temp_audiofile="temp-audio.m4a",
        remove_temp=True
    )
    
    print("\n🧹 Limpiando temporales...")
    for scene in scenes_data:
        audio_filename = f"{scene['name']}.mp3"
        if os.path.exists(audio_filename):
            os.remove(audio_filename)
            
    print(f"\n🎉 ¡Vídeo CINEMÁTICO creado con éxito!: {os.path.abspath(output_filename)}")

if __name__ == "__main__":
    generate_video()
