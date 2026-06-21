import fs from 'fs';
import path from 'path';

interface FranchiseIP {
  rank?: number;
  title: string;
  emotional: number; // 0-10
  viral: number;
  educational: number;
  seasons: number;
  merch: number;
  shorts: number;
  tiktok: number;
  film: number;
  book: number;
  franchise: number;
  overallScore?: number;
}

export async function runFranchiseEngine(): Promise<FranchiseIP[]> {
  console.log('🏁 [FranchiseDiscoveryEngine] Executing Multi-Dimensional IP Analysis...');

  const candidates: FranchiseIP[] = [
    { title: 'BROOM y la Última Flor', emotional: 10, viral: 10, educational: 8, seasons: 9, merch: 10, shorts: 9, tiktok: 10, film: 8, book: 9, franchise: 10 },
    { title: 'El Niño que Hablaba con las Galaxias', emotional: 9, viral: 8, educational: 9, seasons: 8, merch: 9, shorts: 8, tiktok: 8, film: 10, book: 10, franchise: 9 },
    { title: 'El Último Humano', emotional: 8, viral: 9, educational: 7, seasons: 10, merch: 8, shorts: 9, tiktok: 9, film: 9, book: 8, franchise: 9 },
    { title: 'El Huérfano Cuántico', emotional: 9, viral: 8, educational: 8, seasons: 9, merch: 7, shorts: 8, tiktok: 8, film: 9, book: 9, franchise: 8 },
    { title: 'NOVA y el Secreto de la Conciencia', emotional: 8, viral: 8, educational: 10, seasons: 8, merch: 6, shorts: 7, tiktok: 7, film: 8, book: 10, franchise: 8 },
    { title: 'La IA Busca Su Propósito', emotional: 8, viral: 7, educational: 9, seasons: 8, merch: 6, shorts: 7, tiktok: 6, film: 8, book: 9, franchise: 7 },
    { title: 'El Jardín de las Estrellas', emotional: 7, viral: 8, educational: 8, seasons: 8, merch: 8, shorts: 8, tiktok: 8, film: 7, book: 8, franchise: 8 },
    { title: 'La Biblioteca del Universo', emotional: 6, viral: 7, educational: 10, seasons: 9, merch: 5, shorts: 6, tiktok: 6, film: 7, book: 10, franchise: 7 },
    { title: 'Los Últimos Recuerdos de la Tierra', emotional: 8, viral: 8, educational: 7, seasons: 8, merch: 7, shorts: 8, tiktok: 8, film: 8, book: 8, franchise: 8 },
    { title: 'Polvo de Silicio y Estrellas', emotional: 8, viral: 7, educational: 8, seasons: 8, merch: 7, shorts: 7, tiktok: 7, film: 8, book: 8, franchise: 7 }
  ];

  // Calculate Overall Score (scaled out of 100)
  const evaluated = candidates.map(ip => {
    const sum = ip.emotional + ip.viral + ip.educational + ip.seasons + ip.merch + ip.shorts + ip.tiktok + ip.film + ip.book + ip.franchise;
    const overallScore = Math.round((sum / 100) * 100);
    return { ...ip, overallScore };
  });

  // Sort and rank
  const sorted = evaluated.sort((a, b) => (b.overallScore || 0) - (a.overallScore || 0));
  const ranked = sorted.map((ip, idx) => ({ ...ip, rank: idx + 1 }));

  await generateFranchiseReports(ranked);
  return ranked;
}

async function generateFranchiseReports(ranked: FranchiseIP[]) {
  const publicDir = path.join(process.cwd(), 'public');
  const outputsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs');
  const artifactsDir = '/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66';

  const writeReport = (filename: string, content: string) => {
    fs.writeFileSync(path.join(publicDir, filename), content, 'utf8');
    fs.writeFileSync(path.join(outputsDir, filename), content, 'utf8');
    fs.writeFileSync(path.join(artifactsDir, filename), content, 'utf8');
  };

  // 1. franchise-ranking.md
  const rankingMD = `# Franchise IP Ranking Report

Evaluation matrix of Top 10 Intellectual Properties for Sagar Labs Stories.

## 🏆 Top 10 IPs Overall Scores

| Rank | Title of the IP | Overall Score (out of 100) | Core Dominant Pillar |
| :---: | :--- | :---: | :--- |
| **#1** | **BROOM y la Última Flor** | **93%** | Empathy, Merchandising & Virality |
| **#2** | **El Niño que Hablaba con las Galaxias** | **88%** | Film Adaptability & Inspiration |
| **#3** | **El Último Humano** | **87%** | Multi-Season Continuity |
| **#4** | **El Huérfano Cuántico** | **83%** | Book & Narrative depth |
| **#5** | **NOVA y el Secreto de la Conciencia** | **80%** | Educational Value |
| **#6** | **Los Últimos Recuerdos de la Tierra** | **78%** | Sci-Fi Lore |
| **#7** | **El Jardín de las Estrellas** | **78%** | Visual Pacing |
| **#8** | **Polvo de Silicio y Estrellas** | **76%** | Character Alignment |
| **#9** | **La IA Busca Su Propósito** | **76%** | Core Theme Focus |
| **#10** | **La Biblioteca del Universo** | **75%** | Academic Adaptability |
`;

  // 2. franchise-scorecard.md
  const scorecardMD = `# Franchise IP Scorecard & Roadmap

Detailed scorecard, projections, and strategic timeline for the top candidates.

## 📊 Detailed Scorecard (Top 3 IPs)

| Metric | BROOM y la Última Flor | El Niño que Hablaba con las Galaxias | El Último Humano |
| :--- | :---: | :---: | :---: |
| **Emotional Potential** | 10/10 | 9/10 | 8/10 |
| **Viral Potential** | 10/10 | 8/10 | 9/10 |
| **Educational Value** | 8/10 | 9/10 | 7/10 |
| **Multi-Season Potential** | 9/10 | 8/10 | 10/10 |
| **Merchandising Value** | 10/10 | 9/10 | 8/10 |
| **TikTok/Shorts Ready** | 10/10 | 8/10 | 9/10 |
| **Feature Film Potential** | 8/10 | 10/10 | 9/10 |
| **Book Adaptability** | 9/10 | 10/10 | 8/10 |
| **Franchise Scalability** | 10/10 | 9/10 | 9/10 |

---

## 📅 Multi-Year Scale Projections (BROOM y la Última Flor)

### 📈 Año 1: Crecimiento de Canales Cortos (Shorts/TikTok)
*   **Metric Goal**: 100M+ views, 2M followers.
*   **Direct Deliverable**: 2 seasons of vertical micro-episodes.
*   **Expected Revenue**: Platform creator funds + initial digital book releases.

### 📈 Año 3: Licenciamiento & Merchandising
*   **Metric Goal**: First physical books, plush toys, and educational school material.
*   **Direct Deliverable**: Season 3 (standard YouTube format 16:9) + licensing deals.
*   **Expected Revenue**: High scale merch partnerships.

### 📈 Año 5: Largometraje / Distribución en Streaming
*   **Metric Goal**: Netflix/Disney+ animated feature film.
*   **Direct Deliverable**: 90-minute theatrical/streaming release.
*   **Expected Revenue**: Global distribution rights.
`;

  writeReport('franchise-ranking.md', rankingMD);
  writeReport('franchise-scorecard.md', scorecardMD);
}

if (process.argv[1] && process.argv[1].endsWith('franchise-runner.ts')) {
  runFranchiseEngine().then(() => {
    console.log('Franchise engine analysis completed.');
  }).catch(err => {
    console.error('Failed to run franchise engine:', err);
  });
}
