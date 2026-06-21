#!/bin/bash
set -e

echo "========================================="
echo "🚀 REMOTE WAN SERVER STARTUP BOOTSTRAP 🚀"
echo "========================================="

# 1. Verify nvidia-smi status
echo "Checking NVIDIA GPU driver installation..."
if command -v nvidia-smi &> /dev/null; then
    nvidia-smi
else
    echo "⚠️ WARNING: nvidia-smi utility was not found. Continuing without verification."
fi

# 2. Verify Python version
echo "Checking Python installation..."
python3 --version

# 3. Verify PyTorch CUDA integration
echo "Checking PyTorch CUDA availability..."
python3 -c "
import torch
print('PyTorch Version:', torch.__version__)
print('CUDA Available:', torch.cuda.is_available())
if torch.cuda.is_available():
    print('Device Name:', torch.cuda.get_device_name(0))
"

# 4. Install python dependencies
echo "Installing pip requirements..."
pip install -r requirements.txt

# 5. Verify Wan2.2 clone generate.py script presence
WAN_REPO_PATH=${WAN_REPO_PATH:-"/workspace/Wan2.2"}
echo "Verifying Wan2.2 repository at ${WAN_REPO_PATH}..."
if [ -f "${WAN_REPO_PATH}/generate.py" ]; then
    echo "✅ generate.py found."
else
    echo "⚠️ WARNING: generate.py not found at ${WAN_REPO_PATH}. Make sure repository is cloned."
fi

# 6. Start FastAPI application server
echo "Booting FastAPI server with Uvicorn..."
exec uvicorn app:app --host 0.0.0.0 --port 8000
