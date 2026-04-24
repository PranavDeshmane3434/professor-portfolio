import { pipeline, env } from '@xenova/transformers';

// Set to use WebGPU if available (faster)
env.allowLocalModels = false;
env.allowRemoteModels = true;

let embedder;

async function initEmbedder() {
  if (!embedder) {
    embedder = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
    console.log('✅ Semantic embedder loaded (384-dim)');
  }
  return embedder;
}

export async function generateEmbedding(text) {
  try {
    const model = await initEmbedder();
    const output = await model(text, { pooling: 'mean', normalize: true });
    return Array.from(output.data);
  } catch (error) {
    console.error('Embedding error:', error.message);
    return new Array(384).fill(0); // fallback
  }
}

export function cosineSimilarity(vecA, vecB) {
  let dotProduct = 0, normA = 0, normB = 0;
  
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] ** 2;
    normB += vecB[i] ** 2;
  }
  
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

