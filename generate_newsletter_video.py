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

# Datos del guion de las noticias estilo Pixar
scenes_data = [
    {
        "img": "public/regulatory_pixar.png",
        "text": "¡Atención! La Casa Blanca ha firmado una nueva Orden Ejecutiva de Seguridad en Inteligencia Artificial. A partir de ahora, los desarrolladores de modelos frontera podrán enviar voluntariamente sus modelos a revisión nacional 30 días antes del lanzamiento para evitar riesgos catastróficos.",
        "name": "news1_regulatory"
    },
    {
        "img": "public/anthropic_pixar.png",
        "text": "Mientras tanto, Anthropic prepara su gran debut en Wall Street. La creadora de Claude ha presentado su borrador confidencial S-1 ante la SEC tras valorar la empresa en noventa y seis mil quinientos millones de dólares. ¡La presión por monetizar y crecer está al máximo!",
        "name": "news2_anthropic"
    },
    {
        "img": "public/openai_aws_pixar.png",
        "text": "Por otro lado, OpenAI expande sus tentáculos empresariales de la mano de Amazon. GPT 5.5, GPT 5.4 y Codex ya están disponibles para todas las corporaciones en AWS Bedrock de forma nativa. Esto elimina por completo los dolores de cabeza de facturación y seguridad.",
        "name": "news3_openai_aws"
    },
    {
        "img": "public/stargate_pixar.png",
        "text": "Y para alimentar toda esta inteligencia, OpenAI rompe terreno en Michigan con Stargate, su megaproyecto de datacenter de 1 Gigavatio. Una obra colosal con una inversión que superará los cuarenta y cinco mil millones de dólares. ¡Suscríbete a Sagar Labs para más inteligencia exponencial!",
        "name": "news4_stargate"
    }
]

def apply_ken_burns(clip, zoom_ratio=0.12):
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
        print(f"   [Noticia {i+1}] Sintetizando audio con gTTS...")
        
        tts = gTTS(text=scene['text'], lang='es', slow=False)
        tts.save(audio_filename)
        
        audio_clip = AudioFileClip(audio_filename)
        duration = audio_clip.duration
        
        print(f"   🎥 Aplicando efecto Ken Burns a la imagen '{scene['img']}'...")
        
        if not os.path.exists(scene['img']):
            print(f"❌ Error: Falta el archivo '{scene['img']}'")
            return
            
        # Crear el clip de imagen ajustado al tamaño de TikTok (1080x1920)
        img_clip = ImageClip(scene['img']).set_duration(duration).set_audio(audio_clip)
        img_clip = img_clip.resize(newsize=(1080, 1920))
        
        # Aplicar el efecto de cámara lenta cinematográfica zoom
        cinematic_clip = apply_ken_burns(img_clip)
        
        clips.append(cinematic_clip)
        
    print("\n🎬 Concatenando y renderizando video en formato vertical...")
    final_video = concatenate_videoclips(clips, method="compose")
    
    output_filename = "public/video_newsletter_pixar.mp4"
    
    final_video.write_videofile(
        output_filename, 
        fps=24, 
        codec="libx264", 
        audio_codec="aac",
        temp_audiofile="temp-audio.m4a",
        remove_temp=True
    )
    
    print("\n🧹 Limpiando archivos temporales...")
    for scene in scenes_data:
        audio_filename = f"{scene['name']}.mp3"
        if os.path.exists(audio_filename):
            os.remove(audio_filename)
            
    print(f"\n🎉 ¡Vídeo de noticias estilo Pixar creado con éxito!: {os.path.abspath(output_filename)}")

if __name__ == "__main__":
    generate_video()
