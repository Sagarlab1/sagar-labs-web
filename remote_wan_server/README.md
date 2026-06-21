# Wan2.2 Remote GPU Server

This is the FastAPI backend to host Wan2.2 on remote GPU services like RunPod, Vast.ai, or Lambda.

## Deploying on GPU Pods (RunPod / Vast.ai)

1. Launch a Pod with an **Nvidia GPU** (e.g. RTX 4090, A100, H100) running PyTorch container image.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Expose Port `8000` on the Pod network settings.
4. Run the API Server:
   ```bash
   export REMOTE_WAN_API_KEY="your_secure_auth_token"
   export WAN_REPO_PATH="/path/to/Wan2.1"
   export WAN_MODEL_DIR="/path/to/checkpoints"
   export SERVER_HOST="https://your-exposed-pod-domain.com"
   uvicorn app:app --host 0.0.0.0 --port 8000
   ```

## Example Curl Request
```bash
curl -X POST "http://localhost:8000/generate-video" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your_secure_auth_token" \
  -d '{
    "scene_id": "SHOT_01",
    "prompt": "NOVA, glowing AI entity, awakening in a cosmic digital library, cinematic lighting, slow camera push in",
    "duration": 5.0,
    "aspect_ratio": "16:9",
    "seed": 12345,
    "quality": "standard"
  }'
```
