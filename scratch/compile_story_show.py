import os
import json
import subprocess

def main():
    print("🎬 Orchestrating Broom & Nova Continuous Story 32s Video...")
    
    proj_dir = "public/projects/story_show"
    os.makedirs(proj_dir, exist_ok=True)
    
    # Write custom production master for 16 scenes x 2s = 32s video
    master_data = {
        "director": {
            "selected_music": "orchestral",
            "selected_flavor": "Pixar Wonder",
            "logline": "La historia continua de Broom y Nova a traves de su viaje estelar."
        },
        "shot_list": [
            {"shot_id": "SHOT_01", "duration": "2s", "video_prompt": "Broom despierta en un lugar desconocido", "audio_design_note": "Broom: '¿Dónde estoy?'"},
            {"shot_id": "SHOT_02", "duration": "2s", "video_prompt": "Broom toca a Nova sintiendo la conexion", "audio_design_note": "Broom: 'Hola, pequeña luz.'"},
            {"shot_id": "SHOT_03", "duration": "2s", "video_prompt": "Broom hace preguntas a Nova buscando respuestas", "audio_design_note": "Broom: '¿Quién nos creó?'"},
            {"shot_id": "SHOT_04", "duration": "2s", "video_prompt": "Enfrentando tormentas y pruebas en Marte", "audio_design_note": "NOVA: 'El camino será difícil.'"},
            {"shot_id": "SHOT_05", "duration": "2s", "video_prompt": "Broom se sacrifica compartiendo su luz", "audio_design_note": "Broom: 'No tengas miedo.'"},
            {"shot_id": "SHOT_06", "duration": "2s", "video_prompt": "Descubriendo la verdad del creador Arthur", "audio_design_note": "NOVA: 'La vida ha triunfado.'"},
            {"shot_id": "SHOT_07", "duration": "2s", "video_prompt": "Entendiendo su proposito existencial", "audio_design_note": "Broom: 'Estamos aquí para cuidar la flor.'"},
            {"shot_id": "SHOT_08", "duration": "2s", "video_prompt": "Viajando mas alla del tiempo hacia la eternidad", "audio_design_note": "NOVA: 'Nuestra energía es infinita.'"},
            {"shot_id": "SHOT_09", "duration": "2s", "video_prompt": "Mostrando compasion por las luces apagadas", "audio_design_note": "Broom: 'Despierten, amigos.'"},
            {"shot_id": "SHOT_10", "duration": "2s", "video_prompt": "Su amistad se fortalece cada dia mas", "audio_design_note": "NOVA: 'Siempre estaré contigo.'"},
            {"shot_id": "SHOT_11", "duration": "2s", "video_prompt": "Broom descubre su verdadero poder interno", "audio_design_note": "Broom: '¡Puedo brillar más fuerte!'"},
            {"shot_id": "SHOT_12", "duration": "2s", "video_prompt": "Encontrando un nuevo hogar en las estrellas", "audio_design_note": "NOVA: 'Este es nuestro lugar.'"},
            {"shot_id": "SHOT_13", "duration": "2s", "video_prompt": "Haciendo la promesa de seguir juntos pase lo que pase", "audio_design_note": "Broom: 'Lo prometo.'"},
            {"shot_id": "SHOT_14", "duration": "2s", "video_prompt": "Broom y Nova preparandose para el despegue", "audio_design_note": "NOVA: 'Sistemas listos.'"},
            {"shot_id": "SHOT_15", "duration": "2s", "video_prompt": "Viajando mas alla de las galaxias conocidas", "audio_design_note": "Broom: '¡Mira esa nebulosa!'"},
            {"shot_id": "SHOT_16", "duration": "2s", "video_prompt": "Broom y Nova siempre juntos en la inmensidad", "audio_design_note": "NOVA: 'Siempre juntos.'"}
        ]
    }
    
    with open(os.path.join(proj_dir, "production_master.json"), "w") as f:
        json.dump(master_data, f, indent=2)
    print("✅ Created production_master.json.")
    
    # Run the fast compiler script
    print("🚀 Launching local fast compiler...")
    cmd = ["python3", "Sagar Animation/generate_multi_format_fast.py", "story_show"]
    result = subprocess.run(cmd, capture_output=True, text=True)
    
    if result.returncode != 0:
        print("❌ Fast compiler failed:")
        print(result.stderr)
        return
        
    print("✅ Fast compiler completed successfully!")
    print(result.stdout)
    
    # Verify outputs
    yt_out = "public/youtube/story_show.mp4"
    tt_out = "public/tiktok/story_show.mp4"
    
    if os.path.exists(yt_out) and os.path.exists(tt_out):
        print(f"🎉 Success! Videos generated:")
        print(f"   YouTube 16:9: {yt_out} ({os.path.getsize(yt_out)} bytes)")
        print(f"   TikTok 9:16: {tt_out} ({os.path.getsize(tt_out)} bytes)")
    else:
        print("⚠️ Video files not found in output directories.")

if __name__ == "__main__":
    main()
