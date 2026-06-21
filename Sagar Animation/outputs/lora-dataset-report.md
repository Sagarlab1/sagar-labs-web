# LoRA Dataset Report

Documentation of structural datasets prepared for training local Kohya_ss / Stable Diffusion LoRAs.

## 📁 Dataset Folder Hierarchy
*   **NOVA Path**: `public/assets/characters/nova/`
*   **BROOM Path**: `public/assets/characters/broom/`

## 🏷️ Training Captions Strategy
Every image key is paired with a corresponding `.txt` caption mapping:
1.  **Unique Class Token**: `NOVA character` / `BROOM character`.
2.  **Unique Concept Style**: `glowing cyan light orb with golden filaments` / `blue-violet light cloud with neon turquoise eyes`.
3.  **Variable Descriptors**: Emotion, pose, background, camera angle, lighting style.
