import { loadPDFs } from "./pdfLoader.js";
import { generateEmbedding, cosineSimilarity } from "./embedding.js";

let knowledge = [];
let ready = false;

/**
 * =========================
 * 🚀 MAIN SEARCH
 * =========================
 */
export async function searchKnowledge(query) {
  if (!ready) {
    knowledge = await loadPDFs();

    for (let i = 0; i < knowledge.length; i++) {
      knowledge[i].embedding = await generateEmbedding(knowledge[i].text);
    }

    ready = true;
  }

  const queryEmbedding = await generateEmbedding(query);

  /**
   * =========================
   * 📊 SCORE ALL CHUNKS
   * =========================
 */
  let scored = knowledge.map((doc) => {
    return {
      ...doc,
      score: cosineSimilarity(queryEmbedding, doc.embedding),
    };
  });

  /**
   * =========================
   * 🔥 FILTER LOW QUALITY
   * =========================
 */
  scored = scored.filter((d) => d.score > 0.35);

  /**
   * =========================
   * 🔝 TAKE TOP CANDIDATES
   * =========================
 */
  scored.sort((a, b) => b.score - a.score);

  const top = scored.slice(0, 8);

  /**
   * =========================
   * 🧠 DIVERSITY FILTER (IMPORTANT FIX)
   * prevents same PDF dominating results
   * =========================
 */
  const diversified = [];
  const seenSources = new Set();

  for (const item of top) {
    if (!seenSources.has(item.source)) {
      diversified.push(item);
      seenSources.add(item.source);
    }

    if (diversified.length === 3) break;
  }

  return diversified;
}