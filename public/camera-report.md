# Sagar Animation - Cinematic Camera Catalog V1
This document catalogs the 9 standard cinematic camera movements used for character-specific shots.

## 🎥 Camera Presets Index

| Name | Movement Type | Composition Rule | Suggested Emotion |
| :--- | :--- | :--- | :--- |
| **push in** | Inward linear tracking zoom | Symmetric Center Focus | Asombro / Revelación |
| **dolly** | Horizontal side tracking | Rule of Thirds Alignment | Curiosidad / Exploración |
| **orbit** | Circular tracking rotational vector | Dynamic Orbital Center | Trascendencia / Éxtasis |
| **reveal** | Pan tilt reveal | Vertical Balance Reveal | Descubrimiento / Sorpresa |
| **hero shot** | Low angle center focus | Low-Angle Center | Esperanza / Confianza |
| **aerial** | High altitude slow pan | High-Altitude Landscape | Melancolía Cósmica / Soledad |
| **close up** | Tight frame focus | Subject Symmetry | Tensión / Duda |
| **emotional close up** | Super narrow macro glow focus | Tight Center Symmetry | Tristeza / Vulnerabilidad |
| **cosmic zoom** | Fast outward zoom pull | Outward Exponential Perspective | Cliffhanger / Separación |

---

## 📝 Detail Profiles

### 📽️ Camera Move: PUSH IN
*   **Type**: Inward linear tracking zoom
*   **Composition**: Symmetric Center Focus
*   **Filter Syntax (FFMPEG)**: `zoompan=z='zoom+0.002':d=125:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`
*   **Suggested Mood**: Asombro / Revelación
*   **Description**: Slow, dramatic push towards the subject core to intensify wonder.

### 📽️ Camera Move: DOLLY
*   **Type**: Horizontal side tracking
*   **Composition**: Rule of Thirds Alignment
*   **Filter Syntax (FFMPEG)**: `zoompan=z='1.1':d=125:x='(iw-iw/zoom)*(on/125)':y='(ih-ih/zoom)/2'`
*   **Suggested Mood**: Curiosidad / Exploración
*   **Description**: Horizontal linear movement establishing scale and environment context.

### 📽️ Camera Move: ORBIT
*   **Type**: Circular tracking rotational vector
*   **Composition**: Dynamic Orbital Center
*   **Filter Syntax (FFMPEG)**: `zoompan=z='1.15':d=125:x='(iw-iw/zoom)/2+sin(on/10)*20':y='(ih-ih/zoom)/2+cos(on/10)*10'`
*   **Suggested Mood**: Trascendencia / Éxtasis
*   **Description**: Rotational arc highlighting character cosmic volume.

### 📽️ Camera Move: REVEAL
*   **Type**: Pan tilt reveal
*   **Composition**: Vertical Balance Reveal
*   **Filter Syntax (FFMPEG)**: `zoompan=z='1.05':d=125:x='(iw-iw/zoom)/2':y='(ih-ih/zoom)*(1-on/125)'`
*   **Suggested Mood**: Descubrimiento / Sorpresa
*   **Description**: Vertical scroll starting from ground/shadows revealing the main entity.

### 📽️ Camera Move: HERO SHOT
*   **Type**: Low angle center focus
*   **Composition**: Low-Angle Center
*   **Filter Syntax (FFMPEG)**: `zoompan=z='1.12':d=125:x='(iw-iw/zoom)/2':y='(ih-ih/zoom)*0.85'`
*   **Suggested Mood**: Esperanza / Confianza
*   **Description**: Slightly low angle upward looking shot portraying authority and hope.

### 📽️ Camera Move: AERIAL
*   **Type**: High altitude slow pan
*   **Composition**: High-Altitude Landscape
*   **Filter Syntax (FFMPEG)**: `zoompan=z='1.04-0.02*on/125':d=125:x='(iw-iw/zoom)*(on/200)':y='0'`
*   **Suggested Mood**: Melancolía Cósmica / Soledad
*   **Description**: Extremely high zoom shot panning slowly across greenhouse glass cúpulas.

### 📽️ Camera Move: CLOSE UP
*   **Type**: Tight frame focus
*   **Composition**: Subject Symmetry
*   **Filter Syntax (FFMPEG)**: `zoompan=z='1.25':d=125:x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2'`
*   **Suggested Mood**: Tensión / Duda
*   **Description**: Narrow field of view capturing details in the neural golden filaments.

### 📽️ Camera Move: EMOTIONAL CLOSE UP
*   **Type**: Super narrow macro glow focus
*   **Composition**: Tight Center Symmetry
*   **Filter Syntax (FFMPEG)**: `zoompan=z='1.35':d=125:x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2'`
*   **Suggested Mood**: Tristeza / Vulnerabilidad
*   **Description**: Extreme close up highlighting rapid light fluctuations in states of sadness.

### 📽️ Camera Move: COSMIC ZOOM
*   **Type**: Fast outward zoom pull
*   **Composition**: Outward Exponential Perspective
*   **Filter Syntax (FFMPEG)**: `zoompan=z='1.5-0.08*on/125':d=125:x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2'`
*   **Suggested Mood**: Cliffhanger / Separación
*   **Description**: Rapid pull back from detail to reveal the infinite scale of the universe.

