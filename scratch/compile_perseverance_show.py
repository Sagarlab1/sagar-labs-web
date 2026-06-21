import os
import json
import subprocess

def main():
    print("🎬 Orchestrating Broom & Nova Perseverance 2-Minute Video...")
    
    proj_dir = "public/projects/perseverance_show"
    os.makedirs(proj_dir, exist_ok=True)
    
    # Write custom production master for 12 scenes x 10s = 120s (2 minutes)
    master_data = {
        "director": {
            "selected_music": "upbeat",
            "selected_flavor": "Pixar Wonder",
            "logline": "Broom y Nova viajan a traves del tiempo para descubrir la perseverancia humana."
        },
        "shot_list": [
            {"shot_id": "SHOT_01", "duration": "10s", "video_prompt": "Broom y Nova observan la Tierra desde el futuro, plano general", "audio_design_note": "Broom: '¿Qué hace tan especial a los humanos?' Nova: 'Su perseverancia. ¡Vamos a descubrirlo!'" },
            {"shot_id": "SHOT_02", "duration": "10s", "video_prompt": "Presencian humanos antiguos moviendo una gran roca, plano medio", "audio_design_note": "Nova: 'Es enorme... ¿cómo lo lograrán?' Broom: 'Con unión y sin rendirse.'" },
            {"shot_id": "SHOT_03", "duration": "10s", "video_prompt": "Humanos se ayudan mutuamente a levantarse bajo la tormenta, plano general", "audio_design_note": "Broom: 'Caer es parte del camino.' Nova: '¡Pero levantarse es lo que los hace increíbles!'" },
            {"shot_id": "SHOT_04", "duration": "10s", "video_prompt": "Descubren la invencion de la lampara y la imprenta, plano panoramico", "audio_design_note": "Nova: '¡Qué brillante!' Broom: 'Cada idea nació de no rendirse.'" },
            {"shot_id": "SHOT_05", "duration": "10s", "video_prompt": "Alpinistas desafiando cumbres congeladas, plano americano", "audio_design_note": "Broom: 'No importan los obstáculos...' Nova: '¡Su determinación los lleva más allá!'" },
            {"shot_id": "SHOT_06", "duration": "10s", "video_prompt": "Humanos se apoyan en una ciudad en reconstruccion, plano medio", "audio_design_note": "Broom: 'Juntos somos más fuertes.' Nova: 'La esperanza los guía.'" },
            {"shot_id": "SHOT_07", "duration": "10s", "video_prompt": "Astronautas mirando las estrellas y el espacio, primer plano", "audio_design_note": "Nova: '¡Llegaron al espacio!' Broom: 'Porque un sueño también es perseverancia.'" },
            {"shot_id": "SHOT_08", "duration": "10s", "video_prompt": "Ciudad ecologica del futuro sostenible, plano general", "audio_design_note": "Broom: 'Perseverar también es cuidar.' Nova: 'Por nosotros, por el futuro.'" },
            {"shot_id": "SHOT_09", "duration": "10s", "video_prompt": "Mural con retratos de cientificos e inventores de la historia, plano general", "audio_design_note": "Nova: 'Cada uno dejó su luz.' Broom: 'Y su ejemplo inspira a otros.'" },
            {"shot_id": "SHOT_10", "duration": "10s", "video_prompt": "Broom y Nova sosteniendo una estrella brillante, plano medio", "audio_design_note": "Broom: 'Nunca rendirse transforma el mundo.' Nova: 'Esa luz vive en cada corazón humano.'" },
            {"shot_id": "SHOT_11", "duration": "10s", "video_prompt": "Humanos caminando hacia una metropolis brillante del futuro, plano panoramico", "audio_design_note": "Nova: 'El futuro es brillante.' Broom: 'Porque nunca dejan de intentar.'" },
            {"shot_id": "SHOT_12", "duration": "10s", "video_prompt": "Broom y Nova mirando el horizonte, listos para mas viajes, plano general", "audio_design_note": "Broom: 'Sigamos inspirando y aprendiendo.' Nova: 'Siempre juntos, siempre adelante.'" }
        ]
    }
    
    with open(os.path.join(proj_dir, "production_master.json"), "w") as f:
        json.dump(master_data, f, indent=2)
    print("✅ Created production_master.json.")
    
    # Run the fast compiler script with --voice flag to use ElviraNeural
    print("🚀 Launching local fast compiler...")
    cmd = ["python3", "Sagar Animation/generate_multi_format_fast.py", "perseverance_show", "--voice", "es-ES-ElviraNeural"]
    result = subprocess.run(cmd, capture_output=True, text=True)
    
    if result.returncode != 0:
        print("❌ Fast compiler failed:")
        print(result.stderr)
        return
        
    print("✅ Fast compiler completed successfully!")
    print(result.stdout)
    
    # Verify outputs
    yt_out = "public/youtube/perseverance_show.mp4"
    tt_out = "public/tiktok/perseverance_show.mp4"
    
    if os.path.exists(yt_out) and os.path.exists(tt_out):
        print(f"🎉 Success! Videos generated:")
        print(f"   YouTube 16:9: {yt_out} ({os.path.getsize(yt_out)} bytes)")
        print(f"   TikTok 9:16: {tt_out} ({os.path.getsize(tt_out)} bytes)")
    else:
        print("⚠️ Video files not found in output directories.")

if __name__ == "__main__":
    main()
