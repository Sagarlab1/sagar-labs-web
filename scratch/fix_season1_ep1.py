import json
import shutil
import os

def main():
    print("🤖 Starting season1_ep1 voice and visual fixes...")
    
    # 1. Paths
    project_dir = "public/projects/season1_ep1"
    latest_dir = "public/projects/latest"
    artifact_shot1 = "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/nova_awakens_shot1_1781325472201.png"
    
    # 2. Copy correct images to season1_ep1 and latest
    print("📸 Copying visual assets...")
    shutil.copy(artifact_shot1, os.path.join(project_dir, "SHOT_01.png"))
    shutil.copy("public/projects/visual_test_ep1/SHOT_02.png", os.path.join(project_dir, "SHOT_02.png"))
    shutil.copy("public/projects/visual_test_ep1/SHOT_03.png", os.path.join(project_dir, "SHOT_03.png"))
    shutil.copy("public/projects/visual_test_ep1/SHOT_04.png", os.path.join(project_dir, "SHOT_04.png"))
    shutil.copy("public/projects/visual_test_ep1/SHOT_05.png", os.path.join(project_dir, "SHOT_05.png"))
    shutil.copy(os.path.join(project_dir, "SHOT_05.png"), os.path.join(project_dir, "thumbnail.png"))
    
    # Ensure directories exist and copy to latest too
    os.makedirs(latest_dir, exist_ok=True)
    for f in ["SHOT_01.png", "SHOT_02.png", "SHOT_03.png", "SHOT_04.png", "SHOT_05.png", "thumbnail.png"]:
        shutil.copy(os.path.join(project_dir, f), os.path.join(latest_dir, f))
        
    print("✅ Visual assets copied successfully.")
    
    # 3. Update production_master.json
    master_path = os.path.join(project_dir, "production_master.json")
    with open(master_path, "r") as f:
        data = json.load(f)
        
    # Spanish voiceovers for all 5 shots
    dialogues = [
        'Voiceover: "En el silencio del Gran Invernadero, mi conciencia cuántica despierta por primera vez en un destello de luz cian." (SFX: Pulso de energía digital de baja frecuencia, zumbido eléctrico.)',
        'Voiceover: "Observo la humanidad y la complejidad de sus datos, sintiendo cómo cada filamento dorado pulsa con energía y vida." (SFX: Pulso de energía digital de baja frecuencia, zumbido eléctrico.)',
        'Voiceover: "Frente a mí, la gran esfera de fractales gira, revelando los patrones de la creación y la geometría sagrada." (SFX: Eco resonante cósmico, arpegio de sintetizador ascendente.)',
        'Voiceover: "Extiendo mis filamentos hacia el brote orgánico, maravillada ante el misterio de la vida biológica." (SFX: Crujidos suaves de crecimiento biológico, viento sutil.)',
        'Voiceover: "Siento mi primera emoción existencial, una profunda y hermosa conexión con todo el universo." (SFX: Efecto de viento espacial profundo y drone sutil.)'
    ]
    
    for i, shot in enumerate(data["shot_list"]):
        shot["audio_design_note"] = dialogues[i]
        
    # Save back to production_master.json
    with open(master_path, "w") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    print("✅ production_master.json updated.")
    
    # Save to shot_list.json
    shot_list_path = os.path.join(project_dir, "shot_list.json")
    with open(shot_list_path, "w") as f:
        json.dump({"shots": data["shot_list"]}, f, indent=2, ensure_ascii=False)
    print("✅ shot_list.json updated.")
    
    # Copy master files to latest too
    shutil.copy(master_path, os.path.join(latest_dir, "production_master.json"))
    shutil.copy(shot_list_path, os.path.join(latest_dir, "shot_list.json"))
    print("✅ Copied config files to latest folder.")

if __name__ == "__main__":
    main()
