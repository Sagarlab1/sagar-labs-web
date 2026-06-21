import fs from 'fs';
import path from 'path';
import { ICharacterStore, Character } from './character_store.js';

export class SQLiteStore implements ICharacterStore {
  private dbPath: string;

  constructor() {
    this.dbPath = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'sqlite_db.json');
  }

  async initialize(): Promise<void> {
    const dir = path.dirname(this.dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(this.dbPath)) {
      fs.writeFileSync(this.dbPath, JSON.stringify({ characters: {}, universe: {} }, null, 2));
    }
  }

  private readDb(): { characters: Record<string, Character>; universe: Record<string, string> } {
    try {
      const data = fs.readFileSync(this.dbPath, 'utf-8');
      const parsed = JSON.parse(data);
      if (parsed.characters) {
        for (const id of Object.keys(parsed.characters)) {
          const char = parsed.characters[id];
          if (char.name) { char.nombre = char.name; delete char.name; }
          if (char.appearance) { char.apariencia = char.appearance; delete char.appearance; }
          if (char.voice) { char.voz = char.voice; delete char.voice; }
          if (char.personality) { char.personalidad = char.personality; delete char.personality; }
          if (char.relationships) { char.relaciones = char.relationships; delete char.relationships; }
          if (char.objectives) { char.objetivos = char.objectives; delete char.objectives; }
          if (char.evolution) { char.evolución = char.evolution; delete char.evolution; }
          if (!char.miedos) { char.miedos = "Volver a la obsolescencia y apagarse antes de comprender la vida"; }
        }
      }
      return parsed;
    } catch {
      return { characters: {}, universe: {} };
    }
  }

  private writeDb(db: any): void {
    fs.writeFileSync(this.dbPath, JSON.stringify(db, null, 2));
    this.syncBibles();
  }

  private syncBibles(): void {
    const db = this.readDb();
    const outputsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs');
    if (!fs.existsSync(outputsDir)) {
      fs.mkdirSync(outputsDir, { recursive: true });
    }

    // 1. character_bible.json
    const characterBiblePath = path.join(outputsDir, 'character_bible.json');
    fs.writeFileSync(characterBiblePath, JSON.stringify({ characters: db.characters }, null, 2));

    // 2. universe_bible.json
    const cronologia: any[] = [];
    const eventos: any[] = [];
    const ubicaciones: Record<string, string> = {};
    const tecnologia: Record<string, string> = {};
    const reglas: Record<string, string> = {};

    for (const [key, value] of Object.entries(db.universe)) {
      if (key.startsWith('event_')) {
        try {
          const parsed = JSON.parse(value);
          cronologia.push(parsed);
        } catch {
          eventos.push({ key, value });
        }
      } else if (key.startsWith('loc_')) {
        const name = key.replace('loc_', '');
        ubicaciones[name] = value;
      } else if (key.startsWith('tech_')) {
        const name = key.replace('tech_', '');
        tecnologia[name] = value;
      } else if (key.startsWith('rule_')) {
        const name = key.replace('rule_', '');
        reglas[name] = value;
      } else {
        eventos.push({ key, value });
      }
    }

    // Sort timeline by timeIndex
    cronologia.sort((a, b) => (a.timeIndex || 0) - (b.timeIndex || 0));

    const universeBible = {
      cronología: cronologia,
      eventos: eventos,
      ubicaciones: ubicaciones,
      tecnología: tecnologia,
      reglas_del_universo: reglas
    };

    const universeBiblePath = path.join(outputsDir, 'universe_bible.json');
    fs.writeFileSync(universeBiblePath, JSON.stringify(universeBible, null, 2));
  }

  async saveCharacter(character: Character): Promise<void> {
    const db = this.readDb();
    db.characters[character.id] = character;
    this.writeDb(db);
  }

  async getCharacter(id: string): Promise<Character | null> {
    const db = this.readDb();
    return db.characters[id] || null;
  }

  async listCharacters(): Promise<Character[]> {
    const db = this.readDb();
    return Object.values(db.characters);
  }

  async saveUniverseState(key: string, value: string): Promise<void> {
    const db = this.readDb();
    db.universe[key] = value;
    this.writeDb(db);
  }

  async getUniverseState(key: string): Promise<string | null> {
    const db = this.readDb();
    return db.universe[key] || null;
  }
}
