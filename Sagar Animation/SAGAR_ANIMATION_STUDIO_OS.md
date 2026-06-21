# SAGAR ANIMATION STUDIO OS
## Arquitectura de Software y Estrategia de Optimización Cinematográfica

### 1. Introducción al Framework
**Sagar Animation Studio OS** es una arquitectura cinematográfica automatizada y multiagente basada en el modelo **Gemini 2.5**. A diferencia de los pipelines de renderizado tradicionales o scripts simples de un solo paso, este framework divide las responsabilidades de preproducción, dirección fotográfica, guion, y posproducción en agentes virtuales inteligentes que colaboran de manera iterativa.

### 2. Estructura de Agentes (Rol & Propósito)

| Agente | Rol Técnico | Descripción y Salida |
| :--- | :--- | :--- |
| **Director** | Orquestador Creativo | Establece conflicto, Flavor (Épico, Emotivo) y tono musical. |
| **Guionista** | Escritura de Screenplay | Redacta diálogos y la voz en off ajustada al ritmo visual. |
| **DOP** | Dirección de Fotografía | Determina lentes, paleta Hex e iluminación por escena. |
| **Editor** | Montaje y Efectos | Detalla ritmos, transiciones y estructura los prompts. |
| **Crítico** | Control de Calidad (QC) | Panel de evaluación. Rechaza automáticamente si la calificación es menor a 95. |

### 3. Consolidación de Peticiones (Optimización de Costos)
Inicialmente, el sistema realizaba 6 llamadas secuenciales al LLM para completar la fase de preproducción. Para lograr un pipeline eficiente, hemos consolidado estas etapas en una única petición estructurada en formato JSON. Esto reduce el costo de tokens en aproximadamente un 80% y garantiza que no haya discrepancias de continuidad visual entre los distintos agentes.

---

### 4. Pipeline del Compilador Paralelo (`generate_multi_format_fast.py`)
La compilación y renderizado físico de los videos se ejecuta de forma asíncrona mediante un script en Python que encapsula llamadas directas a **FFmpeg**:

#### A. Síntesis de Voz Asíncrona (`edge_tts`)
Genera la narración de audio para las 9 escenas en paralelo. Cuenta con un manejador de excepciones que, ante fallos de conexión o cuotas excedidas en el servidor remoto de voz en off, genera automáticamente un archivo de audio silencioso calibrado con la duración exacta requerida para evitar la interrupción del renderizado.

#### B. Optimización de Espacio de Color (QuickTime & Safari)
Los renders tradicionales a veces codifican en perfiles de imagen completa (*full-range*) no estandarizados, lo que produce fallos de reproducción (pantalla negra o error 404) en macOS, Safari e iOS. Hemos forzado el perfil `format=yuv420p` en los filtros de entrada y codificado en H.264 para garantizar compatibilidad nativa instantánea en todo el ecosistema Apple.

##### Ejemplo del comando de codificación unificado:
```bash
ffmpeg -y -framerate 12 -loop 1 -i scene_01.png -i voice_01.mp3 \
-filter_complex "[0:v]scale=w=1920:h=1080,format=yuv420p[v]" \
-map "[v]" -map 1:a -c:v h264_videotoolbox -pix_fmt yuv420p \
-c:a aac -t 13.300 output.mp4
```

---

### 5. Estrategia para Escalar a Nivel Pixar / Disney
Para transformar este generador en un competidor de nivel Hollywood, se propone integrar las siguientes tecnologías en las próximas iteraciones del Sagar Animation Studio OS:

1. **Modelos de Consistencia Visual (Seeds):** Controlar los parámetros de semilla (*seed*) de generación de imágenes para que el protagonista y los entornos mantengan coherencia exacta a lo largo de las 9 tomas.
2. **Video de Alta Fidelidad (Google Veo / Runway Gen-3):** Reemplazar las transiciones de zoom 2D tradicionales con simulaciones de física tridimensional reales generadas en la nube mediante APIs cinematográficas de video.
3. **Mezcla de Audio Espacial:** Utilizar filtros de paneo acústico 3D en FFmpeg para mover los efectos de sonido siguiendo el movimiento de cámara determinado por el agente DOP en el archivo máster.
