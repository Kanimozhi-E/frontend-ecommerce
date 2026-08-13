import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { sendAssistantMessage } from '../services/aiAssistantApi';
import { ProductCard } from './ProductCard';

const SUGGESTED_PROMPTS = [
  "I need a laptop under ₹60,000 for programming.",
  "Show wireless noise cancelling headphones.",
  "Top rated smartwatches for fitness tracking.",
  "What coupons and active discounts are available?"
];

export const AiChatDrawer = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hello! I'm Aura AI, your personal shopping assistant. Ask me anything to discover top products from our catalog!",
      products: []
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (textToSend) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || loading) return;

    const userMsgId = Date.now().toString();
    const newUserMsg = { id: userMsgId, sender: 'user', text: query };

    setMessages(prev => [...prev, newUserMsg]);
    if (!textToSend) setInputMessage('');
    setLoading(true);
    setError(null);

    try {
      const res = await sendAssistantMessage(query);
      if (res.success && res.data) {
        const assistantMsg = {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: res.data.reply || "Here are matching products from our store:",
          products: Array.isArray(res.data.products) ? res.data.products : []
        };
        setMessages(prev => [...prev, assistantMsg]);
      } else {
        throw new Error(res.message || 'Failed to generate response');
      }
    } catch (err) {
      console.warn('AI Assistant error:', err.message);
      setError(err.message || 'Failed to connect to AI Assistant service. Please try again.');
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: "I encountered a connection issue fetching catalog data. Please check your query or try clicking one of the suggested prompts!",
          isError: true,
          products: []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm transition-opacity">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md border-l border-slate-800 bg-slate-900 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950/40">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                <Bot size={22} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  Aura AI Assistant
                  <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                </h3>
                <p className="text-[11px] text-slate-400">Natural language product discovery</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Canvas */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none shadow-lg font-medium'
                      : msg.isError
                      ? 'bg-red-950/80 border border-red-500/50 text-red-100 rounded-bl-none'
                      : 'bg-slate-800 border border-slate-700 text-slate-100 rounded-bl-none shadow-md'
                  }`}
                >
                  <p>{msg.text}</p>
                </div>

                {/* Embedded Product Cards inside Assistant Response */}
                {msg.sender === 'assistant' && msg.products?.length > 0 && (
                  <div className="w-full mt-3 space-y-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-blue-400 px-1">
                      Retrieved Catalog Matches ({msg.products.length}):
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      {msg.products.map((prod) => (
                        <div key={prod._id} className="scale-95 origin-top">
                          <ProductCard product={prod} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Loading Typing Dots */}
            {loading && (
              <div className="flex items-center space-x-2 p-3 bg-slate-800 border border-slate-700 rounded-2xl w-28 text-slate-300">
                <Bot size={16} className="animate-spin text-blue-400" />
                <span className="text-xs font-semibold">AI thinking...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Prompts Chips */}
          <div className="px-4 py-3 border-t border-slate-800 bg-slate-950/80">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Sparkles size={12} className="text-blue-400" /> Suggested Queries:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  disabled={loading}
                  className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-blue-600/30 text-slate-200 hover:text-white border border-slate-700/80 text-[11px] text-left transition-all line-clamp-1 disabled:opacity-50"
                >
                  "{prompt}"
                </button>
              ))}
            </div>
          </div>

          {/* Input Footer */}
          <div className="p-4 border-t border-slate-800 bg-slate-900">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask AI (e.g. laptop under ₹60,000 for programming)..."
                disabled={loading}
                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="submit"
                disabled={loading || !inputMessage.trim()}
                className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 transition-all shadow-md"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
