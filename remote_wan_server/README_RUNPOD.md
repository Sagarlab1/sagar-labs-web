# Deploying RemoteWanServer on RunPod / Vast.ai

This manual details how to host the Wan2.2 remote generation node on a cloud GPU instance.

## RunPod / Vast.ai Template Settings
- **Base Image**: `pytorch/pytorch:2.2.2-cuda12.1-cudnn8-runtime` (or use the built Docker image `sagar-labs/remote-wan-server:latest`).
- **Exposed Port**: `8000` (FastAPI).
- **Environment Variables**:
  - `REMOTE_WAN_API_KEY`: Set a secure secret key.
  - `WAN_REPO_PATH`: `/workspace/Wan2.2`
  - `WAN_MODEL_DIR`: `/workspace/models/Wan2.2-T2V-A14B`
  - `SERVER_HOST`: Your exposed Pod public HTTP domain.

## Mounting Model Volumes
To avoid downloading model checkpoints on every container boot, mount a network volume at `/workspace/models` and download the Wan2.2 weights there.

### Downloading Weights
Within the Pod terminal, download the Hugging Face weights:
```bash
pip install huggingface_hub
huggingface-cli download Wan-Video/Wan2.1-T2V-14B --local-dir /workspace/models/Wan2.2-T2V-A14B
```

## Clone the Repository
Inside `/workspace`, clone the Wan2.2 repository:
```bash
git clone https://github.com/Wan-Video/Wan2.1.git /workspace/Wan2.2
```

## Running the Container
Start the container using the startup script:
```bash
chmod +x startup.sh
./startup.sh
```

## Verification Checks

### 1. Health Ping
```bash
curl -X GET "https://your-pod-ip-8000.proxy.runpod.net/health"
```

### 2. Diagnosis Endpoint
```bash
curl -X GET "https://your-pod-ip-8000.proxy.runpod.net/diagnose" \
  -H "Authorization: Bearer your_secure_api_key_here"
```

### 3. Generate Video
```bash
curl -X POST "https://your-pod-ip-8000.proxy.runpod.net/generate-video" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your_secure_api_key_here" \
  -d '{
    "scene_id": "SHOT_01",
    "prompt": "NOVA, glowing AI entity, awakening in a cosmic digital library, cinematic lighting, slow camera push in",
    "duration": 5.0,
    "aspect_ratio": "16:9",
    "seed": 12345,
    "quality": "standard"
  }'
```
