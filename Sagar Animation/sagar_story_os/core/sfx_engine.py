import os
import sys
import wave
import struct
import math
import random

def synthesize_sfx(sfx_type, duration=2.0, filename="temp_sfx.wav"):
    """
    Synthesizes custom sound effects locally on-the-fly using mathematical oscillators.
    - sfx_type: "wind" (wind noise), "beeps" (sci-fi tech), "thunder" (rumbling crash), "whoosh" (frequency sweep)
    """
    sample_rate = 44100
    num_samples = int(duration * sample_rate)
    
    wav_file = wave.open(filename, "w")
    wav_file.setparams((1, 2, sample_rate, num_samples, "NONE", "not compressed"))
    
    if sfx_type == "wind":
        # Disabled / Muted to prevent background buzz and dialogue masking
        wav_file.writeframes(b'\x00' * (num_samples * 2))
        wav_file.close()
        return filename
        
    for i in range(num_samples):
        t = float(i) / sample_rate
        val = 0.0
            
        if sfx_type == "beeps":
            # Intermittent high frequency sine beeps
            if int(t * 5) % 2 == 0:
                freq = 880 if (int(t * 5) % 4 == 0) else 1200
                val = 0.1 * math.sin(2 * math.pi * freq * t)
            else:
                val = 0.0
                
        elif sfx_type == "thunder":
            # Low frequency rumbling noise with decay
            rumble = 0.6 * math.sin(2 * math.pi * 35 * t) + 0.3 * math.sin(2 * math.pi * 70 * t)
            decay = math.exp(-2.0 * t) # Quick decay
            val = rumble * decay * 0.3
            
        elif sfx_type == "whoosh":
            # Rapid pitch sweep (whoosh transition)
            freq_start = 150
            freq_end = 800
            # Exponential sweep
            current_freq = freq_start + (freq_end - freq_start) * (t / duration)
            val = 0.2 * math.sin(2 * math.pi * current_freq * t)
            # Volume envelope (fade in and out)
            env = math.sin(math.pi * (t / duration))
            val = val * env
            
        # Limit signal amplitude
        val = max(-1.0, min(1.0, val))
        sample = int(val * 32767)
        wav_file.writeframes(struct.pack('h', sample))
        
    wav_file.close()
    return filename

def get_contextual_sfx(prompt, duration=2.0, out_filename="scene_sfx.wav"):
    """
    Scans the prompt text for keywords and generates a matching contextual sound effect.
    """
    prompt_lower = prompt.lower()
    
    if any(k in prompt_lower for k in ["portal", "espacio", "space", "estrellas", "stars", "horizonte"]):
        # Default space wind is muted/silenced to prevent static hum
        return synthesize_sfx("wind", duration, out_filename)
    elif any(k in prompt_lower for k in ["sombrío", "desafío", "peligro", "enemy", "combaten", "storm"]):
        print(f"  - [SFX Engine] Synthesizing Thunder/Danger SFX for prompt: '{prompt[:30]}...'")
        return synthesize_sfx("thunder", duration, out_filename)
    elif any(k in prompt_lower for k in ["holograma", "mapa", "tecnología", "pantalla", "decisión"]):
        print(f"  - [SFX Engine] Synthesizing Computer Beeps SFX for prompt: '{prompt[:30]}...'")
        return synthesize_sfx("beeps", duration, out_filename)
    elif any(k in prompt_lower for k in ["salto", "correr", "despegue", "jump", "portal"]):
        print(f"  - [SFX Engine] Synthesizing Whoosh Transition SFX for prompt: '{prompt[:30]}...'")
        return synthesize_sfx("whoosh", duration, out_filename)
    
    # Return silence by default
    return synthesize_sfx("wind", duration, out_filename)

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python3 sfx_engine.py <prompt> <duration> [out_filename]")
        sys.exit(1)
    prompt_text = sys.argv[1]
    dur = float(sys.argv[2])
    fname = sys.argv[3] if len(sys.argv) > 3 else "scene_sfx.wav"
    get_contextual_sfx(prompt_text, dur, fname)
