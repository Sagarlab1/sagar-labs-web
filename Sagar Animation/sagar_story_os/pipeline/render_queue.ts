import { Queue, Worker, Job } from 'bullmq';
import IORedis from 'ioredis';
import { runSagarStoryOS } from '../index.js';

const REDIS_HOST = process.env.REDIS_HOST || '127.0.0.1';
const REDIS_PORT = parseInt(process.env.REDIS_PORT || '6379');

let connection: IORedis | null = null;
let renderQueue: Queue | null = null;
let worker: Worker | null = null;
let isRedisAvailable = false;

// Initialize connection
try {
  connection = new IORedis({
    host: REDIS_HOST,
    port: REDIS_PORT,
    maxRetriesPerRequest: null, // BullMQ requirements
    connectTimeout: 2000,
    lazyConnect: true
  });
  
  // Test connection ping
  connection.connect().then(() => {
    isRedisAvailable = true;
    console.log('[RenderQueue] Connected to Redis successfully. Habling BullMQ.');
    initializeQueue();
  }).catch((err) => {
    console.warn(`[RenderQueue] Redis connection failed: ${err.message}. Falling back to In-Memory Queue.`);
  });
} catch (err: any) {
  console.warn(`[RenderQueue] Redis initialization failed: ${err.message}. Falling back to In-Memory Queue.`);
}

function initializeQueue() {
  if (!connection) return;
  
  renderQueue = new Queue('story-render-queue', { connection });
  
  worker = new Worker('story-render-queue', async (job: Job) => {
    console.log(`[RenderQueue Worker] Starting job ${job.id} for project: ${job.data.projectId}`);
    await runSagarStoryOS(
      job.data.concept,
      job.data.stylePreset,
      job.data.providerName,
      job.data.projectId
    );
    console.log(`[RenderQueue Worker] Completed job ${job.id} for project: ${job.data.projectId}`);
  }, { connection, concurrency: 1 }); // Process 1 film at a time to optimize GPU load

  worker.on('failed', (job, err) => {
    console.error(`[RenderQueue Worker] Job ${job?.id} failed: ${err.message}`);
  });
}

// Public API
export async function enqueueRender(concept: string, stylePreset = 'Pixar Wonder', providerName = 'native', projectId = 'latest'): Promise<string> {
  if (isRedisAvailable && renderQueue) {
    const job = await renderQueue.add('render-story', {
      concept,
      stylePreset,
      providerName,
      projectId
    });
    console.log(`[RenderQueue] Enqueued job ${job.id} for project ${projectId} in BullMQ`);
    return `redis-job-${job.id}`;
  } else {
    // Synchronous execution fallback for systems without running Redis
    console.log(`[RenderQueue] Redis unavailable. Processing project ${projectId} synchronously in-memory...`);
    // Execute asynchronously in Node tick
    setTimeout(async () => {
      try {
        await runSagarStoryOS(concept, stylePreset, providerName, projectId);
      } catch (err: any) {
        console.error(`[RenderQueue In-Memory] Failed to process project ${projectId}:`, err.message);
      }
    }, 0);
    return `inmemory-job-${Date.now()}`;
  }
}
