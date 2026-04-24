const API_BASE = 'http://localhost:3001/api';

export async function sendMessage(message) {
  try {
    const response = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    
    if (!response.ok) throw new Error('API error');
    
    return await response.json();
  } catch (error) {
    console.error('Chat API error:', error);
    return { 
      answer: 'Backend offline. Use FAQ or refresh. (npm run backend-dev)',
      sources: []
    };
  }
}

