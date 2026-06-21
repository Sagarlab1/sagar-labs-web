export class MotionEngine {
  
  // Appends motion cues to the prompt to eliminate the static image look
  injectMotionDetails(prompt: string): string {
    const ambientEffects = [
      "particles of glowing cyan light floating in the air",
      "volumetric light shafts slowly shifting through floating dust motes",
      "delicate streams of digital energy drifting in the background",
      "subtle heat shimmer waves rising from the mechanical floors",
      "sparkling golden micro-fractals drifting like pollen"
    ];

    const motionDetails = [
      "gentle organic breathing movement of the glowing core",
      "micro-movements in the neural filaments pulsing at 2Hz",
      "subtle camera tremor simulating a handheld cinema frame",
      "fluid, organic lifelike oscillations of the cyan energy shield",
      "dynamic depth of field shifting focus slowly across the scene plane"
    ];

    // Select random cues to inject
    const ambient = ambientEffects[Math.floor(Math.random() * ambientEffects.length)];
    const motion = motionDetails[Math.floor(Math.random() * motionDetails.length)];

    return `${prompt}, motion details: [${motion}], environment physics: [${ambient}, constant fluid motion, no static layers, cinematic animation]`;
  }
}
