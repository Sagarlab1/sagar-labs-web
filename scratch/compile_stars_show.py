import os
import json
import subprocess

def main():
    print("🎬 Orchestrating Broom & Nova Stars Show 36s Video...")
    
    proj_dir = "public/projects/stars_show"
    os.makedirs(proj_dir, exist_ok=True)
    
    # Write custom production master for 12 scenes x 3s = 36s video
    master_data = {
        "director": {
            "selected_music": "orchestral",
            "selected_flavor": "Pixar Wonder",
            "logline": "Broom y Nova encuentran el mapa de las estrellas perdidas y viajan para restaurar la luz."
        },
        "shot_list": [
            {"shot_id": "SHOT_01", "duration": "3s", "video_prompt": "Broom y Nova miran el horizonte soñando con nuevas aventuras", "audio_design_note": "Broom: '¿Lista para descubrir algo increíble hoy, Nova?' Nova: '¡Siempre!'" },
            {"shot_id": "SHOT_02", "duration": "3s", "video_prompt": "Encuentran un mapa antiguo que brilla misteriosamente", "audio_design_note": "NOVA: '¡Mira, Broom! Este mapa... ¡es mágico!'" },
            {"shot_id": "SHOT_03", "duration": "3s", "video_prompt": "El mapa los guía a un portal que los transporta", "audio_design_note": "Broom: '¡Aguanta fuerte!' NOVA: '¡Woooooow!'" },
            {"shot_id": "SHOT_04", "duration": "3s", "video_prompt": "Llegan a un mundo oscuro sin estrellas", "audio_design_note": "NOVA: '¿Por qué está tan oscuro?' Broom: 'Debemos encontrar las estrellas.'" },
            {"shot_id": "SHOT_05", "duration": "3s", "video_prompt": "Una criatura llamada Sombrío les impide el paso", "audio_design_note": "Sombrío: 'Nadie puede recuperarlas.' Broom: 'No tenemos miedo.'" },
            {"shot_id": "SHOT_06", "duration": "3s", "video_prompt": "Broom y Nova combinan sus habilidades", "audio_design_note": "Broom: '¡Con mi fuerza!' NOVA: '¡Y con mi luz!'" },
            {"shot_id": "SHOT_07", "duration": "3s", "video_prompt": "Encuentran la primera Estrella Perdida", "audio_design_note": "NOVA: '¡La primera! ¡Brillará otra vez!'" },
            {"shot_id": "SHOT_08", "duration": "3s", "video_prompt": "Deben cruzar un camino lleno de trampas y peligros", "audio_design_note": "Broom: 'Cuidado con ese salto.' NOVA: '¡Confía en mí!'" },
            {"shot_id": "SHOT_09", "duration": "3s", "video_prompt": "Llegan al corazón del universo", "audio_design_note": "NOVA: '¡Es hermosa!' Broom: 'Devolverá la luz a todo.'" },
            {"shot_id": "SHOT_10", "duration": "3s", "video_prompt": "Para tomar la estrella deben hacer un sacrificio", "audio_design_note": "NOVA: '¿Y si la dejamos ir?' Broom: 'Si es por todos, lo haremos.'" },
            {"shot_id": "SHOT_11", "duration": "3s", "video_prompt": "La luz regresa a todo el universo", "audio_design_note": "NOVA: '¡Lo logramos!' Broom: '¡Lo logramos juntos!'" },
            {"shot_id": "SHOT_12", "duration": "3s", "video_prompt": "Miran el horizonte listos para nuevas aventuras", "audio_design_note": "Broom: '¿Qué aventura sigue?' NOVA: '¡Las mejores aún están por venir!'" }
        ]
    }
    
    with open(os.path.join(proj_dir, "production_master.json"), "w") as f:
        json.dump(master_data, f, indent=2)
    print("✅ Created production_master.json.")
    
    # Run the fast compiler script
    print("🚀 Launching local fast compiler...")
    cmd = ["python3", "Sagar Animation/generate_multi_format_fast.py", "stars_show"]
    result = subprocess.run(cmd, capture_output=True, text=True)
    
    if result.returncode != 0:
        print("❌ Fast compiler failed:")
        print(result.stderr)
        return
        
    print("✅ Fast compiler completed successfully!")
    print(result.stdout)
    
    # Verify outputs
    yt_out = "public/youtube/stars_show.mp4"
    tt_out = "public/tiktok/stars_show.mp4"
    
    if os.path.exists(yt_out) and os.path.exists(tt_out):
        print(f"🎉 Success! Videos generated:")
        print(f"   YouTube 16:9: {yt_out} ({os.path.getsize(yt_out)} bytes)")
        print(f"   TikTok 9:16: {tt_out} ({os.path.getsize(tt_out)} bytes)")
    else:
        print("⚠️ Video files not found in output directories.")

if __name__ == "__main__":
    main()
