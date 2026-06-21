export interface ShotPreset {
  id: string;
  name: string;
  type: 'CloseUp' | 'ExtremeCloseUp' | 'MediumShot' | 'WideShot' | 'Aerial' | 'OverShoulder' | 'Tracking' | 'Dolly' | 'Orbit' | 'Reveal' | 'Hero' | 'Emotional';
  cameraMovement: string;
  lens: string;
  depth: string;
}

export class ShotVariationEngine {
  public library: ShotPreset[] = [];

  constructor() {
    this.initializeLibrary();
  }

  private initializeLibrary() {
    const types: ShotPreset['type'][] = [
      'CloseUp', 'ExtremeCloseUp', 'MediumShot', 'WideShot', 'Aerial', 
      'OverShoulder', 'Tracking', 'Dolly', 'Orbit', 'Reveal', 'Hero', 'Emotional'
    ];

    const movements = [
      "slow forward dolly tracking shot, gentle rise",
      "crane shot descending from the ceiling down to floor level",
      "dynamic 360-degree orbit sweep circling the subject",
      "extreme low-angle tilt-up starting from the ground to high sky",
      "steady low tracking pan along the floor grid lines",
      "vertical boom shot climbing upward rapidly through volumetric dust",
      "slow-in slow-out horizontal truck shot sliding left-to-right",
      "high-angle static establishing overview frame",
      "dramatic push-in tracking focus onto the central core",
      "gentle rotational roll camera shift, Dutch angle orientation"
    ];

    const lenses = [
      "35mm anamorphic lens, warm vintage feel",
      "50mm prime lens, ultra-sharp rendering",
      "85mm cinema lens, flattering focal compression",
      "24mm wide-angle lens, dramatic distortion of perspective",
      "100mm macro lens, revealing microscopic details of energy channels",
      "18mm fisheye lens, distorted spherical projection",
      "70mm IMAX lens, grand scale definition"
    ];

    const depths = [
      "shallow depth of field, soft background bokeh",
      "razor-sharp edge-to-edge depth, infinite focal plane",
      "selective focus, dramatic falloff",
      "deep focus, clear architectural lines in background",
      "soft focus glow, ethereal blooming highlights"
    ];

    // Generate exactly 100 unique shot configurations
    let count = 0;
    for (let t = 0; t < types.length; t++) {
      for (let m = 0; m < movements.length; m++) {
        for (let l = 0; l < lenses.length; l++) {
          if (count >= 100) break;
          const type = types[t];
          const movement = movements[(m + count) % movements.length];
          const lens = lenses[(l + count) % lenses.length];
          const depth = depths[count % depths.length];
          
          this.library.push({
            id: `SHOT_TYPE_${count + 1}`,
            name: `${type} - Preset ${count + 1}`,
            type,
            cameraMovement: movement,
            lens,
            depth
          });
          count++;
        }
        if (count >= 100) break;
      }
      if (count >= 100) break;
    }
  }

  // Prevents more than 2 consecutive shots of the same type
  getDiverseShot(previousTypes: string[]): ShotPreset {
    const len = previousTypes.length;
    let forbiddenType: string | null = null;
    
    if (len >= 2 && previousTypes[len - 1] === previousTypes[len - 2]) {
      forbiddenType = previousTypes[len - 1];
    }

    const candidates = this.library.filter(p => p.type !== forbiddenType);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    return chosen;
  }
}
