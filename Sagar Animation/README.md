# SAGAR ANIMATION STUDIO OS — Autonomous Hollywood AI Studio

Welcome to **SAGAR ANIMATION STUDIO OS**, a multi-agent framework designed to act as a complete Hollywood cinematic production studio powered by AI.

Instead of relying on a single AI prompt to generate videos, this architecture splits production roles among specialized, autonomous agents that collaborate, critique, and iterate to produce premium cinematic results.

---

## 🎬 Architecture & Agent Roles

```mermaid
graph TD
    User([User Prompt / Theme]) --> Director[1. Director Agent]
    Director --> Screenwriter[2. Screenwriter Agent]
    Screenwriter --> DOP[3. Director of Photography]
    DOP --> Editor[4. Editor Agent]
    Editor --> Critic[5. AI Critic System]
    Critic -- Feedback < 95% --> Director
    Critic -- Score >= 95% --> FinalMaster[6. Final Master Output]
```

### 1. Director Agent (Nolan, Villeneuve, Cameron, Spielberg fusion)
*   **Mission:** Set the creative vision, tone, emotional goals, and high-level structure.
*   **Task:** Evaluates themes, identifies conflicts, transformation arcs, and selects the ideal narrative flavor (Commercial, Emotional, or Epic).

### 2. Screenwriter Agent
*   **Mission:** Craft the dramatic engine of the production.
*   **Task:** Generates the Logline, Synopsis, Beat Sheet, 3-Act Structure, and a full screenplay detailing the dominant emotion and objective of each scene.

### 3. Director of Photography (DOP)
*   **Mission:** Design the visual language and shot-by-shot compositions.
*   **Task:** Selects the color palette, lighting setups, lenses, and builds detailed camera movement instructions matching aesthetic profiles of cinematic masterpieces (e.g. *Dune*, *Interstellar*).

### 4. Editor Agent
*   **Mission:** Pace the edit, transitions, audio cues, and visual effects planning.
*   **Task:** Formulates edit notes, selects corresponding generation tools (Higgsfield, Google Veo, Kling, Runway), and constructs the final storyboard timelines.

### 5. AI Critic System (Feedback Loop)
*   **Mission:** Enforce uncompromising quality control.
*   **Task:** Features a panel comprising a Director, Editor, Producer, Audience member, and Film Critic. Evaluates components on a 1-100 scale, rejecting content below a score of 95.

---

## 🚀 How to Run the Studio

We have built a fully executable Node-based orchestrator script inside this folder! It uses the Gemini API to run a concept through the entire multi-agent pipeline and generate a production master file.

### Prerequisites

Make sure you have an API key configured. You can set it in your workspace `.env` file:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Run a Production

To generate a complete cinematic production layout, run the orchestrator script using `npm` or `npx`:

```bash
node "Sagar Animation/studio.js" "Un astronauta descubre una biblioteca infinita en los límites del universo"
```

Replace the theme argument with whatever story concept you want to develop. The studio will output a detailed production folder inside `Sagar Animation/outputs/` containing:
1. **Screenplay / Script (`script.txt`)**
2. **Shot List & Generation Prompts (`shot_list.json`)**
3. **Cinematography & Sound Bible (`bible.json`)**
4. **Critic Score Board (`critic_report.txt`)**
5. **Combined Production Master (`production_master.json`)**
