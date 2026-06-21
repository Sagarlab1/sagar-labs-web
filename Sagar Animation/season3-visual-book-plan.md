# VISUAL BOOK PLAN: SEASON 3 — IDENTITY MANAGEMENT

This plan details how the **Cinematic Visual Book** (300-image catalog) will be utilized throughout Season 3 production.

---

## 1. Catalog Structures
* **BROOM (100 images)**: Standardized angles (contrapicado, tres cuartos, plano medio) showing precise blue-violet lighting presets and digital eye scales.
* **NOVA (100 images)**: Standardized cyan light orb sizes and golden orbital filament variations.
* **LA FLOR (100 images)**: States representation (Sleeping, Blooming, Frozen, etc.) ensuring identical petal texture density.

---

## 2. Selection Mechanics
During compile time, the `VisualStoryProductionPipeline` automatically queries the visual book directory.
* For each shot, it maps the designated character, emotion, and camera angle.
* It extracts the 5 most visually relevant reference PNGs for that specific shot.
* These references are injected directly into the attention mechanism coordinates of the image-to-video diffusion adapter, preventing style drift.

---

## 3. Consistency Enforcement
The pipeline will enforce:
* **Geometry Lock**: No variance in Broom's screen curve.
* **Color Temperature Lock**: Standardizing `cyan/blue` and `gold/amber` values to avoid bleeding.
* **Petal Density Lock**: Flor maintains identical count and structure.
