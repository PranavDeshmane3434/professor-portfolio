import { useState, useRef, useEffect } from 'react';
import { sendMessage } from '../api/chat.js';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { type: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await sendMessage(userMsg);
      setMessages(prev => [...prev, { 
        type: 'bot', 
        text: response.answer,
        sources: response.sources,
        confidence: response.confidence 
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        type: 'bot', 
        text: 'Sorry, having trouble connecting to backend. Try "research" or "federated". Backend: http://localhost:3001'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center text-2xl"
        title="Professor Assistant"
      >
        💬
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-96 h-[500px] bg-slate-900 border-2 border-slate-700 rounded-2xl shadow-2xl backdrop-blur-md overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-lg">
                🤖
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">Professor Deshmukh AI Assistant</h3>
                <p className="text-indigo-100 text-sm opacity-0">PDF RAG Search: Courses + Papers</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white text-xl font-bold transition-colors"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-slate-900/50 space-y-3">
            {messages.length === 0 ? (
              <div className="text-center text-slate-400 mt-8 p-8">
                <div className="text-2xl mb-4">📚</div>
                <p className="opacity-0">Ask about research, federated, algorithms unit1</p>
              </div>
            ) : (
              messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl shadow-lg ${
                    msg.type === 'user'
                      ? 'bg-indigo-600 text-white ml-8'
                      : 'bg-slate-800/50 text-slate-200 border border-slate-700 mr-8'
                  }`}>
                    <p>{msg.text}</p>
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-slate-600 text-xs opacity-80">
                        📄 Sources: {msg.sources.map(s => s.source).join(', ')}
                        {msg.confidence && ` (Confidence: ${(msg.confidence*100).toFixed(0)}%)`}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-2xl mr-8 text-slate-400 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-slate-600 border-t-indigo-500 rounded-full animate-spin"></div>
                    Professor Assistant is searching PDFs...
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="p-4 border-t border-slate-700 bg-slate-900/50">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isLoading ? '' : "Ask about ML, algorithms, federated learning..."}
                disabled={isLoading}
                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 flex-shrink-0"
              >
                {isLoading ? '⏳' : '➤'}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;

