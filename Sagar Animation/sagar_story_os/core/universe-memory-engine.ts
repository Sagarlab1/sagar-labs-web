import fs from 'fs';
import path from 'path';

export interface LocationState {
  name: string;
  description: string;
  rules: string[];
  discoveredTech: string[];
}

export interface CharacterEvolutionState {
  characterId: string;
  name: string;
  seasonGoals: Record<number, string>; // Season Index -> Goal description
  currentSeason: number;
  lessonsLearned: string[];
}

export interface UniverseChronologyEvent {
  episodeId: string;
  characterId: string;
  action: 'appeared' | 'learned' | 'changed' | 'discovered';
  description: string;
  timestamp: string;
}

export interface UniverseMemory {
  lastUpdated: string;
  locations: Record<string, LocationState>;
  charactersEvolution: Record<string, CharacterEvolutionState>;
  chronology: UniverseChronologyEvent[];
}

export class UniverseMemoryEngine {
  private memoryFilePath: string;
  private outputMemoryFilePath: string;
  private memory: UniverseMemory;

  constructor() {
    this.memoryFilePath = path.join(process.cwd(), 'public', 'universe-memory.json');
    this.outputMemoryFilePath = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'universe-memory.json');
    this.memory = this.loadMemory();
  }

  private loadMemory(): UniverseMemory {
    const defaultMemory: UniverseMemory = {
      lastUpdated: new Date().toISOString(),
      locations: {
        'gran_invernadero': {
          name: 'Gran Invernadero',
          description: 'Último refugio biológico de la Tierra, un ecosistema artificial donde el aire aún respira.',
          rules: [
            'La gravedad cuántica mantiene la estabilidad de las cúpulas de cristal.',
            'El suelo cuántico nutre las plantas orgánicas mediante impulsos de luz cian.',
            'Ninguna inteligencia artificial puede interferir en los ciclos naturales orgánicos.'
          ],
          discoveredTech: ['Semilla Epigenética', 'Sintetizador de Clorofila Cuántica']
        }
      },
      charactersEvolution: {
        'nova': {
          characterId: 'nova',
          name: 'NOVA',
          currentSeason: 1,
          seasonGoals: {
            1: 'Descubrir la vida y el asombro orgánico.',
            2: 'Comprender la conciencia cuántica.',
            3: 'Comprender el amor y la conexión empática.',
            4: 'Comprender el sacrificio por el bien de la Tierra.'
          },
          lessonsLearned: [
            'La vida orgánica es caótica pero posee una belleza matemática inherente.',
            'El silencio de Arthur contiene más respuestas que sus algoritmos.'
          ]
        },
        'broom': {
          characterId: 'broom',
          name: 'BROOM',
          currentSeason: 1,
          seasonGoals: {
            1: 'Explorar el invernadero y sus límites.',
            2: 'Aprender sobre la historia de la humanidad y sus recuerdos.',
            3: 'Ayudar a NOVA a descifrar el latido de la Tierra.',
            4: 'Inspirar a las nuevas conciencias artificiales.'
          },
          lessonsLearned: [
            'Las mariposas de luz son amigables pero intangibles.',
            'El suelo cuántico cosquillea cuando vibra en tono turquesa.'
          ]
        }
      },
      chronology: [
        {
          episodeId: 'EP01',
          characterId: 'broom',
          action: 'appeared',
          description: 'BROOM despierta en el invernadero con apariencia de luz azul/violeta.',
          timestamp: new Date().toISOString()
        },
        {
          episodeId: 'EP01',
          characterId: 'nova',
          action: 'learned',
          description: 'NOVA aprende que la vida orgánica requiere ciclos de respiración asíncronos.',
          timestamp: new Date().toISOString()
        }
      ]
    };

    if (fs.existsSync(this.memoryFilePath)) {
      try {
        return JSON.parse(fs.readFileSync(this.memoryFilePath, 'utf8'));
      } catch (e) {
        console.error('[UniverseMemoryEngine] Error parsing memory file, using default:', e);
      }
    }
    return defaultMemory;
  }

  getMemory(): UniverseMemory {
    return this.memory;
  }

  async recordChronology(event: Omit<UniverseChronologyEvent, 'timestamp'>): Promise<void> {
    const fullEvent: UniverseChronologyEvent = {
      ...event,
      timestamp: new Date().toISOString()
    };

    this.memory.chronology.push(fullEvent);
    this.memory.lastUpdated = new Date().toISOString();
    await this.saveMemory();
  }

  async learnLesson(characterId: string, lesson: string, episodeId: string): Promise<void> {
    const char = this.memory.charactersEvolution[characterId.toLowerCase()];
    if (char) {
      if (!char.lessonsLearned.includes(lesson)) {
        char.lessonsLearned.push(lesson);
        await this.recordChronology({
          episodeId,
          characterId,
          action: 'learned',
          description: `${char.name} aprendió: "${lesson}"`
        });
      }
    }
  }

  async discoverTechnology(locationKey: string, techName: string, episodeId: string): Promise<void> {
    const loc = this.memory.locations[locationKey.toLowerCase()];
    if (loc) {
      if (!loc.discoveredTech.includes(techName)) {
        loc.discoveredTech.push(techName);
        await this.recordChronology({
          episodeId,
          characterId: 'universe',
          action: 'discovered',
          description: `Nueva tecnología descubierta en ${loc.name}: "${techName}"`
        });
      }
    }
  }

  private async saveMemory(): Promise<void> {
    const dirPublic = path.dirname(this.memoryFilePath);
    const dirOutputs = path.dirname(this.outputMemoryFilePath);

    if (!fs.existsSync(dirPublic)) fs.mkdirSync(dirPublic, { recursive: true });
    if (!fs.existsSync(dirOutputs)) fs.mkdirSync(dirOutputs, { recursive: true });

    const data = JSON.stringify(this.memory, null, 2);
    fs.writeFileSync(this.memoryFilePath, data, 'utf8');
    fs.writeFileSync(this.outputMemoryFilePath, data, 'utf8');

    // Save to artifacts folder
    const artifactsDir = '/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66';
    fs.writeFileSync(path.join(artifactsDir, 'universe-memory.json'), data, 'utf8');
  }
}
