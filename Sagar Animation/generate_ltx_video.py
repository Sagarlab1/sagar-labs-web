#!/usr/bin/env python3
import os
import requests
import json

print("================================================================")
print("       🎥  SAGAR STUDIO - LTX-VIDEO OPEN SOURCE PIPELINE  🎥    ")
print("================================================================\n")

# Para usar la API de Hugging Face sin límites, puedes añadir tu token en el .env
# HF_TOKEN=tu_token_de_huggingface_aqui
hf_token = os.getenv("HF_TOKEN", "")

# Usamos la API del modelo LTX-Video en Hugging Face Spaces
API_URL = "https://api-inference.huggingface.co/models/Lightricks/LTX-Video"
headers = {"Authorization": f"Bearer {hf_token}"} if hf_token else {}

def animate_image(image_path, prompt, output_video_path):
    print(f"🎬 Animando imagen: {image_path}")
    print(f"Prompt de movimiento: '{prompt}'")
    
    if not os.path.exists(image_path):
        print(f"❌ Error: No se encontró la imagen {image_path}")
        return

    # Si no hay token de Hugging Face, el script explicará cómo usar Hugging Face Spaces gratis en la web
    if not hf_token:
        print("\n💡 [Modo Demo - Sin Token de Hugging Face]")
        print("Para generar el video de forma automática desde la terminal, añade 'HF_TOKEN=tu_token' en el archivo .env")
        print("O mejor aún, puedes hacerlo GRATIS y de forma visual en la web de Hugging Face:")
        print("👉 Entra en: https://huggingface.co/spaces/Lightricks/LTX-Video")
        print(f"1. Sube tu imagen: {os.path.abspath(image_path)}")
        print(f"2. Escribe el prompt: '{prompt}'")
        print("3. Haz clic en 'Generate' y descarga el archivo .mp4 resultante.")
        return

    # Payload para la API
    try:
        with open(image_path, "rb") as f:
            data = f.read()
            
        print("⏳ Enviando imagen a los servidores de Hugging Face (esto puede tardar unos 30-60 segundos)...")
        response = requests.post(API_URL, headers=headers, data=data)
        
        if response.status_code == 200:
            with open(output_video_path, "wb") as out_f:
                out_f.write(response.content)
            print(f"🎉 ¡Video animado creado con éxito y guardado en: {output_video_path}")
        else:
            print(f"❌ Error en la API de Hugging Face (Status Code {response.status_code}):")
            print(response.text)
    except Exception as e:
        print(f"❌ Error en la conexión: {e}")

if __name__ == "__main__":
    # Ejemplo con la primera escena
    animate_image(
        image_path="public/ai_searching.png",
        prompt="Slow cinematic tracking shot forward into the supercomputer cathedral, glowing particles swirling in 3D space, Unreal Engine 5 render, cinematic lighting",
        output_video_path="public/ai_searching_animated.mp4"
    )
