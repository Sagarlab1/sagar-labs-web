import { SQLiteStore } from './db/sqlite_store.js';
import { HermesCore } from './core/hermes.js';

async function testStyleDifferences() {
  console.log('=====================================================');
  console.log('🎬 TESTING CINEMATIC ENGINE STYLE DIFFERENCES 🎬');
  console.log('=====================================================\n');

  const store = new SQLiteStore();
  await store.initialize();

  const hermes = new HermesCore({ store });

  const concept = "NOVA despierta en un universo digital infinito";

  console.log('Generating with Pixar Wonder...');
  const resPixar = await hermes.planAndGenerateStory(concept, 'Pixar Wonder');

  console.log('\nGenerating with AI Awakening...');
  const resAwakening = await hermes.planAndGenerateStory(concept, 'AI Awakening');

  console.log('\n--- COMPARISON ---');
  console.log(`Pixar Wonder SHOT 1 Prompt:\n -> "${resPixar.shot_list[0].video_prompt}"`);
  console.log(`AI Awakening SHOT 1 Prompt:\n -> "${resAwakening.shot_list[0].video_prompt}"`);

  const diff = resPixar.shot_list[0].video_prompt !== resAwakening.shot_list[0].video_prompt;
  console.log(`\nPrompts are different: ${diff ? '✅ YES' : '❌ NO'}`);

  if (diff) {
    console.log('\n🎉 SUCCESS: Different presets successfully produce different cinematic prompts for the same concept!');
  } else {
    throw new Error('FAILED: Same concept produced identical prompts despite different presets.');
  }
}

testStyleDifferences().catch(console.error);
