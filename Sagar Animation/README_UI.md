# Sagar Story OS - Web Dashboard

This workspace comes equipped with a modern, rich web dashboard allowing you to orchestrate and compile movies without using the terminal command CLI.

## How to Run the Dashboard

1. Make sure you have your API key set up in the `.env` file:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
2. Start the development server (runs full-stack Express backend with hot-reloading Vite middleware):
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000/` in your browser.
4. Scroll to the **AI Movie Factory Dashboard** section.

## Features & Controls (Private Alpha v1)

1. **Movie Concept Input**: Write your prompt story idea in the input field.
2. **Cinematic Preset Selector**: Choose from style directions like *Pixar Wonder*, *AI Awakening*, *Interstellar Journey*, etc.
3. **GPU Provider Selector**: Choose:
   - **Native**: Parallel local compilation (FFmpeg fallback).
   - **Remote GPU**: Connects to remote FastAPI RunPod/Vast.ai GPU server.
   - **ComfyUI Provider API**: Runs customized visual workflows.
4. **Output Format**: Render landscape YouTube format (16:9), vertical TikTok format (9:16), or both simultaneously.
5. **Console Log Viewer**: Displays real-time CLI terminal stdout logs line-by-line using Server-Sent Events (SSE).
6. **Timeline Steps Indicator**: Highlights the current active step in the compilation pipeline.
7. **NOVA Character Bible**: Displays details for NOVA (appearance, voice, personality, objectives, evolution) on a glowing dashboard card.
8. **Private Alpha Project History**: Track, select, and view past runs stored in unique folders with timestamps.
9. **Duplicate Project**: Copy a project directory's assets and configs to a new timestamped project with one click.
10. **Regenerate Scene**: Re-run frame generation and video compilation for a single shot.
11. **Export Demo Pack ZIP**: Generate and download a single ZIP package containing `final_youtube_16x9.mp4`, `final_tiktok_9x16.mp4`, `thumbnail.png`, `production_master.json`, and `shot_list.json`.
12. **Provider Status Badges & Notice Banner**: Clear visual indication if the system is running Native, Wan Mock, Remote Wan or Wan Real.
13. **Story Quality Engine v1 Evaluation**: Analyzes story scripts on 7 creative parameters. It outputs `story_quality_report.json` and renders an score card with a visual badge (`Approved` / `Regenerated` / `Needs Review`) based on automatic quality threshold rules (auto-regeneration under 85 score, and flagging under 70).
14. **Audience Intelligence Engine v1 Cockpit**: A simple, unified widget at the bottom of the dashboard showcasing top performing universes, characters, stories, and emotions, alongside a simulated metrics importer for YouTube, TikTok, and Instagram, giving creators a direct way to feed closed-loop analytics parameters back into Hermes Core.



