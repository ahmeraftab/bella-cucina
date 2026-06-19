import dotenv from 'dotenv';
import { resolve } from 'path';
dotenv.config({ path: resolve(process.cwd(), '.env.local') });

import { google } from '@ai-sdk/google';
import { embedMany } from 'ai';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import { knowledgeChunks } from '../src/data/restaurant';

async function main() {
  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) {
    console.error('❌ GOOGLE_GENERATIVE_AI_API_KEY is not set in your environment.');
    console.error('   Create a .env.local file with: GOOGLE_GENERATIVE_AI_API_KEY=your_key_here');
    process.exit(1);
  }

  console.log(`🚀 Generating embeddings for ${knowledgeChunks.length} knowledge chunks...`);

  const batchSize = 10;
  const allEmbeddings: { text: string; embedding: number[] }[] = [];

  for (let i = 0; i < knowledgeChunks.length; i += batchSize) {
    const batch = knowledgeChunks.slice(i, i + batchSize);
    const batchNum = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(knowledgeChunks.length / batchSize);
    console.log(`   Processing batch ${batchNum}/${totalBatches}...`);

    const { embeddings } = await embedMany({
      model: google.embedding('gemini-embedding-001'),
      values: batch,
    });

    for (let j = 0; j < batch.length; j++) {
      allEmbeddings.push({ text: batch[j], embedding: embeddings[j] });
    }
  }

  const outputDir = join(process.cwd(), 'embeddings');
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, 'knowledge.json');
  writeFileSync(outputPath, JSON.stringify(allEmbeddings, null, 2));

  console.log(`✅ Done! Generated ${allEmbeddings.length} embeddings → embeddings/knowledge.json`);
}

main().catch((err) => {
  console.error('Error generating embeddings:', err);
  process.exit(1);
});
