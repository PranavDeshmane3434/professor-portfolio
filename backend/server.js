import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import chatRouter from './routes/chat.js';
import { preloadIntentEmbeddings } from './utils/intentEmbeddings.js';
import { searchKnowledge } from './utils/search.js'; // Triggers embedding load

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api', chatRouter);

// Preload on startup
searchKnowledge('init').catch(console.error); // Load PDF embeddings
preloadIntentEmbeddings().catch(console.error); // Load intent embeddings

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🤖 Semantic RAG Backend: http://localhost:${PORT}`);
  console.log('Ready for semantic queries!');
});

export default app;
