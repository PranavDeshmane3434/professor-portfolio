import { Router } from 'express';
import { searchKnowledge } from '../utils/search.js';
import { detectIntent } from '../utils/intentDetector.js';
import { professorProfile, getProfileAnswer } from '../data/profile.js';
import { generateAnswer } from '../utils/llm.js';

const router = Router();

router.post('/chat', async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message required' });
  }

  const [intent, simScore] = await detectIntent(message);
  console.log('Chat intent:', intent, 'score:', simScore.toFixed(3));
  
  let answer, sources = [], confidence;

if (intent !== 'pdf' && simScore > 0.5) {
    // Profile answers (no LLM needed - fast + reliable)
    answer = getProfileAnswer(intent, professorProfile);
    sources = [{ source: 'profile' }];
    confidence = simScore;
  } else {
    // PDF RAG + LLM
    const results = await searchKnowledge(message);
    
    if (results.length === 0) {
      answer = await generateAnswer('', message);
      confidence = 0;
    } else {
      // Build context from top 3 chunks
      const context = results.slice(0, 3)
        .map(r => `📄 ${r.source} (p${r.page}):\n${r.text}`)
        .join('\n\n---\n\n');
      
      answer = await generateAnswer(context, message);
      sources = results.slice(0, 3).map(r => ({ source: r.source }));
      confidence = results[0].score;
      
      console.log(`📊 RAG: ${sources.length} sources, top score: ${confidence.toFixed(3)}`);
    }
  }

  res.json({
    answer,
    sources,
    confidence: Math.round(confidence * 100) / 100
  });
});

export default router;

