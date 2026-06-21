import os
import subprocess
from fastapi import FastAPI, HTTPException, Header, BackgroundTasks
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

app = FastAPI(title="Sagar Story OS - Wan2.2 Remote GPU Server")

# Ensure static outputs folder exists
STATIC_DIR = os.path.join(os.getcwd(), "static")
os.makedirs(STATIC_DIR, exist_ok=True)

# Mount static folder to serve generated video clips
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")

API_KEY = os.environ.get("REMOTE_WAN_API_KEY", "")
WAN_REPO_PATH = os.environ.get("WAN_REPO_PATH", "/app/Wan2.1")
WAN_MODEL_DIR = os.environ.get("WAN_MODEL_DIR", "/app/checkpoints")

class VideoGenerationRequest(BaseModel):
    scene_id: str
    prompt: str
    duration: float = 5.0
    aspect_ratio: str = "16:9"
    seed: int = 12345
    quality: str = "standard"

@app.get("/health")
def health():
    # Simple check for torch/cuda
    cuda_available = False
    gpu_name = "None"
    try:
        import torch
        cuda_available = torch.cuda.is_available()
        if cuda_available:
            gpu_name = torch.cuda.get_device_name(0)
    except ImportError:
        pass
    
    return {
        "status": "healthy",
        "cuda_available": cuda_available,
        "gpu_name": gpu_name,
        "provider": "wan2.2-remote"
    }

@app.get("/diagnose")
def diagnose(authorization: str = Header(None)):
    if API_KEY and authorization != f"Bearer {API_KEY}":
        raise HTTPException(status_code=401, detail="Unauthorized API Key")

    cuda_available = False
    gpu_name = "None"
    vram = "0 GB"
    try:
        import torch
        cuda_available = torch.cuda.is_available()
        if cuda_available:
            gpu_name = torch.cuda.get_device_name(0)
            vram = f"{round(torch.cuda.get_device_properties(0).total_memory / (1024**3), 2)} GB"
    except ImportError:
        pass

    wan_repo_valid = os.path.exists(WAN_REPO_PATH)
    wan_model_valid = os.path.exists(WAN_MODEL_DIR)
    generate_py_found = os.path.exists(os.path.join(WAN_REPO_PATH, "generate.py"))

    return {
        "cuda_available": cuda_available,
        "gpu_name": gpu_name,
        "vram": vram,
        "wan_repo_valid": wan_repo_valid,
        "wan_model_valid": wan_model_valid,
        "generate_py_found": generate_py_found
    }

def generate_video_task(request: VideoGenerationRequest, dest_path: str, log_path: str):
    # Command mapping to local Wan2.2 installation scripts
    args = [
        "python3", "generate.py",
        "--task", "t2v-A14B",
        "--size", "1280*720",
        "--ckpt_dir", WAN_MODEL_DIR,
        "--prompt", request.prompt,
        "--sample_steps", "30",
        "--guide_scale", "5",
        "--offload_model", "True",
        "--output_file", dest_path
    ]
    
    with open(log_path, "w") as log_file:
        log_file.write(f"[RemoteServer] Starting generation for scene {request.scene_id}...\n")
        log_file.flush()
        
        try:
            # Spawn and capture real logs strictly
            result = subprocess.run(args, cwd=WAN_REPO_PATH, check=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
            log_file.write(result.stdout)
            log_file.write(f"\n[RemoteServer] Successfully compiled clip for scene {request.scene_id}\n")
        except Exception as e:
            log_file.write(f"\n[RemoteServer] ERROR during video generation: {str(e)}\n")
            if hasattr(e, 'stdout') and e.stdout:
                log_file.write(e.stdout)
            raise e

@app.post("/generate-video")
def generate_video(request: VideoGenerationRequest, authorization: str = Header(None)):
    # Simple API Key check
    if API_KEY and authorization != f"Bearer {API_KEY}":
        raise HTTPException(status_code=401, detail="Unauthorized API Key")

    filename = f"{request.scene_id}_{request.seed}.mp4"
    dest_path = os.path.join(STATIC_DIR, filename)
    log_filename = f"log_{request.scene_id}.txt"
    log_path = os.path.join(STATIC_DIR, log_filename)

    print(f"[RemoteServer] Dispatching video request for: {request.prompt}")
    
    try:
        generate_video_task(request, dest_path, log_path)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Generation failed. Check log at /static/{log_filename}. Details: {str(e)}")

    if not os.path.exists(destPath := dest_path) or os.path.getsize(dest_path) == 0:
        raise HTTPException(status_code=500, detail=f"Video file was not generated or is empty. Check logs at /static/{log_filename}")

    # Return URL schema
    host_url = os.environ.get("SERVER_HOST", "http://localhost:8000")
    video_url = f"{host_url}/static/{filename}"

    return {
        "status": "completed",
        "video_url": video_url,
        "duration": request.duration,
        "provider": "wan2.2"
    }
