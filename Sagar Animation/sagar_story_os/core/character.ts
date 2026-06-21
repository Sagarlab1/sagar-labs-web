import { ICharacterStore, Character } from '../db/character_store.js';
import fs from 'fs';
import path from 'path';

export class CharacterEngine {
  constructor(private store: ICharacterStore) {}

  async createCharacter(char: Omit<Character, 'id'>): Promise<Character> {
    const id = char.nombre.toLowerCase().replace(/\s+/g, '_');
    
    // Check if character already exists
    const existing = await this.getCharacter(id);
    if (existing) {
      console.log(`[CharacterEngine] Character already exists: ${char.nombre}. Reusing.`);
      return existing;
    }

    const fullChar: Character = { id, ...char };
    await this.store.saveCharacter(fullChar);
    await this.exportBible();
    return fullChar;
  }

  async getCharacter(id: string): Promise<Character | null> {
    return this.store.getCharacter(id);
  }

  async findCompatibleCharacter(nombre: string): Promise<Character | null> {
    const list = await this.store.listCharacters();
    const normalized = nombre.toLowerCase().trim();
    for (const char of list) {
      if (char.nombre.toLowerCase().trim() === normalized || char.id === normalized) {
        return char;
      }
    }
    return null;
  }

  async updateEvolution(id: string, newEvolution: string): Promise<void> {
    const char = await this.getCharacter(id);
    if (char) {
      char.evolución = newEvolution;
      await this.store.saveCharacter(char);
      await this.exportBible();
    }
  }

  async updatePersonality(id: string, newPersonality: string): Promise<void> {
    const char = await this.getCharacter(id);
    if (char) {
      char.personalidad = newPersonality;
      await this.store.saveCharacter(char);
      await this.exportBible();
    }
  }

  async updateRelationships(id: string, relationshipNote: string): Promise<void> {
    const char = await this.getCharacter(id);
    if (char) {
      char.relaciones = relationshipNote;
      await this.store.saveCharacter(char);
      await this.exportBible();
    }
  }

  async updateV3Profile(id: string, updates: Partial<Omit<Character, 'id' | 'nombre'>>): Promise<void> {
    const char = await this.getCharacter(id);
    if (char) {
      Object.assign(char, updates);
      await this.store.saveCharacter(char);
      await this.exportBible();
    }
  }

  async exportBible(): Promise<void> {
    const list = await this.store.listCharacters();
    const bibleData: Record<string, Character> = {};
    for (const char of list) {
      bibleData[char.id] = char;
    }

    const outputsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs');
    const publicDir = path.join(process.cwd(), 'public', 'projects');

    if (!fs.existsSync(outputsDir)) fs.mkdirSync(outputsDir, { recursive: true });
    if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });

    // Output file as character-bible.json in outputs and projects public dir
    fs.writeFileSync(path.join(outputsDir, 'character-bible.json'), JSON.stringify(bibleData, null, 2));
    fs.writeFileSync(path.join(publicDir, 'character-bible.json'), JSON.stringify(bibleData, null, 2));
    console.log(`[CharacterEngine] Exported character-bible.json successfully to outputs/ and public/projects/`);
  }
}


