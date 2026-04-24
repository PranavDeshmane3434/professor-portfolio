import axios from 'axios';

const OLLAMA_URL = 'http://localhost:11434/api/generate';
const MODEL = 'mistral:7b'; // Your model
const MAX_CONTEXT = 4000; // Token limit

export async function generateAnswer(context, question) {
  if (!context.trim()) {
    return "No relevant information found in professor's documents.";
  }

  // Truncate context to fit model limits
  const truncatedContext = context.length > MAX_CONTEXT 
    ? context.slice(0, MAX_CONTEXT) + '\n\n... (content truncated for response length)'
    : context;

  const prompt = `You are Professor Deshmukh AI Assistant. Answer using ONLY the provided context from her papers and course materials. PDF RAG Search: Courses + Papers.

CONTEXT:
${truncatedContext}

USER QUESTION: ${question}

RULES:
- Use ONLY context above - no external knowledge
- Teaching style: clear, structured, academic
- Lists → bullet points
- Explanations → step-by-step if technical
- If code/algorithms → pseudo-code format
- Be concise but complete
- End with key takeaway if relevant

ANSWER:`;

  try {
    const response = await axios.post(OLLAMA_URL, {
      model: MODEL,
      prompt,
      stream: false,
      options: {
        temperature: 0.1, // Deterministic academic answers
        top_p: 0.9,
        num_predict: 512 // Max response length
      }
    }, {
      timeout: 60000 // 60s for Mistral
    });

    return response.data.response.trim();
  } catch (error) {
    console.error('Ollama error:', error.message);
    return `Technical issue with AI assistant. Raw context: "${context.slice(0, 200)}..."`;
  }
}

export default { generateAnswer };

