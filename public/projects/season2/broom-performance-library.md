# BROOM Performance Library — Core System

This document outlines the animation architecture, micro-acting triggers, and audience test metrics of **BROOM** for multi-season production.

## System Architecture

```mermaid
graph TD
    Trigger[Narrative / Dialog Beat] --> Micro[Micro-acting Engine]
    Micro --> Pose[Pose Selection]
    Pose --> Expression[Expression Overlay]
    Expression --> Final[Render Frame]
```

---

## Catalog 1: Micro-acting

Micro-movements are tiny procedural actions mapped to dialogues and silent pauses to simulate sentience and life:

1. **Inclinación de cabeza (Head Tilt)**:
   - *Logic*: Triggered during curious dialogues or when NOVA explains a new human concept.
   - *Visual*: 12-degree tilt to the right or left with a minor delay.
2. **Mirada lateral (Side Glance)**:
   - *Logic*: Skeptical or thinking moments.
   - *Visual*: Turquoise eye cores shift 15% towards the target before head movement.
3. **Mirada hacia arriba (Look Up)**:
   - *Logic*: Mapped during awe/surprise or when conversing with floating NOVA.
   - *Visual*: Eyes expand upward, head raises.
4. **Parpadeo (Blink)**:
   - *Logic*: Random interval (4-8s) to keep character alive. Double-blink triggered upon shock/surprise.
   - *Visual*: Light intensity drop to 0% for 0.08s.
5. **Reacción emocional (Emotional Reaction Pulse)**:
   - *Logic*: Syncs with physical touch or visual trigger.
   - *Visual*: Rapid color transition (blue -> violet -> warm amber).
6. **Movimiento de manos (Hand Gestures)**:
   - *Logic*: Мapped to spoken punctuation beats.
   - *Visual*: Small light particles detaching from knuckles.
7. **Respiración simulada (Simulated Breathing)**:
   - *Logic*: Idle state simulation.
   - *Visual*: Gentle expansion/contraction of head diameter (±3%) at a rate of 12 cycles per minute.
8. **Pausas dramáticas (Dramatic Pauses)**:
   - *Logic*: Pre-calculated intervals before critical lines.
   - *Visual*: Under-lit static pause of 400ms with light heartbeat frequency pulsing.

---

## Catalog 2: Audience Test Metrics

The Audience Intelligence Engine collects feedback signals across releases. The following metrics evaluate the performance of BROOM's acting:

### 1. Empatía (Empathy Index)
*   **Definition**: Measures emotional resonance when BROOM displays vulnerability or sadness.
*   **High Performance Triggers**:
    *   *Expression*: Tristeza (Soledad / Decepción).
    *   *Pose*: Acurrucado frente a la cúpula, cabeza baja.
    *   *Result*: Estimated Shares increase by 32%.

### 2. Conexión (Connection Score)
*   **Definition**: Measures audience engagement loops and comments talking about the character.
*   **High Performance Triggers**:
    *   *Expression*: Curiosidad suave / Descubrimiento.
    *   *Pose*: Extendiendo mano de luz hacia el brote de la flor.
    *   *Result*: Engagement Index reaches 95%.

### 3. Retención (Watch Retention Rate)
*   **Definition**: Peak watch-time segments within vertical formats (TikTok/Shorts).
*   **High Performance Triggers**:
    *   *Expression*: Sorpresa / Revelación (Cliffhangers).
    *   *Pose*: Mirando hacia arriba con NOVA, rodeados por partículas.
    *   *Result*: Watch retention stays above 96.5% for 45-second clips.
