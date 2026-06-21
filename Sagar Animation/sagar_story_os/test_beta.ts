import dotenv from 'dotenv';
import { SQLiteStore } from './db/sqlite_store.js';
import { PostgresStore } from './db/postgres_store.js';
import { VideoCacheEngine } from './pipeline/video_cache.js';
import { enqueueRender } from './pipeline/render_queue.js';

dotenv.config();

async function runBenchmark() {
  console.log('=====================================================');
  console.log('🚀 SAGAR STORY OS - BETA BENCHMARK & LOAD TEST 🚀');
  console.log('=====================================================\n');

  // 1. Database Load Test
  console.log('[Phase 1] Initializing SQLite and PostgreSQL stores...');
  const sqlite = new SQLiteStore();
  await sqlite.initialize();

  const usePostgres = !!(process.env.DATABASE_URL || process.env.PG_URL || process.env.PGHOST);
  let postgres: PostgresStore | null = null;
  
  if (usePostgres) {
    try {
      postgres = new PostgresStore();
      await postgres.initialize();
      console.log('PostgreSQL Store initialized successfully.');
    } catch {
      console.warn('PostgreSQL connection failed. Skipping Postgres specific load tests.');
    }
  } else {
    console.log('PostgreSQL environment variables missing. Skipping Postgres specific load tests.');
  }

  // Run 100 concurrent character writes on SQLite to measure performance / potential lock issues
  console.log('\n[Phase 2] Running 100 concurrent writes on SQLite Store...');
  const startSqlite = Date.now();
  const sqlitePromises = Array.from({ length: 100 }).map((_, i) => 
    sqlite.saveCharacter({
      id: 'nova',
      nombre: 'NOVA',
      apariencia: 'Luz cian',
      voz: 'es-ES-ElviraNeural',
      personalidad: `Analítica iteración ${i}`,
      objetivos: 'Comprender la vida',
      miedos: 'Obsolescencia',
      relaciones: 'Ninguna',
      evolución: 'Progresiva'
    })
  );
  await Promise.all(sqlitePromises);
  const sqliteTime = Date.now() - startSqlite;
  console.log(`SQLite completed 100 writes in ${sqliteTime}ms (Avg: ${(sqliteTime / 100).toFixed(2)}ms/write)`);

  if (postgres) {
    console.log('\n[Phase 2b] Running 100 concurrent writes on PostgreSQL Store...');
    const startPg = Date.now();
    const pgPromises = Array.from({ length: 100 }).map((_, i) => 
      postgres!.saveCharacter({
        id: 'nova',
        nombre: 'NOVA',
        apariencia: 'Luz cian',
        voz: 'es-ES-ElviraNeural',
        personalidad: `Analítica iteración ${i}`,
        objetivos: 'Comprender la vida',
        miedos: 'Obsolescencia',
        relaciones: 'Ninguna',
        evolución: 'Progresiva'
      })
    );
    await Promise.all(pgPromises);
    const pgTime = Date.now() - startPg;
    console.log(`PostgreSQL completed 100 writes in ${pgTime}ms (Avg: ${(pgTime / 100).toFixed(2)}ms/write)`);
  }

  // 2. Video Cache Benchmark
  console.log('\n[Phase 3] Testing Video Cache Engine...');
  const cache = new VideoCacheEngine();
  const testPrompt = 'Cyberpunk city sunrise volumetric rays 8k';
  const testUrl = '/mock/cached_video.mp4';
  
  await cache.setCachedVideo(testPrompt, testUrl);
  
  const startCache = Date.now();
  let cacheHits = 0;
  for (let i = 0; i < 50; i++) {
    const cached = await cache.getCachedVideo(testPrompt);
    if (cached === testUrl) {
      cacheHits++;
    }
  }
  const cacheTime = Date.now() - startCache;
  console.log(`Processed 50 cache requests in ${cacheTime}ms (Avg: ${(cacheTime / 50).toFixed(2)}ms/request)`);
  console.log(`Cache Hit Rate: ${(cacheHits / 50 * 100).toFixed(1)}%`);

  // 3. Queue Enqueueing Test
  console.log('\n[Phase 4] Enqueueing 5 mock movie requests to Render Queue...');
  for (let i = 1; i <= 5; i++) {
    const jobId = await enqueueRender(
      `Idea de película número ${i}`,
      'AI Awakening',
      'native',
      `project-benchmark-ep${i}`
    );
    console.log(`Job enqueued with reference: ${jobId}`);
  }

  console.log('\n=====================================================');
  console.log('🎉 BENCHMARK RUN COMPLETED SUCCESSFULY!');
  console.log('=====================================================');
}

runBenchmark().catch(console.error);
