import fs from 'fs';
import path from 'path';
import pg from 'pg';
import { ICharacterStore, Character } from './character_store.js';

export class PostgresStore implements ICharacterStore {
  private pool: pg.Pool;

  constructor() {
    const connectionString = process.env.DATABASE_URL || process.env.PG_URL;
    if (connectionString) {
      this.pool = new pg.Pool({
        connectionString,
        ssl: connectionString.includes('sslmode=require') ? { rejectUnauthorized: false } : false
      });
    } else {
      // Fallback to standard environment variables or local postgres defaults
      this.pool = new pg.Pool({
        host: process.env.PGHOST || 'localhost',
        port: parseInt(process.env.PGPORT || '5432'),
        user: process.env.PGUSER || 'postgres',
        password: process.env.PGPASSWORD || '',
        database: process.env.PGDATABASE || 'sagar_story_os'
      });
    }
  }

  async initialize(): Promise<void> {
    try {
      // Test connection
      await this.pool.query('SELECT 1');
      console.log('[PostgresStore] Connected to PostgreSQL database successfully.');

      // Load and execute migrations
      const migrationPath = path.join(process.cwd(), 'Sagar Animation', 'sagar_story_os', 'db', 'migrations.sql');
      if (fs.existsSync(migrationPath)) {
        const migrationSql = fs.readFileSync(migrationPath, 'utf-8');
        await this.pool.query(migrationSql);
        console.log('[PostgresStore] Database migrations executed successfully.');
      }
    } catch (err: any) {
      console.warn(`[PostgresStore] Failed to initialize PostgreSQL: ${err.message}. Ensure your database is running and configuration is correct.`);
      throw err;
    }
  }

  async saveCharacter(character: Character): Promise<void> {
    const query = `
      INSERT INTO characters (id, nombre, apariencia, voz, personalidad, objetivos, miedos, relaciones, evolucion)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      ON CONFLICT (id) DO UPDATE SET
        nombre = EXCLUDED.nombre,
        apariencia = EXCLUDED.apariencia,
        voz = EXCLUDED.voz,
        personalidad = EXCLUDED.personalidad,
        objetivos = EXCLUDED.objetivos,
        miedos = EXCLUDED.miedos,
        relaciones = EXCLUDED.relaciones,
        evolucion = EXCLUDED.evolucion;
    `;
    await this.pool.query(query, [
      character.id,
      character.nombre,
      character.apariencia,
      character.voz,
      character.personalidad,
      character.objetivos,
      character.miedos,
      character.relaciones,
      character.evolución
    ]);
    this.syncBiblesLocally();
  }

  async getCharacter(id: string): Promise<Character | null> {
    const query = 'SELECT * FROM characters WHERE id = $1';
    const res = await this.pool.query(query, [id]);
    if (res.rows.length === 0) return null;
    const row = res.rows[0];
    return {
      id: row.id,
      nombre: row.nombre,
      apariencia: row.apariencia,
      voz: row.voz,
      personalidad: row.personalidad,
      objetivos: row.objetivos,
      miedos: row.miedos,
      relaciones: row.relaciones,
      evolución: row.evolucion
    };
  }

  async listCharacters(): Promise<Character[]> {
    const query = 'SELECT * FROM characters';
    const res = await this.pool.query(query);
    return res.rows.map(row => ({
      id: row.id,
      nombre: row.nombre,
      apariencia: row.apariencia,
      voz: row.voz,
      personalidad: row.personalidad,
      objetivos: row.objetivos,
      miedos: row.miedos,
      relaciones: row.relaciones,
      evolución: row.evolucion
    }));
  }

  async saveUniverseState(key: string, value: string): Promise<void> {
    const query = `
      INSERT INTO universe_state (key, value)
      VALUES ($1, $2)
      ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
    `;
    await this.pool.query(query, [key, value]);
    this.syncBiblesLocally();
  }

  async getUniverseState(key: string): Promise<string | null> {
    const query = 'SELECT value FROM universe_state WHERE key = $1';
    const res = await this.pool.query(query, [key]);
    if (res.rows.length === 0) return null;
    return res.rows[0].value;
  }

  // Helper to sync PostgreSQL data to character_bible.json and universe_bible.json locally for visualizers
  private async syncBiblesLocally(): Promise<void> {
    try {
      const outputsDir = path.join(process.cwd(), 'Sagar Animation', 'outputs');
      if (!fs.existsSync(outputsDir)) {
        fs.mkdirSync(outputsDir, { recursive: true });
      }

      // Sync character bible
      const chars = await this.listCharacters();
      const charMap: Record<string, Character> = {};
      for (const c of chars) {
        charMap[c.id] = c;
      }
      fs.writeFileSync(path.join(outputsDir, 'character_bible.json'), JSON.stringify({ characters: charMap }, null, 2));

      // Sync universe bible
      const res = await this.pool.query('SELECT * FROM universe_state');
      const universeMap: Record<string, string> = {};
      for (const row of res.rows) {
        universeMap[row.key] = row.value;
      }

      const cronologia: any[] = [];
      const eventos: any[] = [];
      const ubicaciones: Record<string, string> = {};
      const tecnologia: Record<string, string> = {};
      const reglas: Record<string, string> = {};

      for (const [key, value] of Object.entries(universeMap)) {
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

      cronologia.sort((a, b) => (a.timeIndex || 0) - (b.timeIndex || 0));

      const universeBible = {
        cronología: cronologia,
        eventos: eventos,
        ubicaciones: ubicaciones,
        tecnología: tecnologia,
        reglas_del_universo: reglas
      };

      fs.writeFileSync(path.join(outputsDir, 'universe_bible.json'), JSON.stringify(universeBible, null, 2));
    } catch (err: any) {
      console.error('[PostgresStore] Error syncing local bibles:', err.message);
    }
  }
}
