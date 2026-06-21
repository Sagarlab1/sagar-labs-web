export interface Character {
  id: string;
  nombre: string;
  voz: string;
  
  // IDENTIDAD
  edad?: string;
  historia?: string;
  personalidad: string;
  creencias?: string;
  propósito?: string;
  defectos?: string;
  fortalezas?: string;
  relaciones: string;

  // VISUAL
  apariencia: string; // fallback/summary appearance
  rostro?: string;
  ojos?: string;
  cabello?: string;
  ropa?: string;
  silueta?: string;
  expresiones?: string;

  // EMOCIONAL
  miedos: string;
  deseos?: string;
  traumas?: string;
  evolución: string;

  // NARRATIVO
  arco_completo?: string;
  conflictos?: string;
  objetivos: string;
}

export interface UniverseState {
  key: string;
  value: string;
}

export interface ICharacterStore {
  initialize(): Promise<void>;
  saveCharacter(character: Character): Promise<void>;
  getCharacter(id: string): Promise<Character | null>;
  listCharacters(): Promise<Character[]>;
  saveUniverseState(key: string, value: string): Promise<void>;
  getUniverseState(key: string): Promise<string | null>;
}

