export interface EvaluationMetrics {
  design: number;      // 0-100
  usability: number;   // 0-100
  creativity: number;  // 0-100
  content: number;     // 0-100
  mobile: number;      // 0-100
  performance: number; // 0-100
}

export interface EvaluationResult {
  overallScore: number;
  metrics: EvaluationMetrics;
  verdict: string;
  critique: string;
  recommendations: string[];
}

export function evaluateWebsite(features: {
  theme: string;
  animationSpeed: number;
  useCustomCursor: boolean;
  useNoiseOverlay: boolean;
  useLenisScroll: boolean;
  gridStyle: string;
  typographyStyle: string;
  hasCta: boolean;
  responsiveLayout: boolean;
  wcagCompliant: boolean;
  extraInteractions: boolean;
}): EvaluationResult {
  let design = 75;
  let usability = 70;
  let creativity = 65;
  let content = 70;
  let mobile = 75;
  let performance = 80;

  // Evaluation algorithm based on premium attributes
  if (features.theme === "cyber-dark") {
    design += 12;
    creativity += 10;
  } else if (features.theme === "glassmorphic") {
    design += 15;
    creativity += 12;
  } else { // light/classic
    design += 5;
    usability += 8;
  }

  if (features.typographyStyle === "editorial-serif") {
    design += 6;
    content += 8;
  } else if (features.typographyStyle === "mono-developer") {
    design += 4;
    creativity += 5;
  } else {
    usability += 5;
  }

  if (features.gridStyle === "bento-modular") {
    design += 10;
    usability += 7;
  }

  // Animation impact
  if (features.useLenisScroll) {
    usability += 8;
    creativity += 6;
  }
  if (features.useCustomCursor) {
    creativity += 8;
    // custom cursor sometimes degrades raw mobile usability slightly
    usability -= 2; 
  }
  if (features.useNoiseOverlay) {
    design += 5;
    performance -= 3; // noise overlay draws GPU paint cycles
  }

  // Speed factor
  if (features.animationSpeed > 1.5) {
    // Too slow, dragging feel
    usability -= 8;
    performance -= 5;
  } else if (features.animationSpeed < 0.5) {
    // Too fast, jarring
    design -= 4;
    creativity -= 3;
  } else {
    // Perfect sweep (0.6 - 1.2s)
    design += 8;
    usability += 8;
  }

  if (features.hasCta) {
    content += 15;
    usability += 5;
  }
  if (features.responsiveLayout) {
    mobile += 20;
    usability += 10;
  }
  if (features.wcagCompliant) {
    usability += 12;
  }
  if (features.extraInteractions) {
    creativity += 12;
    performance -= 4;
  }

  // Bound ratings to max 100
  const clamp = (val: number) => Math.min(100, Math.max(10, val));
  const metrics: EvaluationMetrics = {
    design: clamp(design),
    usability: clamp(usability),
    creativity: clamp(creativity),
    content: clamp(content),
    mobile: clamp(mobile),
    performance: clamp(performance)
  };

  // Weighted score calculations
  const overallScore = Math.round(
    metrics.design * 0.35 +
    metrics.usability * 0.20 +
    metrics.creativity * 0.20 +
    metrics.content * 0.10 +
    metrics.mobile * 0.10 +
    metrics.performance * 0.05
  );

  // Elite Awwwards style critiques
  let verdict = "Highly Promising / Clean Tech Minimalist";
  let critique = "";

  if (overallScore >= 90) {
    verdict = "Site of the Day / Developer Choice Award nominee";
    critique = `An exceptional show of premium execution. The visual hierarchy utilizes beautiful spatial layouts, with subtle glassmorphic backing and perfectly timed micro-actions that feel incredibly premium. The typography creates an elegant editorial flow, establishing an immediate premium brand aesthetic. Performance is top-tier, and the motion profile is fluid without ever distracting from conversion goals.`;
  } else if (overallScore >= 80) {
    verdict = "Honorable Mention / Outstanding Design System";
    critique = `Strong craftsmanship and execution. The layout is clean and responsive, displaying excellent typographic hierarchy and smooth interactivity. To reach Site of the Day, consider fine-tuning the scroll easing profile (such as introducing smooth inertial scroll wrapping) and adding subtle ambient noise to the dark layers to deepen visual depth.`;
  } else {
    verdict = "Functional Baseline / Needs Editorial Polishing";
    critique = `A solid functional prototype, but lacks the elite polish of modern Webby or Awwwards winners. The styling feels slightly conventional. We recommend transitioning toward custom typography combinations, using CSS variables to introduce interactive glowing accents, and implementing Framer Motion or GSAP reveals to give structural animations more life and responsiveness.`;
  }

  // dynamic list of recommendations
  const recommendations: string[] = [];
  if (!features.useLenisScroll) {
    recommendations.push("Integrate Lenis or GSAP ScrollTrigger to achieve smooth inertia scroll feeling.");
  }
  if (!features.useNoiseOverlay) {
    recommendations.push("Add a low-opacity grain overlay to neutralize standard flat gradients and feel premium.");
  }
  if (features.animationSpeed > 1.2) {
    recommendations.push("Snap animations up to a speed of 0.8s - 1.0s to avoid UI drag feeling.");
  }
  if (!features.hasCta) {
    recommendations.push("Insert high-contrast conversion CTA pills near the main content fold.");
  }
  if (!features.wcagCompliant) {
    recommendations.push("Ensure color ratios meet AA standards (e.g., lime-green text on deep dark borders).");
  }
  if (recommendations.length === 0) {
    recommendations.push("Optimize image assets using WebP format and setup responsive source nodes.");
    recommendations.push("Verify Edge caching policies on Vercel/CDN deployment.");
  }

  return {
    overallScore,
    metrics,
    verdict,
    critique,
    recommendations
  };
}
