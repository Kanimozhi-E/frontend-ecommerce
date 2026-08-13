import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, Sparkles, RefreshCw, Layers } from 'lucide-react';
import { sendAssistantMessage } from '../services/aiAssistantApi';
import { ProductCard } from '../components/ProductCard';

const SAMPLE_PROMPTS = [
  "I need a laptop under ₹60,000 for programming.",
  "Recommend noise cancelling headphones for long travel.",
  "Find smartwatches with health and SpO2 tracking under ₹200.",
  "Are there active coupons or discount deals available?"
];

export const AiAssistantPage = () => {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hello! I am Aura AI, your intelligent shopping companion. Describe what you're looking to buy (e.g. 'I need a laptop under ₹60,000 for programming'), and I will find real matching products from our store catalog.",
      products: []
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (queryText) => {
    const query = queryText || input;
    if (!query.trim() || loading) return;

    const userMsg = { id: Date.now().toString(), sender: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    if (!queryText) setInput('');
    setLoading(true);

    try {
      const res = await sendAssistantMessage(query);
      if (res.success && res.data) {
        const assistantMsg = {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: res.data.reply || "Here are matching products retrieved from our store catalog:",
          products: Array.isArray(res.data.products) ? res.data.products : []
        };
        setMessages(prev => [...prev, assistantMsg]);
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: "I encountered a connection error fetching catalog matches. Please verify backend connection and try again.",
          isError: true,
          products: []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Hero Banner Header */}
      <div className="p-6 sm:p-8 rounded-3xl border border-blue-500/30 bg-slate-900 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold">
            <Sparkles size={14} />
            <span>AI Natural Language Shopping Intelligence</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            AI Shopping Assistant
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Ask for product recommendations in plain English. The AI parses your requirements and retrieves verified in-stock items from our MongoDB catalog.
          </p>
        </div>

        <div className="flex gap-2">
          {SAMPLE_PROMPTS.slice(0, 2).map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(p)}
              className="p-3 rounded-2xl bg-slate-800 hover:border-blue-500/60 text-xs text-slate-200 hover:text-white transition-all text-left max-w-xs border border-slate-700"
            >
              "{p}"
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Canvas */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl flex flex-col h-[650px] overflow-hidden">
        {/* Messages list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-900">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-2xl p-5 rounded-3xl text-xs sm:text-sm leading-relaxed shadow-lg ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none font-medium'
                    : msg.isError
                    ? 'bg-red-950/80 border border-red-500/50 text-red-100 rounded-bl-none'
                    : 'bg-slate-800 border border-slate-700 text-slate-100 rounded-bl-none'
                }`}
              >
                <p>{msg.text}</p>
              </div>

              {/* Product Cards Grid inside Response */}
              {msg.sender === 'assistant' && msg.products?.length > 0 && (
                <div className="w-full max-w-4xl mt-4 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-bold text-blue-400 uppercase tracking-wider">
                    <Layers size={14} />
                    <span>Real Catalog Products Returned ({msg.products.length}):</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {msg.products.map((prod) => (
                      <ProductCard key={prod._id} product={prod} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center space-x-2 p-4 bg-slate-800 border border-slate-700 rounded-2xl w-44 text-slate-300">
              <Bot size={18} className="animate-spin text-blue-400" />
              <span className="text-xs font-bold">Querying catalog...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts Strip */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/80 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0">Try:</span>
          {SAMPLE_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              disabled={loading}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-blue-600/30 text-slate-200 hover:text-white border border-slate-700/80 text-xs shrink-0 transition-all disabled:opacity-50"
            >
              "{prompt}"
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 sm:p-6 border-t border-slate-800 bg-slate-900">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AI (e.g. 'I need a laptop under ₹60,000 for programming')..."
              disabled={loading}
              className="flex-1 bg-slate-800 border border-slate-700 rounded-2xl px-5 py-3.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-inner"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center space-x-2 shadow-xl disabled:opacity-50 transition-all"
            >
              <span>Send Query</span>
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
