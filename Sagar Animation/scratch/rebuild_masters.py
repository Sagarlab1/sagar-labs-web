import os
import json
import shutil

def main():
    print("🔄 Rebuilding production masters and copying unique visual assets for all 10 episodes...")
    
    # Define our unique asset paths
    # We have:
    # 50 BROOM: public/assets/characters/broom/broom_variant_000.png to 049
    # 30 Flor: public/assets/characters/flor/flor_variant_000.png to 029
    # 100 Greenhouse: public/assets/greenhouse/bg_variant_000.png to 099
    
    for ep in range(1, 11):
        ep_name = f"season1_ep{ep}"
        proj_dir = f"public/projects/{ep_name}"
        master_path = f"{proj_dir}/production_master.json"
        
        if not os.path.exists(master_path):
            print(f"⚠️ Master not found for {ep_name}, skipping.")
            continue
            
        with open(master_path, "r") as f:
            master = json.load(f)
            
        # Rebuild shot list (ensure 5 shots, with 4 shots showing BROOM -> 80% presence)
        shots = master.get("shot_list", [])
        if len(shots) < 5:
            print(f"⚠️ Episode {ep_name} has only {len(shots)} shots, padding.")
            while len(shots) < 5:
                shots.append({
                    "shot_id": f"SHOT_0{len(shots)+1}",
                    "duration": "8s",
                    "video_prompt": "Placeholder",
                    "audio_design_note": "Silence"
                })
                
        for idx, shot in enumerate(shots):
            shot_id = f"SHOT_0{idx+1}"
            shot["shot_id"] = shot_id
            
            # Select background, broom, and flor variants uniquely
            bg_id = (ep - 1) * 5 + idx
            broom_id = ((ep - 1) * 4 + idx) % 50
            flor_id = ((ep - 1) * 3 + idx) % 30
            
            # Source images
            bg_src = f"public/assets/greenhouse/bg_variant_{bg_id:03d}.png"
            broom_src = f"public/assets/characters/broom/broom_variant_{broom_id:03d}.png"
            flor_src = f"public/assets/characters/flor/flor_variant_{flor_id:03d}.png"
            
            # Copy file to SHOT_0X.png
            dest_img = f"{proj_dir}/{shot_id}.png"
            
            # Layout design rules:
            # Shot 1: Background establishing overview (NOVA present, no BROOM)
            # Shot 2, 3, 4, 5: BROOM present (with Flor or NOVA) -> 80% screen presence!
            if idx == 0:
                # NOVA only
                shutil.copy(bg_src, dest_img)
                shot["video_prompt"] = (
                    f"NOVA, a glowing cyan digital light sphere with intricate golden filaments, "
                    f"floating in the {bg_src.split('/')[-1]} environment. "
                    f"Pixar style, hyperrealistic lighting, hope aesthetic."
                )
                if ep == 1:
                    shot["audio_design_note"] = "Voiceover: 'Despertando en el Gran Invernadero, la esfera cian de NOVA busca señales de vida en el silencio.'"
                else:
                    shot["audio_design_note"] = f"Voiceover: 'La esfera cian de NOVA se desplaza en silencio por la zona de {bg_src.split('/')[-1].replace('.png', '')}.'"
            elif idx % 2 == 1:
                # BROOM only (with Flor)
                shutil.copy(broom_src, dest_img)
                shot["video_prompt"] = (
                    f"BROOM, a cute child-like AI made of glowing blue-violet energy with a rounded head, "
                    f"small light hands, and large turquoise glowing eyes, looking closely at the glass-like "
                    f"petals of La Flor (ambient {flor_src.split('/')[-1]}). "
                    f"Pixar style, adorable expression."
                )
                shot["audio_design_note"] = f"Voiceover: 'BROOM, con sus ojos turquesa llenos de asombro, cuida con sus manos de luz la frágil flor.'"
            else:
                # BROOM + NOVA
                shutil.copy(flor_src, dest_img)
                shot["video_prompt"] = (
                    f"BROOM, the blue-violet child AI, and NOVA, the glowing cyan sphere with golden filaments, "
                    f"together inside the conservatory. They watch the seed pod glowing in warm amber. "
                    f"Pixar style, consistent colors."
                )
                shot["audio_design_note"] = "Voiceover: 'Juntos, el pequeño BROOM y la sabia NOVA contemplan el renacimiento de la vida biológica.'"
                
        # Save updated master
        master["shot_list"] = shots
        with open(master_path, "w") as f:
            json.dump(master, f, indent=2)
            
        print(f"✅ Rebuilt master & images for {ep_name}.")
        
    print("🎉 All episode masters and inputs successfully rebuilt!")

if __name__ == "__main__":
    main()
