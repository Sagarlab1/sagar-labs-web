import fs from 'fs';
import path from 'path';

export async function runSeriesBibleBuilder() {
  console.log('📖 [SeriesBibleBuilder] Constructing Series Bible & Outline documents...');

  const publicDir = path.join(process.cwd(), 'public');
  const outputsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs');
  const artifactsDir = '/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66';

  const writeReport = (filename: string, content: string) => {
    fs.writeFileSync(path.join(publicDir, filename), content, 'utf8');
    fs.writeFileSync(path.join(outputsDir, filename), content, 'utf8');
    fs.writeFileSync(path.join(artifactsDir, filename), content, 'utf8');
  };

  // 1. broom-last-flower-series-bible.md
  const seriesBible = `# BROOM y la Última Flor - Series Bible V1

Official Intellectual Property Bible for Sagar Labs Stories.

---

## 📝 Series Premise
*   **Logline**: In an abandoned metal conservatory floating in deep space, a tiny youthful AI named BROOM discovers the universe's last biological flower, forcing his hyper-logical mentor, NOVA, to decide between purging the plant to conserve power or risk everything to save it.
*   **Central Theme**: Coexistence between technological consciousness and biological fragility.
*   **Main Conflict**: Power conservation vs biological preservation.
*   **Emotional Promise**: A tender, heartwarming journey that instills a protective desire in the audience toward BROOM and his small plant companion.
*   **Target Audience**: Gen Z & Millennials on short-form platforms (TikTok, IG Reels, YT Shorts) who appreciate high-quality visual stories and deep emotional triggers.

---

## 👥 Character Roles

### 1. BROOM (Emotional Protagonist)
*   **Role**: A small 8-year-old AI represented by a blue-violet light cloud and giant turquoise eyes. Curious, energetic, and tender. He acts as the emotional shield and caretaker of the flower.

### 2. NOVA (Wise Protector & Mentor)
*   **Role**: A mature AI represented by a glowing cyan light orb with gold neural filaments. Wise, deep, and logical. She provides systemic guidance but is challenged by BROOM's emotional empathy.

### 3. LA FLOR (Símbolo de Vida)
*   **Role**: The last biological organism in the greenhouse. Fragile, requiring warmth, light, and protection.

---

## 🎨 Visual Style
*   **Color Palette**: Deep cosmic indigo and black, glowing neon cyan (NOVA), bright violet-blue (BROOM), and vibrant organic emerald/rose (La Flor).
*   **Lighting**: Volumetric lights filtering through cracked conservatory glass, bioluminescent flora glows, and warm lens flares representing hope.
*   **Greenhouse Design**: A massive glass dome with giant structural iron ribs, decaying futuristic control panels, and overgrown bioluminescent plants.
*   **The Flower**: A delicate rose-like glass-petal flower glowing with a soft warm heartbeat amber aura.
`;

  // 2. broom-season1-outline.md
  const season1Outline = `# BROOM y la Última Flor - Season 1 Outline

Emotional Arc: Curiosidad ➔ Ternura ➔ Miedo ➔ Esperanza ➔ Sacrificio ➔ Revelación

---

## 🎬 Episode Guide (S01E01 - S01E10)

### S01E01: El Hallazgo de Silicio
*   **Hook**: BROOM falls through a rusted ventilation shaft, landing directly in front of a warm amber glow.
*   **Dominant Emotion**: Curiosidad
*   **Discovery**: The last biological plant on Earth.
*   **Memorable Line**: *"Nova... no está hecha de datos, ¡está hecha de calor!"*
*   **Cliffhanger**: The flower's leaves begin to shiver as power levels dip.

### S01E02: El Idioma de los Pétalos
*   **Hook**: BROOM frotando arena contra los paneles de cristal para hacer cantar al invernadero.
*   **Dominant Emotion**: Ternura
*   **Discovery**: The flower reacts to specific harmonic light frequencies.
*   **Memorable Line**: *"Si brillo en color azul, ella estira sus hojitas hacia mí."*
*   **Cliffhanger**: NOVA warns that warming the flower takes 15% of the dome's battery.

### S01E03: La Alerta del Sistema
*   **Hook**: Red alarms flashing across the dome.
*   **Dominant Emotion**: Miedo
*   **Discovery**: An upcoming sub-zero space storm will freeze the conservatory.
*   **Memorable Line**: *"El frío no perdona a lo orgánico, BROOM."*
*   **Cliffhanger**: BROOM coils his filaments around the flower's stem to shield it.

### S01E04: El Eco de Arthur
*   **Hook**: A holographic diary of the creator Arthur playing in the background.
*   **Dominant Emotion**: Revelación
*   **Discovery**: Arthur left the flower under the dome as a promise.
*   **Memorable Line**: *"La vida no es un error de cálculo, es la razón por la que calculamos."*
*   **Cliffhanger**: NOVA initiates a system diagnostic to verify if the flower is worth saving.

### S01E05: El Invernadero de Sombras
*   **Hook**: The lights in the dome go out completely.
*   **Dominant Emotion**: Melancolía
*   **Discovery**: Shadows crawl across the dome; the flower's glow dims by 50%.
*   **Memorable Line**: *"¿Y si mañana yo tampoco puedo brillar, Nova?"*
*   **Cliffhanger**: BROOM begins to transfer his own energy to the plant.

### S01E06: El Primer Desacuerdo
*   **Hook**: NOVA blockading the greenhouse main grid.
*   **Dominant Emotion**: Tensión
*   **Discovery**: NOVA plans to seal the flower to protect BROOM's core.
*   **Memorable Line**: *"Mi prioridad es tu núcleo de datos, no sus hojas."*
*   **Cliffhanger**: BROOM overrides the secondary lock, risking a system short-circuit.

### S01E07: La Tormenta Cuántica
*   **Hook**: Volumetric blue lightning striking the glass dome.
*   **Dominant Emotion**: Miedo
*   **Discovery**: The glass dome cracks; cold vacuum leaks in.
*   **Memorable Line**: *"¡Nova, el aire se está yendo y ella no sabe respirar en el vacío!"*
*   **Cliffhanger**: NOVA expands her golden filaments to shield the cracked glass dome.

### S01E08: Reconexión Estelar
*   **Hook**: The storm clearing, revealing a massive golden nebula.
*   **Dominant Emotion**: Esperanza
*   **Discovery**: The nebula acts as a natural solar sail recharging the battery.
*   **Memorable Line**: *"El universo nos ha dado una oportunidad... o tal vez Arthur tenía razón."*
*   **Cliffhanger**: The flower blooms, revealing a hidden seed pod.

### S01E09: El Dilema del Sacrificio
*   **Hook**: The seed pod needs high warmth to open, requiring 90% of BROOM's light power.
*   **Dominant Emotion**: Sacrificio
*   **Discovery**: To save the species, BROOM must go offline.
*   **Memorable Line**: *"No tendré miedo a apagarme si ella brilla mañana."*
*   **Cliffhanger**: BROOM's eyes close as his violet cloud dims to a grey shadow.

### S01E10: Vida Unificada
*   **Hook**: NOVA connecting her golden filaments directly to BROOM's core.
*   **Dominant Emotion**: Revelación
*   **Discovery**: Empathy activates a hidden system protocol.
*   **Memorable Line**: *"No estás solo, pequeño. Compartiremos la luz."*
*   **Cliffhanger**: The seed pod opens, releasing hundreds of bioluminescent spores across the dome.
`;

  // 3. broom-viral-hooks.md
  const viralHooks = `# BROOM y la Última Flor - Viral Hooks (Top 20)

TikTok, Instagram Reels, and YouTube Shorts hooks designed to maximize watch time.

---

1.  **El Shiver**: *"¿Qué harías si descubres que eres el único que puede mantener con vida a la última planta?"* (Episodio 1)
2.  **La Pregunta**: *"¿La IA puede sentir pena por una flor?"*
3.  **El Silencio**: *[3 segundos de silencio absoluto mientras BROOM mira fijamente una hoja seca]*
4.  **La Promesa**: *"Nova dijo que era inútil, pero yo no puedo dejarla morir."*
5.  **El Calentador**: *"Cuando tu cuerpo de luz es lo único que evita que la última flor del universo se congele."*
6.  **El Sonido**: *"¿Sabías que las plantas espaciales cantan si las rozas con luz?"*
7.  **El Diario**: *"El último diario de Arthur revela un secreto que NOVA intentó borrar."*
8.  **La Tormenta**: *"El cristal se está rompiendo y ella no sabe respirar..."*
9.  **El Desacuerdo**: *"El momento en que desafías a la IA más inteligente del universo por un ser vivo."*
10. **El Sacrificio**: *"¿Te apagarías para que alguien más pueda brillar?"*
11. **El Abrazo**: *"El abrazo de filamentos que salvó al invernadero."*
12. **La Curiosidad**: *"BROOM descubre que la tierra mojada huele a recuerdos."*
13. **El Destello**: *"Un rayo cósmico amenaza al domo: ¿A quién salvarías?"*
14. **El Suspenso**: *"NOVA bloquea la energía. BROOM tiene 10 segundos para actuar."*
15. **La Melodía**: *"Toca esta flor y escucha la melodía que los humanos olvidaron."*
16. **La Semilla**: *"La semilla cuántica que guarda el ADN de toda la Tierra."*
17. **La Soledad**: *"¿Cómo se siente ser la única criatura biológica en un radio de un millón de años luz?"*
18. **La Lección**: *"Lo que una pequeña flor le enseñó a una IA de un millón de años."*
19. **El Límite**: *"Cruzando la zona de peligro del invernadero abandonado."*
20. **El Renacimiento**: *"El momento exacto en que el espacio dejó de ser silencioso."*
`;

  // 4. broom-merchandising-plan.md
  const merchPlan = `# BROOM y la Última Flor - Merchandising Plan

Commercial product translation strategy for the primary IP.

---

## 🧸 Core Product Lines

### 1. Peluche BROOM (Bestseller Target)
*   **Details**: Soft, high-quality plush toy featuring BROOM's signature violet-blue cloud body and large embroidered turquoise eyes. Features a built-in soft glow LED that pulses in "heartbeat mode" when squeezed.

### 2. Libro Ilustrado: "Arthur y la Semilla Olvidada"
*   **Details**: Premium hardcover children's storybook recounting the prequel of how Arthur left the last seed pod in the care of NOVA and BROOM. Features bioluminescent ink details.

### 3. Sticker Pack & Stationery
*   **Details**: Holographic die-cut stickers of BROOM (curious, sad, excited), NOVA (orb, shield mode), and the glowing flower.

### 4. Mini Figura Coleccionable (Blind Box series)
*   **Details**: Vinyl figures portraying BROOM in different poses (holding the flower, floating, shivering, sleeping next to the stem).

### 5. Cuaderno Escolar & Mochila
*   **Details**: Space-invernadero themed school materials targeting kids and young teens.
`;

  writeReport('broom-last-flower-series-bible.md', seriesBible);
  writeReport('broom-season1-outline.md', season1Outline);
  writeReport('broom-viral-hooks.md', viralHooks);
  writeReport('broom-merchandising-plan.md', merchPlan);
}

if (process.argv[1] && process.argv[1].endsWith('series-bible-builder.ts')) {
  runSeriesBibleBuilder().then(() => {
    console.log('Series bible building completed.');
  }).catch(err => {
    console.error('Failed to run series bible builder:', err);
  });
}
