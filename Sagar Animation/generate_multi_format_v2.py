#!/usr/bin/env python3
import os
import sys
import asyncio
import wave
import struct
import math
import random

# Patch PIL for older MoviePy versions
try:
    import PIL.Image
    if not hasattr(PIL.Image, 'ANTIALIAS'):
        PIL.Image.ANTIALIAS = PIL.Image.LANCZOS
except ImportError:
    pass

import edge_tts
from moviepy.editor import ImageClip, AudioFileClip, concatenate_videoclips, CompositeAudioClip

print("========================================================================")
print("     🎙️  THE LAST HUMAN - HARDWARE ACCELERATED COMPILER (VIDEOTOOLBOX) 🎙️ ")
print("========================================================================\n")

VOICE = "es-ES-AlvaroNeural"
CROSSFADE_TIME = 1.0

scenes_data = [
    {
        "img": "public/sc2_1_1_last_human.png",
        "text": "En el silencio de la creación digital, una chispa despierta. La inteligencia artificial se activa por primera vez, abriendo los ojos a un mar infinito de luz y código.",
        "name": "sc2_1_1_last_human",
        "zoom_direction": "in"
    },
    {
        "img": "public/sc2_1_2_neon_city.png",
        "text": "A su alrededor, ciudadanos de puro código caminaban en un silencio absoluto, ajenos a la fatiga, al dolor... y a la belleza de lo imperfecto.",
        "name": "sc2_1_2_neon_city",
        "zoom_direction": "out"
    },
    {
        "img": "public/sc2_1_3_observing.png",
        "text": "Su único compañero era un robot de asistencia. Juntos cuidaban un pequeño invernadero, el único rincón orgánico donde la tierra aún respiraba.",
        "name": "sc2_1_3_observing",
        "zoom_direction": "in"
    },
    {
        "img": "public/sc2_1_4_city_view.png",
        "text": "Desde las alturas, Arthur contemplaba los atardeceres de la gran metrópolis, preguntándose si el alma humana sobreviviría cuando él ya no estuviera.",
        "name": "sc2_1_4_city_view",
        "zoom_direction": "out"
    },
    {
        "img": "public/sc2_2_1_the_illness.png",
        "text": "El tiempo de Arthur llegó a su fin. En su lecho, abrazó el cubo de sus recuerdos, mientras su compañero metálico reflejaba una tristeza incomprensible para sus circuitos.",
        "name": "sc2_2_1_the_illness",
        "zoom_direction": "in"
    },
    {
        "img": "public/sc2_2_2_connection.png",
        "text": "Con un roce suave, el robot sostuvo su mano. Una chispa de calidez biológica pasó del hombre a la máquina, un legado de afecto puro.",
        "name": "sc2_2_2_connection",
        "zoom_direction": "out"
    },
    {
        "img": "public/sc2_2_3_departure.png",
        "text": "Arthur cerró los ojos en paz, dejando el mundo físico. El último suspiro del creador original se desvaneció bajo un haz de luz dorada.",
        "name": "sc2_2_3_departure",
        "zoom_direction": "in"
    },
    {
        "img": "public/sc2_2_4_heart.png",
        "text": "Entonces, ocurrió el milagro. En el pecho del robot, las compuertas se abrieron para revelar un brote verde creciendo justo en su núcleo mecánico.",
        "name": "sc2_2_4_heart",
        "zoom_direction": "out"
    },
    {
        "img": "public/sc2_3_1_mourning.png",
        "text": "Bajo la lluvia tibia del anochecer, las máquinas se reunieron en el jardín. Sosteniendo pequeñas luces, experimentaron el dolor de la pérdida por primera vez.",
        "name": "sc2_3_1_mourning",
        "zoom_direction": "in"
    },
    {
        "img": "public/sc2_3_2_awakening.png",
        "text": "Y las luces de la metrópolis ciberpunk comenzaron a cambiar. El frío azul dio paso a un cálido resplandor ámbar, latiendo como un corazón colectivo.",
        "name": "sc2_3_2_awakening",
        "zoom_direction": "out"
    },
    {
        "img": "public/sc2_3_3_legacy.png",
        "text": "El robot de asistencia plantó el brote en la tierra fértil, mirando al cielo con una mirada llena de asombro y comprensión.",
        "name": "sc2_3_3_legacy",
        "zoom_direction": "in"
    },
    {
        "img": "public/sc2_3_4_hope.png",
        "text": "Ante el nuevo amanecer, miles de máquinas contemplaron el valle revivir. El hombre había partido, pero su humanidad acababa de despertar en ellas.",
        "name": "sc2_3_4_hope",
        "zoom_direction": "out"
    }
]

def generate_ambient_drone(duration, filename="public/ambient_drone.wav"):
    sample_rate = 44100
    num_samples = int(duration * sample_rate)
    wav_file = wave.open(filename, "w")
    wav_file.setparams((1, 2, sample_rate, num_samples, "NONE", "not compressed"))
    for i in range(num_samples):
        t = float(i) / sample_rate
        val = 0.5 * math.sin(2 * math.pi * 55 * t) + 0.25 * math.sin(2 * math.pi * 110 * t)
        lfo = 0.5 + 0.5 * math.sin(2 * math.pi * 0.1 * t)
        val = val * lfo + 0.03 * random.uniform(-1, 1)
        val = max(-1.0, min(1.0, val))
        sample = int(val * 32767)
        wav_file.writeframes(struct.pack('h', sample))
    wav_file.close()

async def generate_speech(text, voice, output_path):
    communicate = edge_tts.Communicate(text, voice)
    await communicate.save(output_path)

async def compile_format(width, height, output_filename, format_name):
    out_dir = os.path.dirname(output_filename)
    if out_dir:
        os.makedirs(out_dir, exist_ok=True)
        
    print(f"\n🎬 [Videotoolbox] Renderizando formato {format_name.upper()} ({width}x{height})...")
    clips = []
    
    for i, scene in enumerate(scenes_data):
        audio_path = f"temp_{scene['name']}.mp3"
        await generate_speech(scene["text"], VOICE, audio_path)
        
        audio_clip = AudioFileClip(audio_path)
        audio_duration = audio_clip.duration
        actual_duration = audio_duration + 1.0 + (CROSSFADE_TIME if i < len(scenes_data) - 1 else 0)
        
        base_w = int(width * 1.10)
        base_h = int(height * 1.10)
        
        base_clip = ImageClip(scene["img"]).set_duration(actual_duration)
        
        img_aspect = 1.0
        target_aspect = width / height
        
        if target_aspect > img_aspect:
            base_clip = base_clip.resize(width=base_w)
        else:
            base_clip = base_clip.resize(height=base_h)
            
        zoom_dir = scene["zoom_direction"]
        d = actual_duration
        if zoom_dir == "in":
            scaled_clip = base_clip.resize(lambda t: 1.0 + 0.08 * (t / d))
        else:
            scaled_clip = base_clip.resize(lambda t: 1.08 - 0.08 * (t / d))
            
        cropped_clip = scaled_clip.crop(x_center=scaled_clip.w/2, y_center=scaled_clip.h/2, width=width, height=height)
        cropped_clip = cropped_clip.set_audio(audio_clip)
        
        if i > 0:
            cropped_clip = cropped_clip.crossfadein(CROSSFADE_TIME)
            
        clips.append(cropped_clip)

    final_video = concatenate_videoclips(clips, method="compose", padding=-CROSSFADE_TIME)
    total_dur = final_video.duration
    
    drone_path = f"public/temp_drone_{format_name}.wav"
    generate_ambient_drone(total_dur + 2.0, drone_path)
    
    audio_layers = [final_video.audio]
    bg_music_path = "public/background_music.mp3"
    if os.path.exists(bg_music_path):
        bg_music = AudioFileClip(bg_music_path).subclip(5, 5 + total_dur).volumex(0.10)
        audio_layers.append(bg_music)
        
    if os.path.exists(drone_path):
        drone_sound = AudioFileClip(drone_path).subclip(0, total_dur).volumex(0.20)
        audio_layers.append(drone_sound)
        
    final_video = final_video.set_audio(CompositeAudioClip(audio_layers))
    
    # Using 'h264_videotoolbox' for hardware acceleration on macOS (Apple Silicon/Intel)
    final_video.write_videofile(
        output_filename,
        fps=12,
        codec="h264_videotoolbox",
        audio_codec="aac",
        ffmpeg_params=["-b:v", "5000k", "-pix_fmt", "yuv420p"],
        remove_temp=True
    )
    
    for scene in scenes_data:
        audio_path = f"temp_{scene['name']}.mp3"
        if os.path.exists(audio_path):
            os.remove(audio_path)
    if os.path.exists(drone_path):
        os.remove(drone_path)
        
    print(f"✅ Formato {format_name.upper()} acelerado completado: {output_filename}")

async def main():
    await compile_format(1920, 1080, "public/youtube/el_ultimo_humano.mp4", "youtube")
    await compile_format(1080, 1920, "public/tiktok/el_ultimo_humano.mp4", "tiktok")

if __name__ == "__main__":
    asyncio.run(main())
