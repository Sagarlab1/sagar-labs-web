# Sagar Story OS v1: Private Alpha Checklist

This document details the features ready for the private Alpha demonstration, as well as the remaining integration steps.

## Ready & Fully Functional (Ya Funciona)

- [x] **Orquestador Hermes Core (Gemini 2.5)**: Planifica y genera guiones, planos, y bibles cinematográficos estructurados.
- [x] **Character Engine & Universe Engine**: Mantienen la coherencia de personajes (NOVA) e historia a través de una base de datos local SQLite.
- [x] **Render Pipeline en Paralelo (FFmpeg)**: Compila pistas de voz (edge_tts) y renders simulados a alta velocidad (menos de 1 minuto).
- [x] **Dashboard Web en Tiempo Real (Next.js/React + SSE)**: Panel interactivo que muestra logs de consola línea por línea y el progreso del pipeline.
- [x] **Project History (Historial)**: Permite consultar ejecuciones anteriores directamente en el panel lateral.
- [x] **Guardado con Timestamp**: Cada proyecto se guarda en una ruta única (`public/projects/proj_{timestamp}/`), previniendo colisiones de archivos.
- [x] **Duplicación de Proyectos (Duplicate)**: Copia instantánea de activos y configuraciones de producción para experimentación.
- [x] **Regeneración de Escenas (Regenerate Scene)**: Re-renderiza planos específicos y reconstruye el video final en caliente.
- [x] **Exportación Demo Pack (Export ZIP)**: Generación y descarga directa de un archivo ZIP conteniendo:
  - `final_youtube_16x9.mp4`
  - `final_tiktok_9x16.mp4`
  - `thumbnail.png`
  - `production_master.json`
  - `shot_list.json`
- [x] **Character Bible de NOVA**: Visualización interactiva en tarjeta cyber-style.
- [x] **Badges de Proveedores & Banners de Alerta**: Estado claro de renderizado (Native, Wan Mock, Remote Wan, Wan Real) y advertencias sobre simulación frente a GPU real.
- [x] **Story Quality Engine v1**: Evaluación automática de guiones en 7 dimensiones críticas, con reglas de auto-regeneración (umbral < 85) y reporte de revisión (umbral < 70). Genera archivo de reporte `story_quality_report.json` visible en el dashboard.
- [x] **Audience Intelligence Engine v1**: Colecta métricas de visualización (YouTube, TikTok, Instagram) y calcula scores acumulados de Engagement, Retención, Viralidad y Resonancia Emocional. Genera reporte `audience_report.json` y cierra el bucle de retroalimentación narrativa inyectando recomendaciones de audiencia directamente en Hermes Core.


## Pending Integration & Environment Specifics (Lo que Falta)

- [ ] **Despliegue de Servidor GPU Remoto**: RemoteWanProvider está listo y testeado, requiere levantar la imagen Docker provista en un pod NVIDIA (RunPod/Vast.ai) y apuntar `REMOTE_WAN_URL` en el archivo `.env`.
- [ ] **Ejecución Local CUDA**: WanCliProvider requiere una GPU local compatible con CUDA (24GB+ VRAM) y la instalación manual del repositorio Wan2.2.
