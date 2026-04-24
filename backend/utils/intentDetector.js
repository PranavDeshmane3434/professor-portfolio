import { INTENT_EMBEDDINGS } from './intentEmbeddings.js';
import { generateEmbedding, cosineSimilarity } from './embedding.js';

export async function detectIntent(query) {
  const queryEmbedding = await generateEmbedding(query);
  
  let bestIntent = 'pdf';
  let maxSimilarity = -0.1;
  
  for (const [intent, intentEmbedding] of Object.entries(INTENT_EMBEDDINGS)) {
    const similarity = cosineSimilarity(queryEmbedding, intentEmbedding);
    if (similarity > maxSimilarity) {
      maxSimilarity = similarity;
      bestIntent = intent;
    }
  }
  
  console.log(`Intent: "${bestIntent}" (sim: ${maxSimilarity.toFixed(3)})`);
  return [bestIntent, maxSimilarity];
}

