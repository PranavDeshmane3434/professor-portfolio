// Pre-loaded knowledge chunks (generated on first run)
// This file auto-updates when new PDFs detected

export let knowledgeChunks = [];

export function getKnowledgeStats() {
  return {
    totalChunks: knowledgeChunks.length,
    totalSources: new Set(knowledgeChunks.map(c => c.source)).size,
    lastUpdated: new Date().toISOString()
  };
}

