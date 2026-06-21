#!/usr/bin/env bash
# ==============================================================================
# NOVA CHARACTER MOTION ENGINE (NCME) - PIPELINE INSTALLER
# ==============================================================================
# Automatiza la instalación de ComfyUI y la conexión de LivePortrait, MimicMotion,
# MusePose, AnimateDiff y Wan Animate en entornos Linux con soporte de GPU.
# ==============================================================================

set -euo pipefail

echo "========================================="
echo "INICIANDO INSTALACIÓN DE NCME EN COMFYUI"
echo "========================================="

# 1. Clonar ComfyUI Core
if [ ! -d "ComfyUI" ]; then
    echo "[NCME] Clonando repositorio de ComfyUI..."
    git clone https://github.com/comfyanonymous/ComfyUI.git
fi
cd ComfyUI

# 2. Configurar entorno virtual e instalar PyTorch con CUDA
echo "[NCME] Creando entorno virtual de Python..."
python3 -m venv venv
source venv/bin/activate

echo "[NCME] Instalando dependencias base (PyTorch + CUDA 12.1)..."
pip install --upgrade pip
pip install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu121
pip install -r requirements.txt
pip install huggingface_hub

# 3. Descarga e Instalación de Nodos Personalizados (Custom Nodes)
echo "[NCME] Instalando Nodos Personalizados..."
cd custom_nodes

# LivePortrait
if [ ! -d "ComfyUI-LivePortraitKJ" ]; then
    git clone https://github.com/Kijai/ComfyUI-LivePortraitKJ.git
    pip install -r ComfyUI-LivePortraitKJ/requirements.txt
fi

# MimicMotion
if [ ! -d "ComfyUI-MimicMotion" ]; then
    git clone https://github.com/Kijai/ComfyUI-MimicMotion.git
    pip install -r ComfyUI-MimicMotion/requirements.txt
fi

# MusePose
if [ ! -d "MusePose" ]; then
    git clone https://github.com/TencentGameMate/MusePose.git
    pip install -r MusePose/requirements.txt
fi

# AnimateDiff
if [ ! -d "ComfyUI-AnimateDiff-Evolved" ]; then
    git clone https://github.com/Kosinkadink/ComfyUI-AnimateDiff-Evolved.git
fi

# WanVideo Wrapper (Wan Animate)
if [ ! -d "ComfyUI-WanVideoWrapper" ]; then
    git clone https://github.com/kijai/ComfyUI-WanVideoWrapper.git
    pip install -r ComfyUI-WanVideoWrapper/requirements.txt
fi

cd ..

# 4. Descarga de Pesos de Modelos (Checkpoints)
echo "[NCME] Descargando pesos de modelos desde Hugging Face..."

# LivePortrait
mkdir -p models/liveportrait
huggingface-cli download Kwai-VGI/LivePortrait --local-dir models/liveportrait --exclude "*.git*"

# MimicMotion
mkdir -p models/mimicmotion
huggingface-cli download Tencent/MimicMotion --local-dir models/mimicmotion --exclude "*.git*"

# MusePose
mkdir -p models/musepose
huggingface-cli download TencentGameMate/MusePose --local-dir models/musepose --exclude "*.git*"

# AnimateDiff Motion Module
mkdir -p models/animate_diff
if [ ! -f "models/animate_diff/mm_sd_v15_v2.ckpt" ]; then
    echo "[NCME] Descargando módulo de movimiento de AnimateDiff..."
    wget -O models/animate_diff/mm_sd_v15_v2.ckpt https://huggingface.co/guoyww/AnimateDiff/resolve/main/mm_sd_v15_v2.ckpt
fi

# Wan 2.1 I2V Model (1.3B para pruebas rápidas / 14B para producción)
mkdir -p models/diffusion_models/Wan2.1-I2V-14B-480P
huggingface-cli download Wan-Video/Wan2.1-I2V-14B-480P --local-dir models/diffusion_models/Wan2.1-I2V-14B-480P --exclude "*.git*"

echo "========================================="
echo "INSTALACIÓN DEL PIPELINE NCME COMPLETADA"
echo "Para arrancar: source venv/bin/activate && python3 main.py --listen 0.0.0.0"
echo "========================================="
