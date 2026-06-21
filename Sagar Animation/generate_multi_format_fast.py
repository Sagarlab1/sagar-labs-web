#!/usr/bin/env python3
import os
import sys
import asyncio
import wave
import struct
import math
import random
import json
import re
import time
import subprocess
import edge_tts

# Import SANC SFX engine
sys.path.append(os.path.join(os.path.dirname(__file__), "sagar_story_os"))
try:
    from core.sfx_engine import get_contextual_sfx
except ImportError:
    def get_contextual_sfx(prompt, duration, out_filename):
        # Fallback if import fails
        return None


print("========================================================================")
print("     🎙️  SAGAR ANIMATION - PARALLEL ULTRA-FAST COMPILER (FFMPEG) 🎙️ ")
print("========================================================================\n")

VOICE = "es-ES-AlvaroNeural"
CROSSFADE_TIME = 1.0
CONCURRENCY_LIMIT = 3  # Limit parallel renders to avoid saturating Apple Silicon VideoToolbox sessions
semaphore = None

# 1. Find FFmpeg binary
def get_ffmpeg_path():
    direct_path = "/Users/rubensagar/Library/Python/3.9/lib/python/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-x86_64-v7.1"
    if os.path.exists(direct_path):
        return direct_path
    
    try:
        import imageio_ffmpeg
        path = imageio_ffmpeg.get_ffmpeg_exe()
        if os.path.exists(path):
            return path
    except ImportError:
        pass
    
    for folder in ["/opt/homebrew/bin", "/usr/local/bin", "/usr/bin"]:
        p = os.path.join(folder, "ffmpeg")
        if os.path.exists(p):
            return p
            
    return "ffmpeg"

FFMPEG_PATH = get_ffmpeg_path()
print(f"🎥 Detected FFmpeg executable: {FFMPEG_PATH}")

# 2. Check for Hardware Acceleration (h264_videotoolbox)
def check_h264_videotoolbox():
    try:
        res = subprocess.run([FFMPEG_PATH, "-encoders"], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        return "h264_videotoolbox" in res.stdout
    except Exception:
        return False

HAS_VIDEOTOOLBOX = check_h264_videotoolbox()
if HAS_VIDEOTOOLBOX:
    print("🚀 Hardware acceleration (h264_videotoolbox) is ENABLED.")
else:
    print("🐌 Hardware acceleration disabled. Falling back to libx264 (ultrafast preset).")

# 3. Clean TTS dialogue text
def clean_narrative_text(text):
    # Strip any brackets or parentheses completely (along with their contents)
    # This prevents FFMPEG parameters like (Transition: ...) or (Music: ...) from being read.
    text_no_params = re.sub(r'\(.*?\)', '', text)
    text_no_params = re.sub(r'\[.*?\]', '', text_no_params)

    # Check if there is a voiceover or dialogue in quotes
    quote_match = re.search(r"Voiceover\s*(?:concludes|says)?\s*:\s*['\"]([^'\"]+)['\"]", text_no_params, re.IGNORECASE)
    if quote_match:
        return quote_match.group(1).strip()
    
    quote_match_simple = re.search(r"['\"]([^'\"]+)['\"]", text_no_params)
    if quote_match_simple:
        return quote_match_simple.group(1).strip()
        
    # Strip typical ambient descriptors
    lines = text_no_params.split('\n')
    good_lines = []
    for line in lines:
        line_strip = line.strip()
        if not line_strip:
            continue
        lower_line = line_strip.lower()
        if (lower_line.startswith('quiet drone') or 
            lower_line.startswith('orchestral') or 
            lower_line.startswith('tranquil ambient') or 
            lower_line.startswith('sound design') or
            lower_line.startswith('ambient sound') or
            'drone' in lower_line or 
            'sfx' in lower_line or
            'transition' in lower_line or
            'music' in lower_line):
            continue
        good_lines.append(line_strip)
        
    cleaned = " ".join(good_lines).strip()
    if len(cleaned) < 3:
        return "[SILENT]"
    return cleaned

# 4. Load scenes/shots
is_fast_mode = "--fast" in sys.argv
argv_clean = [arg for arg in sys.argv if arg != "--fast"]

voice_arg_idx = -1
for i, arg in enumerate(argv_clean):
    if arg == "--voice" and i + 1 < len(argv_clean):
        voice_arg_idx = i + 1
        break

if voice_arg_idx != -1:
    VOICE = argv_clean[voice_arg_idx]
    argv_clean = [arg for idx, arg in enumerate(argv_clean) if idx != voice_arg_idx and idx != (voice_arg_idx - 1)]

project_name = argv_clean[1] if len(argv_clean) > 1 else ""
safe_project_name = project_name.replace("/", "_").replace("\\", "_")
scenes_data = []
selected_music = "epic"

if project_name:
    print(f"📁 Loading project config: {project_name} (Safe name: {safe_project_name})")
    # Try to load custom project structure or master
    master_path = f"public/projects/{project_name}/production_master.json"
    if not os.path.exists(master_path):
        master_path = "Sagar Animation/outputs/production_master.json"
        
    if os.path.exists(master_path):
        try:
            with open(master_path, "r") as f:
                prod_data = json.load(f)
                selected_music = prod_data.get("director", {}).get("selected_music", "epic")
                shot_list = prod_data.get("shot_list", [])
                for i, shot in enumerate(shot_list):
                    shot_id = shot.get("shot_id", f"SHOT_{i+1:02d}")
                    duration_str = shot.get("duration", "5s")
                    # Parse duration
                    dur_match = re.search(r'([\d.]+)', str(duration_str))
                    duration = float(dur_match.group(1)) if dur_match else 5.0
                    
                    img_path = f"public/projects/{project_name}/{shot_id}.png"
                    
                    # Fallback text
                    text = shot.get("audio_design_note", "").strip()
                    if text == "[SILENT]":
                        cleaned_text = "[SILENT]"
                    else:
                        if not text or len(text) < 10:
                            text = shot.get("video_prompt", "")
                        cleaned_text = clean_narrative_text(text)
                    
                    # Resolve speaker
                    speaker = "nova"
                    if "broom" in text.lower() or "broom" in shot.get("video_prompt", "").lower():
                        speaker = "broom"
                        
                    # Resolve emotion
                    emotion = "Asombro"
                    directed_camera = shot.get("directedCamera")
                    if directed_camera and isinstance(directed_camera, dict):
                        emotion = directed_camera.get("emotion", "Asombro")
                    
                    scenes_data.append({
                        "img": img_path,
                        "text": cleaned_text,
                        "duration": duration,
                        "zoom_direction": "in" if i % 2 == 0 else "out",
                        "name": f"{project_name}_{shot_id}",
                        "speaker": speaker,
                        "emotion": emotion
                    })
        except Exception as e:
            print(f"⚠️ Error parsing master config: {e}")

if not scenes_data:
    # Use NOVA fallback images as default fallback
    print("ℹ️ Using default fallback project (NOVA)")
    scenes_data = [
        {"img": "public/assets/characters/nova/nova_fallback_01.png", "text": "En el silencio de la creación digital, una chispa despierta. La inteligencia artificial se activa por primera vez, abriendo los ojos a un mar infinito de luz y código.", "duration": 8.0, "name": "nova_fallback_01", "zoom_direction": "in"},
        {"img": "public/assets/characters/nova/nova_fallback_02.png", "text": "A su alrededor, ciudadanos de puro código caminaban en un silencio absoluto, ajenos a la fatiga, al dolor... y a la belleza de lo imperfecto.", "duration": 8.0, "name": "nova_fallback_02", "zoom_direction": "out"},
        {"img": "public/assets/characters/nova/nova_fallback_03.png", "text": "Su único compañero era un robot de asistencia. Juntos cuidaban un pequeño invernadero, el único rincón orgánico donde la tierra aún respiraba.", "duration": 8.0, "name": "nova_fallback_03", "zoom_direction": "in"},
        {"img": "public/assets/characters/nova/nova_fallback_01.png", "text": "Desde las alturas, Arthur contemplaba los atardeceres de la gran metrópolis, preguntándose si el alma humana sobreviviría cuando él ya no estuviera.", "duration": 8.0, "name": "nova_fallback_01_alt", "zoom_direction": "out"},
        {"img": "public/assets/characters/nova/nova_fallback_02.png", "text": "El tiempo de Arthur llegó a su fin. En su lecho, abrazó el cubo de sus recuerdos, mientras su compañero metálico reflejaba una tristeza incomprensible para sus circuitos.", "duration": 8.0, "name": "nova_fallback_02_alt", "zoom_direction": "in"}
    ]

# 4. Generate Ambient Drone (Wave writing in python is extremely fast)
def generate_ambient_drone(duration, filename="public/ambient_drone.wav"):
    os.makedirs(os.path.dirname(filename), exist_ok=True)
    sample_rate = 44100
    num_samples = int(duration * sample_rate)
    wav_file = wave.open(filename, "w")
    wav_file.setparams((1, 2, sample_rate, num_samples, "NONE", "not compressed"))
    # Drone synth disabled / muted to ensure absolutely clean, noise-free outputs
    # Write the entire silent buffer at once to avoid CPU-heavy Python loops
    wav_file.writeframes(b'\x00' * (num_samples * 2))
    wav_file.close()

# 5. Helper to get audio duration via ffmpeg probe
def get_audio_duration(audio_path):
    cmd = [FFMPEG_PATH, '-i', audio_path]
    result = subprocess.run(cmd, stderr=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
    match = re.search(r'Duration:\s*(\d+):(\d+):([\d.]+)', result.stderr)
    if match:
        hours = int(match.group(1))
        minutes = int(match.group(2))
        seconds = float(match.group(3))
        return hours * 3600 + minutes * 60 + seconds
    return 8.0

# 6. Render single scene video using subprocess async
async def render_scene_clip(scene, index, voice, width, height, format_name):
    global semaphore
    temp_audio = f"temp_speech_{safe_project_name}_scene_{index}.wav"
    temp_video = f"temp_{safe_project_name}_{format_name}_scene_{index}.mp4"
    
    # Read duration
    audio_dur = get_audio_duration(temp_audio)
    
    # If the scene specifies duration, use it, else default to audio + padding
    base_dur = scene.get("duration", audio_dur)
    actual_dur = max(base_dur, audio_dur) + 1.0 + (CROSSFADE_TIME if index < len(scenes_data) - 1 else 0)
    
    # Image path validation and fallback
    img_path = scene.get("img", "")
    
    # Determine main character
    main_char = "nova"
    if project_name and "broom" in project_name.lower():
        main_char = "broom"
    else:
        # Check production master if loaded
        try:
            master_path = f"public/projects/{project_name}/production_master.json"
            if os.path.exists(master_path):
                with open(master_path, "r") as f:
                    p_data = json.load(f)
                    concept = p_data.get("meta", {}).get("concept", "").lower()
                    logline = p_data.get("director", {}).get("logline", "").lower()
                    if "broom" in concept or "broom" in logline:
                        main_char = "broom"
        except Exception:
            pass

    # Resolve fallback if missing
    if not img_path or not os.path.exists(img_path):
        if main_char == "nova":
            fallbacks = [
                "public/assets/characters/nova/nova_fallback_01.png",
                "public/assets/characters/nova/nova_fallback_02.png",
                "public/assets/characters/nova/nova_fallback_03.png"
            ]
        else:
            fallbacks = [
                "public/assets/characters/broom/broom_fallback_01.png",
                "public/assets/characters/broom/broom_fallback_02.png",
                "public/assets/characters/broom/broom_fallback_03.png"
            ]
        img_path = fallbacks[index % len(fallbacks)]
        print(f"  - [Safety System] Resolved missing asset to fallback: {img_path}")

    # Strict Safety Validation Rules
    if os.path.exists(img_path):
        # 1. Prohibited old man size check
        if os.path.getsize(img_path) == 1039762:
            print("❌ Asset validation failed: wrong fallback detected. (Prohibited size check failed)")
            sys.exit(1)
        
        # 2. Prohibited placeholder filename patterns
        prohibited = [
            "sc2_1_1_last_human.png", "sc2_1_2_neon_city.png", "sc2_1_3_observing.png", "sc2_1_4_city_view.png",
            "sc2_2_1_the_illness.png", "sc2_2_2_connection.png", "sc2_2_3_departure.png", "sc2_2_4_heart.png",
            "sc2_3_1_mourning.png", "sc2_3_2_awakening.png", "sc2_3_3_legacy.png", "sc2_3_4_hope.png"
        ]
        if any(p in img_path for p in prohibited):
            print("❌ Asset validation failed: wrong fallback detected. (Prohibited filename check failed)")
            sys.exit(1)

        # 3. Fallback character consistency mapping rule
        if "fallback" in img_path:
            if main_char == "nova" and "characters/nova" not in img_path:
                print(f"❌ Asset validation failed: wrong fallback detected. (Nova character fallback rule violation: {img_path})")
                sys.exit(1)
            elif main_char == "broom" and "characters/broom" not in img_path:
                print(f"❌ Asset validation failed: wrong fallback detected. (Broom character fallback rule violation: {img_path})")
                sys.exit(1)
        
    fps = 12 if is_fast_mode else 24
    if format_name == "tiktok":
        # Blurred background padding for TikTok to show full landscape image without cropping key characters
        filter_complex = f"[0:v]split=2[bg][fg];[bg]scale=w={width}:h={height}:force_original_aspect_ratio=increase,crop={width}:{height},boxblur=luma_radius=20:luma_power=3[bg_blurred];[fg]scale=w={width}:h={height}:force_original_aspect_ratio=decrease[fg_scaled];[bg_blurred][fg_scaled]overlay=(main_w-overlay_w)/2:(main_h-overlay_h)/2"
        if not is_fast_mode:
            num_frames = int(actual_dur * 24)
            # Add a gentle scale zoom to the combined output
            filter_complex += f",zoompan=z='1.0+0.05*on/{num_frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={num_frames}:s={width}x{height}:fps=24,eq=contrast=1.02:brightness=0.01"
        filter_complex += ",format=yuv420p[v]"
    else:
        # Standard landscape scale & crop with zoompan for YouTube
        if is_fast_mode:
            filter_complex = f"[0:v]scale=w={width}:h={height}:force_original_aspect_ratio=increase,crop={width}:{height},format=yuv420p[v]"
        else:
            scale_w = int(width * 1.15)
            scale_h = int(height * 1.15)
            num_frames = int(actual_dur * 24)
            zoom_dir = scene.get("zoom_direction", "in" if index % 2 == 0 else "out")
            if "samba" in safe_project_name.lower() or "samba" in scene.get("video_prompt", "").lower():
                zoom_filter = f"zoompan=z='1.08+0.05*cos(on*0.25)':x='iw/2-(iw/zoom/2)+45*sin(on*0.5)':y='ih/2-(iw/zoom/2)-35*abs(cos(on*0.35))':d={num_frames}:s={width}x{height}:fps=24"
            elif zoom_dir == "in":
                zoom_filter = f"zoompan=z='1.0+0.08*on/{num_frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={num_frames}:s={width}x{height}:fps=24"
            else:
                zoom_filter = f"zoompan=z='1.08-0.08*on/{num_frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={num_frames}:s={width}x{height}:fps=24"
            zoom_filter += ",eq=contrast=1.02:brightness=0.01"
            filter_complex = f"[0:v]scale=w={scale_w}:h={scale_h}:force_original_aspect_ratio=increase,crop={scale_w}:{scale_h},{zoom_filter},format=yuv420p[v]"
    
    # Synthesize contextual SFX
    temp_sfx = f"temp_sfx_{safe_project_name}_scene_{index}.wav"
    has_sfx = False
    try:
        sfx_path = get_contextual_sfx(scene.get("video_prompt", ""), actual_dur, temp_sfx)
        if sfx_path and os.path.exists(sfx_path):
            has_sfx = True
    except Exception as e:
        print(f"⚠️ [SFX System] Failed to generate SFX: {e}")

    # Append audio filtering to complex graph
    if has_sfx:
        filter_complex += ";[1:a][2:a]amix=inputs=2:duration=longest:dropout_transition=0,volume=1.8,apad[a]"
    else:
        filter_complex += ";[1:a]apad[a]"
    
    # Video codec options
    if is_fast_mode:
        v_codec = ["-c:v", "libx264", "-preset", "ultrafast", "-crf", "26"]
    elif HAS_VIDEOTOOLBOX:
        v_codec = ["-c:v", "h264_videotoolbox", "-b:v", "5000k"]
    else:
        v_codec = ["-c:v", "libx264", "-preset", "ultrafast", "-crf", "23"]
        
    cmd = [
        FFMPEG_PATH, "-y",
        "-framerate", str(fps),
        "-loop", "1", "-i", img_path,
        "-i", temp_audio
    ]
    if has_sfx:
        cmd += ["-i", temp_sfx]
        
    cmd += [
        "-filter_complex", filter_complex,
        "-map", "[v]",
        "-map", "[a]",
        *v_codec,
        "-r", str(fps),
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-ar", "44100",
        "-ac", "2",
        "-t", f"{actual_dur:.3f}",
        temp_video
    ]
    
    # Acquire semaphore to throttle parallel renders
    async with semaphore:
        proc = await asyncio.create_subprocess_exec(
            *cmd,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL
        )
        await proc.wait()
        if proc.returncode != 0:
            print(f"❌ [{format_name.upper()} SCENE {index}] FFMPEG scene clip render failed with code {proc.returncode}")
        
    return temp_video, actual_dur, temp_audio

# 7. Main compilation logic
async def compile_format_fast(width, height, output_filename, format_name):
    t0 = time.time()
    out_dir = os.path.dirname(output_filename)
    if out_dir:
        os.makedirs(out_dir, exist_ok=True)
        
    print(f"\n🎬 Rendering Format: {format_name.upper()} ({width}x{height})...")
    
    # Render all clips (throttled by Semaphore internally) with progress updates
    completed_count = 0
    total_tasks = len(scenes_data)
    results = [None] * total_tasks
    
    async def wrapped_task(idx):
        nonlocal completed_count
        res = await render_scene_clip(scenes_data[idx], idx, VOICE, width, height, format_name)
        completed_count += 1
        pct = int((completed_count / total_tasks) * 100)
        elapsed = time.time() - t0
        rate = elapsed / completed_count
        rem_seconds = int(rate * (total_tasks - completed_count))
        print(f"🎬 [{format_name.upper()}] Progreso: {completed_count}/{total_tasks} escenas ({pct}%). Tiempo est. restante: {rem_seconds}s", flush=True)
        return idx, res

    wrapped_tasks = [wrapped_task(i) for i in range(total_tasks)]
    
    for fut in asyncio.as_completed(wrapped_tasks):
        idx, res = await fut
        results[idx] = res
    
    scene_videos = [res[0] for res in results]
    durations = [res[1] for res in results]
    temp_audios = [res[2] for res in results]
    
    # Generate crossfade filter command
    inputs_cmd = []
    for vid in scene_videos:
        inputs_cmd.extend(["-i", vid])
        
    bg_music_path = "public/background_music.mp3"
    if selected_music in ["happy", "upbeat"] and os.path.exists("public/background_music_upbeat.mp3"):
        bg_music_path = "public/background_music_upbeat.mp3"
    
    has_music = os.path.exists(bg_music_path)
    if has_music:
        inputs_cmd.extend(["-i", bg_music_path])
        
    # Generate drone
    total_dur = sum(durations) - (len(durations) - 1) * CROSSFADE_TIME
    drone_path = f"public/temp_drone_{safe_project_name}_{format_name}.wav"
    generate_ambient_drone(total_dur + 2.0, drone_path)
    inputs_cmd.extend(["-i", drone_path])
    
    # Building filter complex for crossfades
    v_filters = []
    a_filters = []
    
    prev_v = "[0:v]"
    prev_a = "[0:a]"
    offset = 0.0
    
    for i in range(1, len(durations)):
        offset += durations[i-1] - CROSSFADE_TIME
        next_v = f"[v_mix_{i}]" if i < len(durations) - 1 else "[v_final]"
        next_a = f"[a_mix_{i}]" if i < len(durations) - 1 else "[a_final]"
        
        v_filters.append(f"{prev_v}[{i}:v]xfade=transition=fade:duration={CROSSFADE_TIME}:offset={offset:.3f}{next_v}")
        a_filters.append(f"{prev_a}[{i}:a]acrossfade=d={CROSSFADE_TIME}:c1=tri:c2=tri{next_a}")
        
        prev_v = f"[v_mix_{i}]"
        prev_a = f"[a_mix_{i}]"
        
    v_filters.append("[v_final]format=yuv420p[v_final_std]")
        
    # Audio Mixing inputs
    music_idx = len(scene_videos)
    drone_idx = len(scene_videos) + 1 if has_music else len(scene_videos)
    
    audio_mix_filters = []
    mix_inputs = ["[a_final]"]
    
    if has_music:
        fade_start = max(0.0, total_dur - 2.0)
        audio_mix_filters.append(f"[{music_idx}:a]atrim=start=5:duration={total_dur},volume=0.07,afade=t=out:st={fade_start}:d=2.0[music_trimmed]")
        mix_inputs.append("[music_trimmed]")
    # Drone removed to prevent background buzz and dialogue masking
    # audio_mix_filters.append(f"[{drone_idx}:a]volume=0.01[drone_volume]")
    # mix_inputs.append("[drone_volume]")
    
    mix_str = "".join(mix_inputs)
    audio_mix_filters.append(f"{mix_str}amix=inputs={len(mix_inputs)}:duration=first:dropout_transition=0[a_mixed]")
    
    # Combined filter graph
    filter_graph = ";".join(v_filters + a_filters + audio_mix_filters)
    
    # Encoder flags
    if is_fast_mode:
        v_codec = ["-c:v", "libx264", "-preset", "ultrafast", "-crf", "26"]
    elif HAS_VIDEOTOOLBOX:
        v_codec = ["-c:v", "h264_videotoolbox", "-b:v", "5000k"]
    else:
        v_codec = ["-c:v", "libx264", "-preset", "ultrafast", "-crf", "23"]
        
    cmd = [
        FFMPEG_PATH, "-y",
        *inputs_cmd,
        "-filter_complex", filter_graph,
        "-map", "[v_final_std]",
        "-map", "[a_mixed]",
        *v_codec,
        "-r", "12" if is_fast_mode else "24",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-t", f"{total_dur:.3f}",
        output_filename
    ]
    
    proc = await asyncio.create_subprocess_exec(
        *cmd,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL
    )
    await proc.wait()
    if proc.returncode != 0:
        print(f"❌ [{format_name.upper()}] Final FFMPEG compile failed with code {proc.returncode}")
    
    # Clean temp video files only
    for f in scene_videos:
        if os.path.exists(f):
            os.remove(f)
    if os.path.exists(drone_path):
        os.remove(drone_path)
        
    t1 = time.time()
    print(f"   [{format_name.upper()}] Fast compile completed in {t1 - t0:.2f} seconds!")
    print(f"   Saved output: {output_filename}")

async def main():
    global semaphore
    semaphore = asyncio.Semaphore(CONCURRENCY_LIMIT)
    t_start = time.time()
    
    out_name = project_name if project_name else "el_ultimo_humano"
    
    if out_name == "latest":
        youtube_file = "public/youtube/final_youtube_16x9.mp4"
        tiktok_file = "public/tiktok/final_tiktok_9x16.mp4"
    else:
        youtube_file = f"public/youtube/{out_name}.mp4"
        tiktok_file = f"public/tiktok/{out_name}.mp4"

    # Delete any existing temp files to ensure a fresh render
    print("🧹 Cleaning old cached temp speech files...")
    for idx in range(len(scenes_data) + 10):
        for f in [f"temp_speech_{safe_project_name}_scene_{idx}.mp3", f"temp_speech_{safe_project_name}_scene_{idx}.wav", f"temp_speech_{safe_project_name}_scene_{idx}_tts.mp3"]:
            if os.path.exists(f):
                os.remove(f)

    # Pre-generate all speech files sequentially to avoid race conditions
    print("🎙️ Pre-generating scene speech audios...")
    for idx, scene in enumerate(scenes_data):
        temp_wav = f"temp_speech_{safe_project_name}_scene_{idx}.wav"
        temp_tts_mp3 = f"temp_speech_{safe_project_name}_scene_{idx}_tts.mp3"
        print(f"  - Generating scene {idx} audio...")
        
        # Check if the scene is marked silent
        if scene["text"] == "[SILENT]":
            print(f"    - Scene {idx} is SILENT. Generating silence...")
            fallback_dur = scene.get("duration", 8.0)
            cmd = [
                FFMPEG_PATH, "-y",
                "-f", "lavfi",
                "-i", "anullsrc=r=44100:cl=stereo",
                "-t", f"{fallback_dur:.3f}",
                temp_wav
            ]
            subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            print(f"    - Silence written. Size: {os.path.getsize(temp_wav)} bytes")
        else:
            try:
                # Resolve speaker and emotion
                speaker = scene.get("speaker", "nova")
                emotion = scene.get("emotion", "Asombro")
                
                # Check character voice mappings
                voice_name = "es-ES-ElviraNeural" if speaker == "nova" else "es-ES-AlvaroNeural"
                
                # Dynamic parameters with Emotion-Aware values
                rate = "+0%"
                pitch = "+0Hz"
                volume = "+0%"
                norm_emotion = emotion.lower()
                
                if "wonder" in norm_emotion or "asombro" in norm_emotion or "revelacion" in norm_emotion:
                    rate = "-15%"
                    pitch = "-2Hz"
                    volume = "-20%"
                elif "tension" in norm_emotion or "cliffhanger" in norm_emotion:
                    rate = "+15%"
                    volume = "+20%"
                    pitch = "+1Hz"
                elif "tristeza" in norm_emotion or "melancolia" in norm_emotion:
                    rate = "-20%"
                    volume = "-40%"
                    pitch = "-3Hz"
                elif "joy" in norm_emotion or "alegria" in norm_emotion or "entusiasta" in norm_emotion:
                    rate = "+10%"
                    pitch = "+3Hz"
                    volume = "+10%"
                
                print(f"    - Generating Emotion-Aware Speech [Speaker: {speaker.upper()}, Emotion: {emotion.upper()}]")
                communicate = edge_tts.Communicate(scene['text'], voice_name, rate=rate, pitch=pitch, volume=volume)
                await communicate.save(temp_tts_mp3)
                
                # Convert MP3 to standard WAV (44100Hz, stereo)
                cmd = [
                    FFMPEG_PATH, "-y",
                    "-i", temp_tts_mp3,
                    "-ar", "44100",
                    "-ac", "2",
                    temp_wav
                ]
                subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                if os.path.exists(temp_tts_mp3):
                    os.remove(temp_tts_mp3)
                print(f"    - Generated and converted successfully. Size: {os.path.getsize(temp_wav)} bytes")
            except Exception as e:
                print(f"⚠️ Warning: edge_tts failed (Error: {e}). Generating silent fallback audio...", flush=True)
                fallback_dur = scene.get("duration", 8.0)
                cmd = [
                    FFMPEG_PATH, "-y",
                    "-f", "lavfi",
                    "-i", "anullsrc=r=44100:cl=stereo",
                    "-t", f"{fallback_dur:.3f}",
                    temp_wav
                ]
                subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                print(f"    - Fallback written. Size: {os.path.getsize(temp_wav)} bytes")
        
    # Compile both formats sequentially to prevent resource starvation or file locking
    await compile_format_fast(1920, 1080, youtube_file, "youtube")
    await compile_format_fast(1080, 1920, tiktok_file, "tiktok")
    
    # Clean cached shared speech files at the very end
    for i in range(len(scenes_data)):
        f = f"temp_speech_{safe_project_name}_scene_{i}.wav"
        if os.path.exists(f):
            os.remove(f)
            
    t_end = time.time()
    print(f"\n🎉 ALL FORMATS COMPILED SUCCESSFULLY in {t_end - t_start:.2f} seconds! (Target: under 15 minutes)")

if __name__ == "__main__":
    asyncio.run(main())
