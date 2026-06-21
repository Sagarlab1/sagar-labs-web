# Last Human - Age Matrix & Validator Rules

Este documento define las reglas de validación temporal para asegurar que la representación de **El Último Humano** corresponda a su edad cronológica en la narrativa, previniendo errores de renderizado en recuerdos o flashbacks.

---

## 📅 Matriz de Correspondencia Temporal

Partiendo de la base de que la edad del personaje en la línea temporal del presente de la serie (el final del universo) es **85 años** (Anciano):

| Delta Temporal (Pasado) | Edad Narrativa Real | Etapa Designada | Modelo Visual Requerido | Acción del Validador |
| :--- | :---: | :--- | :--- | :--- |
| **0 - 15 años** | 70 - 85 años | **Anciano** | Perfil Anciano (85 años) | ✓ Permitir renderizado de Anciano |
| **16 - 35 años** | 50 - 69 años | **Adulto** | Perfil Adulto (45 años) | 🛑 BLOQUEAR Anciano. Usar Adulto. |
| **36 - 55 años** | 30 - 49 años | **Adulto Joven / Adulto** | Perfil Adulto Joven (25) / Adulto (45) | 🛑 BLOQUEAR Anciano. Redireccionar. |
| **56 - 65 años** | 20 - 29 años | **Adulto Joven** | Perfil Adulto Joven (25 años) | 🛑 BLOQUEAR Anciano. Usar Adulto Joven. |
| **66 - 74 años** | 11 - 19 años | **Adolescente** | Perfil Adolescente (15 años) | 🛑 BLOQUEAR Anciano. Usar Adolescente. |
| **75+ años** | 0 - 10 años | **Niño** | Perfil Niño (8 años) | 🛑 BLOQUEAR Anciano. Usar Niño. |

---

## 🛠️ Reglas del Validador Automatizado (Pseudocódigo de Compilación)

Para evitar la regresión al marcador por defecto de anciano durante la generación automatizada de prompts visuales, el motor de rendering ejecutará la siguiente lógica de control antes de enviar el prompt a ComfyUI/Wan/Higgsfield:

```typescript
interface SceneMetadata {
  episodeId: string;
  sceneId: string;
  timeSetting: {
    isFlashback: boolean;
    yearsAgo: number; // Años en el pasado
  };
}

function resolveCharacterPrompt(scene: SceneMetadata): string {
  const baseCharacter = "El Último Humano";
  
  if (!scene.timeSetting.isFlashback) {
    return getIdentityPrompt("anciano"); // 85 años por defecto en el presente
  }
  
  const yearsAgo = scene.timeSetting.yearsAgo;
  const currentAge = 85;
  const narrativeAge = currentAge - yearsAgo;
  
  console.log(`[AgeValidator] Scene ${scene.sceneId} is flashback. Offset: ${yearsAgo} years ago. Target age: ${narrativeAge}.`);
  
  if (narrativeAge <= 0) {
    throw new Error(`[AgeValidator] CRITICAL: Invalid narrative age calculated (${narrativeAge} years). Scene occurs before character birth!`);
  }
  
  if (narrativeAge <= 10) {
    return getIdentityPrompt("niño"); // 8 años
  } else if (narrativeAge <= 19) {
    return getIdentityPrompt("adolescente"); // 15 años
  } else if (narrativeAge <= 35) {
    return getIdentityPrompt("adulto_joven"); // 25 años
  } else if (narrativeAge <= 60) {
    return getIdentityPrompt("adulto"); // 45 años
  } else {
    return getIdentityPrompt("anciano"); // 85 años
  }
}
```

## 🚨 Control de Errores e Interrupción de Compilación

Si el motor de renderizado detecta que una escena de flashback (definida en `timeSetting.yearsAgo > 15`) intenta utilizar un tag visual de "anciano", "elderly man", "old man" o "wrinkled elder", la compilación **se detendrá inmediatamente** con el código de error:

`[ValidatorError] CRITICAL ERROR: Flashback scene ${sceneId} (set ${yearsAgo} years ago) is using an elder visual prompt for a youth scene. Compilation halted.`
