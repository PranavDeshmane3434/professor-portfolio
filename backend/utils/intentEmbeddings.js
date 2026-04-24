import { generateEmbedding } from './embedding.js';

const INTENT_EMBEDDINGS = {
  profile: null,
  subjects: null,
  qualifications: null
};

const INTENT_SAMPLES = {
  publications: [
    "list research papers",
    "publications list", 
    "professor publications",
    "research papers list",
    "what papers has professor published",
    "list publications",
    "show publications"
  ],
  research: [
    "research areas",
    "area of interest", 
    "research interests",
    "professor research",
    "research topics",
    "field of research"
  ],
  contact: [
    "email",

    "contact info",
    "phone number",
    "office",
    "contact details",
    "how to contact professor",
    "email address",
    "professor email"
  ],
  profile: [
    "who is the professor deshmukh",

    "tell me about the professor",
    "professor background",
    "who are you talking about"
  ],
  subjects: [
    "what subjects does professor teach",
    "courses taught by professor",
    "teaching subjects list",
    "classes professor handles"
  ],
  qualifications: [
    "professor qualifications",
    "education background of professor",
    "professor degrees phd",
    "academic qualifications"
  ]
};

async function preloadIntentEmbeddings() {
  console.log('🔄 Preloading intent embeddings...');
  
  for (const [intent, samples] of Object.entries(INTENT_SAMPLES)) {
    const sampleEmbeds = await Promise.all(samples.map(generateEmbedding));
    // Average embedding across all samples
    const avgEmbedding = new Array(sampleEmbeds[0].length).fill(0);
    for (const embed of sampleEmbeds) {
      for (let i = 0; i < embed.length; i++) {
        avgEmbedding[i] += embed[i] / sampleEmbeds.length;
      }
    }
    INTENT_EMBEDDINGS[intent] = avgEmbedding;
    console.log(`  ${intent}: ready (${samples.length} samples)`);
  }
}

export { INTENT_EMBEDDINGS, preloadIntentEmbeddings };

