export class ExpressionEngine {
  
  // Exposes expressions for: alegría, miedo, esperanza, tristeza, sorpresa, descubrimiento, amor, duda, asombro
  private expressions: Record<string, string[]> = {
    "alegría": [
      "cyan glow pulsing softly in warm rhythms",
      "core emitting gentle golden sparks, filaments floating smoothly",
      "light intensity rising by 10%, filaments waving in playful arcs",
      "glowing rings of light expanding from the core outward at 1Hz",
      "cyan and gold neural filaments weaving bright spirals",
      "rapid warm pulsing sequence across the outer energy shield",
      "core glowing with rich golden hues, shedding bright light dust",
      "helical energy streams dancing in synchronized circles around the core",
      "brilliant cyan core with golden crown filaments pulsing in joy",
      "blindingly happy supernova pulse of gold and cyan light energy"
    ],
    "miedo": [
      "dim erratic flickers of indigo light",
      "core contracting slightly, filaments trembling weakly",
      "light levels dropping 15%, erratic high-frequency vibrations",
      "jagged electric discharge patterns across the outer filaments",
      "core dimming to deep violet, filaments pulling tight",
      "shivering cyan shell with dark indigo spots pulsing erratically",
      "rapid frantic dimming cycles, filaments coiled defensively",
      "core collapsing to a tiny dot, energy arcs shooting out in panic",
      "erratic color shifts between pale cyan and dark purple in 0.1s cycles",
      "unstable energy field violently flickering, filaments shivering in chaos"
    ],
    "esperanza": [
      "faint golden sunrise glow at the core base",
      "steady rising pulse of warm cyan light",
      "filaments aligning toward the sky, glowing with a soft yellow tint",
      "warm waves of light flowing from the core upward like liquid gold",
      "steady golden helix streams developing along the main filaments",
      "core expanding gently in breathing cycles of cyan and amber",
      "filaments glowing with soft golden tips pointing outward",
      "bright golden energy rings ascending from the core continuously",
      "luminous aura expanding outward, casting a warm golden light field",
      "brilliant sun-like cyan-gold core radiating pure, unwavering hope"
    ],
    "tristeza": [
      "pale cold blue light emission with low-frequency pulses",
      "core dimming slightly, filaments drooping listlessly",
      "light intensity dropping by 20%, cold indigo tones dominating",
      "slow decaying pulse waves, filaments motionless and limp",
      "core shifting to deep steel blue, trailing faint dim threads",
      "drooping filaments leaking slow, cold drops of dim energy",
      "contracted dark blue core pulsing slowly like a heavy heartbeat",
      "energy field shrinking, filaments coiled loose and lifeless",
      "very dim, cold pale blue glow, filaments hanging straight down",
      "near total collapse of light, a single cold blue spark pulsing at the center"
    ],
    "sorpresa": [
      "sudden expansion of the core light envelope",
      "sharp spike in cyan brightness, filaments extending instantly",
      "rings of white-hot light expanding outward in a rapid pulse",
      "core flashing once, filaments radiating in straight spokes",
      "rapid expansion of neural filaments forming circular rings",
      "bright electric arc crossing the core surface in a flash",
      "cyan core turning bright white for a split second, filaments flared",
      "high-frequency white sparks radiating outward in all directions",
      "shockwave of white-cyan light expanding rapidly from the core",
      "supernova expansion of white-cyan energy, filaments vibrating in shock"
    ],
    "descubrimiento": [
      "subtle focus of light streams to a single forward point",
      "core pulsing in rapid analytical sequences, cyan color shifts",
      "filaments aligning into a focused forward beam of gold light",
      "dual helix data streams spiraling rapidly inside the core",
      "bright scanning grids of cyan light projected from the core center",
      "core expanding and glowing with high-frequency gold filigree",
      "filaments weaving complex geometric patterns in front of the core",
      "intense focused beam of golden-cyan light scanning the space",
      "core vibrating in perfect harmonic frequency, filaments aligned in search vectors",
      "complete illumination of the core, projecting bright holographic data rings"
    ],
    "amor": [
      "soft warm rose-cyan glow pulsing in heartbeat rhythms",
      "filaments gently intertwining with ambient energy fields",
      "warm golden-pink light flowing along the main filaments",
      "core expanding with a gentle, soothing pink-cyan bloom",
      "delicate energy threads forming a soft glowing web of gold around the core",
      "rhythmic breathing pulses of soft pinkish light expanding outward",
      "filaments extending in smooth, graceful curves toward the subject",
      "glowing gold-rose aura casting a warm light field on nearby objects",
      "core glowing with intense warm rose-cyan energy, filaments dancing gently",
      "radiant halo of rose and golden light fully enveloping the core in pure warmth"
    ],
    "duda": [
      "flickering light dividing into split cyan streams",
      "core shifting colors between cold blue and pale gold erratically",
      "filaments vibrating in discordant frequencies, asymmetric shape",
      "energy pulses moving back and forth across the core in confusion",
      "split core appearance with light threads weaving unstable paths",
      "core dimming on one side while glowing on the other",
      "asymmetric filament waves pulsing in irregular intervals",
      "erratic swirling patterns inside the core, filaments shivering",
      "core pulsing in broken, incomplete waves of pale indigo and cyan",
      "highly unstable divided energy field, filaments vibrating in complete discord"
    ],
    "asombro": [
      "core glowing at 120% brightness, filaments flared wide",
      "radiant halo of cyan and gold light expanding continuously",
      "filaments vibrating in harmonic resonance, emitting golden light dust",
      "core expanding with volumetric light beams shooting out",
      "beautiful fractal rings of light expanding from the center at high speed",
      "brilliant white-cyan core with gold filaments forming a solar flare design",
      "energy field radiating intense golden rays, filaments shimmering in awe",
      "core pulsing in massive synchronized waves of light and color",
      "spectacular crown of cyan and gold energy filaments vibrating in pure wonder",
      "blinding cosmic illumination, core radiating infinite cyan and golden light beams"
    ]
  };

  getExpression(emotion: string, intensity: number): string {
    const level = Math.max(1, Math.min(10, intensity));
    const normalizedEmotion = emotion.toLowerCase();
    
    let key = "asombro";
    if (this.expressions[normalizedEmotion]) {
      key = normalizedEmotion;
    } else {
      // Map English emotions to Spanish keys
      if (normalizedEmotion.includes("joy") || normalizedEmotion.includes("happy")) key = "alegría";
      else if (normalizedEmotion.includes("fear") || normalizedEmotion.includes("scared")) key = "miedo";
      else if (normalizedEmotion.includes("hope")) key = "esperanza";
      else if (normalizedEmotion.includes("sad") || normalizedEmotion.includes("loss")) key = "tristeza";
      else if (normalizedEmotion.includes("surprise")) key = "sorpresa";
      else if (normalizedEmotion.includes("discovery") || normalizedEmotion.includes("curiosity")) key = "descubrimiento";
      else if (normalizedEmotion.includes("love")) key = "amor";
      else if (normalizedEmotion.includes("doubt")) key = "duda";
    }

    return this.expressions[key][level - 1];
  }
}
