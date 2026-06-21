import os
import shutil
import json
import subprocess

def main():
    print("🎬 Orchestrating Broom & Nova World Cup 30s Video...")
    
    # Define directories
    proj_dir = "public/projects/world_cup_show"
    os.makedirs(proj_dir, exist_ok=True)
    
    # Source image path
    src_image = "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/broom_nova_world_cup_1781932169006.png"
    
    if not os.path.exists(src_image):
        print(f"❌ Source image not found at: {src_image}")
        return
        
    # Copy images for the 5 shots to simulate a multi-shot camera edit with perfect continuity
    for i in range(1, 6):
        shutil.copyfile(src_image, os.path.join(proj_dir, f"SHOT_0{i}.png"))
    print("✅ Copied shot assets for continuity.")
    
    # Write custom production master for 30s video (5 scenes x 6s)
    master_data = {
        "director": {
            "selected_music": "upbeat",
            "selected_flavor": "Pixar Wonder",
            "logline": "Broom y NOVA disfrutan del mundial de fútbol en Marte con gran entusiasmo."
        },
        "shot_list": [
            {
                "shot_id": "SHOT_01",
                "duration": "6s",
                "video_prompt": "Broom y NOVA sentados en Marte viendo la pantalla de fútbol de la copa mundial, plano general, zoom lento hacia adentro, ambiente de samba alegre",
                "audio_design_note": "Broom: '¡Mira Nova! ¡El mundial empezó!' (Music: upbeat)"
            },
            {
                "shot_id": "SHOT_02",
                "duration": "6s",
                "video_prompt": "Broom sosteniendo el balón y sonriendo emocionado con su bufanda, primer plano de Broom, cámara vibrando con ritmo",
                "audio_design_note": "Broom: '¡Gool! ¡Gol de Brasil!' (Music: upbeat)"
            },
            {
                "shot_id": "SHOT_03",
                "duration": "6s",
                "video_prompt": "Nova proyectando los hologramas del partido en el aire, primer plano de Nova con luces destellando al ritmo de la samba",
                "audio_design_note": "NOVA: 'El algoritmo del juego es fascinante, Broom.' (Music: upbeat)"
            },
            {
                "shot_id": "SHOT_04",
                "duration": "6s",
                "video_prompt": "Holograma del partido de fútbol flotando sobre el suelo de Marte, plano de detalle de la pantalla interactiva",
                "audio_design_note": "Broom: '¡Vamos! ¡Falta poco para ganar!' (Music: upbeat)"
            },
            {
                "shot_id": "SHOT_05",
                "duration": "6s",
                "video_prompt": "Broom y NOVA celebrando juntos bajo el cielo estrellado de Marte, plano general con cámara rebotando y sacudiéndose con alegría de samba",
                "audio_design_note": "Broom: '¡Brasil Campeón del Universo! ¡Samba!' (Music: upbeat)"
            }
        ]
    }
    
    with open(os.path.join(proj_dir, "production_master.json"), "w") as f:
        json.dump(master_data, f, indent=2)
    print("✅ Created production_master.json.")
    
    # Run the fast compiler script
    print("🚀 Launching local fast compiler...")
    cmd = ["python3", "Sagar Animation/generate_multi_format_fast.py", "world_cup_show"]
    result = subprocess.run(cmd, capture_output=True, text=True)
    
    if result.returncode != 0:
        print("❌ Fast compiler failed:")
        print(result.stderr)
        return
        
    print("✅ Fast compiler completed successfully!")
    print(result.stdout)
    
    # Verify outputs
    yt_out = "public/youtube/world_cup_show.mp4"
    tt_out = "public/tiktok/world_cup_show.mp4"
    
    if os.path.exists(yt_out) and os.path.exists(tt_out):
        print(f"🎉 Success! Videos generated:")
        print(f"   YouTube 16:9: {yt_out} ({os.path.getsize(yt_out)} bytes)")
        print(f"   TikTok 9:16: {tt_out} ({os.path.getsize(tt_out)} bytes)")
    else:
        print("⚠️ Video files not found in output directories.")

if __name__ == "__main__":
    main()
