import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import pg from 'pg';

export class VideoCacheEngine {
  private pool?: pg.Pool;
  private fallbackCachePath: string;

  constructor() {
    this.fallbackCachePath = path.join(process.cwd(), 'Sagar Animation', 'outputs', 'video_cache.json');
    const connectionString = process.env.DATABASE_URL || process.env.PG_URL;
    if (connectionString) {
      this.pool = new pg.Pool({
        connectionString,
        ssl: connectionString.includes('sslmode=require') ? { rejectUnauthorized: false } : false
      });
    } else if (process.env.PGHOST) {
      this.pool = new pg.Pool({
        host: process.env.PGHOST || 'localhost',
        port: parseInt(process.env.PGPORT || '5432'),
        user: process.env.PGUSER || 'postgres',
        password: process.env.PGPASSWORD || '',
        database: process.env.PGDATABASE || 'sagar_story_os'
      });
    }
  }

  private computeHash(prompt: string): string {
    return crypto.createHash('sha256').update(prompt.trim().toLowerCase()).digest('hex');
  }

  async getCachedVideo(prompt: string): Promise<string | null> {
    const hash = this.computeHash(prompt);
    console.log(`[VideoCacheEngine] Checking cache for prompt hash: ${hash}`);

    if (this.pool) {
      try {
        const query = 'SELECT video_url FROM video_cache WHERE prompt_hash = $1';
        const res = await this.pool.query(query, [hash]);
        if (res.rows.length > 0) {
          const videoUrl = res.rows[0].video_url;
          // Check if physical file exists
          const absolutePath = path.join(process.cwd(), 'public', videoUrl);
          if (fs.existsSync(absolutePath)) {
            console.log(`[VideoCacheEngine] Hit! Reusing cached video: ${videoUrl}`);
            return videoUrl;
          }
        }
      } catch (err: any) {
        console.warn('[VideoCacheEngine] Postgres cache fetch failed, falling back:', err.message);
      }
    }

    // Fallback local JSON cache check
    if (fs.existsSync(this.fallbackCachePath)) {
      try {
        const cache = JSON.parse(fs.readFileSync(this.fallbackCachePath, 'utf-8'));
        if (cache[hash]) {
          const videoUrl = cache[hash];
          const absolutePath = path.join(process.cwd(), 'public', videoUrl);
          if (fs.existsSync(absolutePath)) {
            console.log(`[VideoCacheEngine] Fallback Hit! Reusing cached video: ${videoUrl}`);
            return videoUrl;
          }
        }
      } catch (err: any) {
        console.error('[VideoCacheEngine] Error reading local cache:', err.message);
      }
    }

    return null;
  }

  async setCachedVideo(prompt: string, videoUrl: string): Promise<void> {
    const hash = this.computeHash(prompt);
    console.log(`[VideoCacheEngine] Caching prompt hash: ${hash} -> ${videoUrl}`);

    if (this.pool) {
      try {
        const query = `
          INSERT INTO video_cache (prompt_hash, video_url)
          VALUES ($1, $2)
          ON CONFLICT (prompt_hash) DO UPDATE SET video_url = EXCLUDED.video_url;
        `;
        await this.pool.query(query, [hash, videoUrl]);
      } catch (err: any) {
        console.warn('[VideoCacheEngine] Postgres cache save failed:', err.message);
      }
    }

    // Fallback local JSON cache save
    try {
      const outputsDir = path.dirname(this.fallbackCachePath);
      if (!fs.existsSync(outputsDir)) {
        fs.mkdirSync(outputsDir, { recursive: true });
      }

      let cache: Record<string, string> = {};
      if (fs.existsSync(this.fallbackCachePath)) {
        cache = JSON.parse(fs.readFileSync(this.fallbackCachePath, 'utf-8'));
      }
      cache[hash] = videoUrl;
      fs.writeFileSync(this.fallbackCachePath, JSON.stringify(cache, null, 2));
    } catch (err: any) {
      console.error('[VideoCacheEngine] Error writing local cache:', err.message);
    }
  }
}
