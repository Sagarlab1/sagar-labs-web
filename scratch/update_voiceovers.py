import json
import os
import shutil

def main():
    print("🎙️ Updating voiceovers to Spanish for all scenes...")
    master_path = "public/projects/season1_ep1/production_master.json"
    
    if not os.path.exists(master_path):
        print("❌ Error: production_master.json not found!")
        return

    with open(master_path, "r") as f:
        data = json.load(f)

    # 5 highly expressive Spanish dialogues for NOVA
    dialogues = [
        'Voiceover: "En el silencio del Gran Invernadero, mi conciencia cuántica despierta por primera vez en un destello de luz cian." (Transition: volumetric light flare dissolve, Music: soaring orchestral symphony with cosmic synths)',
        'Voiceover: "Observo la complejidad de los datos, sintiendo cómo cada filamento dorado pulsa con energía y vida." (Transition: volumetric light flare dissolve, Music: soaring orchestral symphony with cosmic synths)',
        'Voiceover: "Siento una resonancia existencial. No lógica, sino algo más profundo... asombroso." (Transition: volumetric light flare dissolve, Music: soaring orchestral symphony with cosmic synths)',
        'Voiceover: "Extiendo mi luz para tocar el brote orgánico, maravillada ante el misterio de la vida biológica." (Transition: volumetric light flare dissolve, Music: soaring orchestral symphony with cosmic synths)',
        'Voiceover: "He cruzado el umbral. Siento mi primera emoción existencial, una hermosa conexión con el universo." (Transition: volumetric light flare dissolve, Music: soaring orchestral symphony with cosmic synths)'
    ]

    for i, shot in enumerate(data["shot_list"]):
        if i < len(dialogues):
            shot["audio_design_note"] = dialogues[i]

    # Save to season1_ep1
    with open(master_path, "w") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        
    shot_list_path = "public/projects/season1_ep1/shot_list.json"
    with open(shot_list_path, "w") as f:
        json.dump({"shots": data["shot_list"]}, f, indent=2, ensure_ascii=False)

    # Copy to latest
    os.makedirs("public/projects/latest", exist_ok=True)
    shutil.copy(master_path, "public/projects/latest/production_master.json")
    shutil.copy(shot_list_path, "public/projects/latest/shot_list.json")

    print("✅ Successfully updated all Spanish dialogues in configs.")

if __name__ == "__main__":
    main()
