import { readFileSync, existsSync } from 'fs';
import { join } from 'path';
import { cosineSimilarity } from 'ai';

interface KnowledgeEntry {
  text: string;
  embedding: number[];
}

const store: KnowledgeEntry[] = (() => {
  const filePath = join(process.cwd(), 'embeddings', 'knowledge.json');
  if (!existsSync(filePath)) return [];
  try {
    const parsed = JSON.parse(readFileSync(filePath, 'utf-8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
})();

export function retrieveRelevantChunks(queryEmbedding: number[], topK = 3): string[] {
  if (store.length === 0) return [];

  const scored = store.map((entry) => ({
    text: entry.text,
    score: cosineSimilarity(queryEmbedding, entry.embedding),
  }));

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((e) => e.text);
}
