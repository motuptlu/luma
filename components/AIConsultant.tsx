import React, { useState, useRef, useEffect } from 'react';
import { X, Sparkles, Send } from 'lucide-react';
import { ChatMessage } from '../types';
import { getAIResponse } from '../services/geminiService';

interface AIConsultantProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIConsultant: React.FC<AIConsultantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Welcome to Lumina. I am Aura, your personal aesthetic consultant. How may I assist you in curating your look today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const contextHistory = messages.map(m => ({ role: m.role, text: m.text }));
      const reply = await getAIResponse(input, contextHistory);
      setMessages(prev => [...prev, { role: 'model', text: reply }]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 animate-fade-in">
      <div className="bg-[#FDFCFB]/95 backdrop-blur-xl w-full max-w-lg h-[90vh] sm:h-[650px] shadow-2xl flex flex-col sm:rounded-xl overflow-hidden border border-white/40 relative">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-lumina-200 to-lumina-100 p-5 flex justify-between items-center border-b border-white/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm relative">
              <Sparkles className="w-5 h-5 text-lumina-600" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border border-white"></span>
            </div>
            <div>
              <h3 className="font-serif text-xl text-lumina-900 leading-none">Aura</h3>
              <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-lumina-600">Lumina Concierge</span>
            </div>
          </div>
          <button onClick={onClose} className="text-lumina-800 hover:text-lumina-500 transition-colors p-2 hover:bg-white/50 rounded-full">
            <X size={20} />
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/subtle-white-feathers.png')]">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[85%] p-5 text-sm font-sans leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-lumina-900 text-white rounded-2xl rounded-tr-sm' 
                    : 'bg-white text-lumina-900 border border-lumina-100 rounded-2xl rounded-tl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
             <div className="flex justify-start animate-pulse">
               <div className="bg-white px-5 py-4 rounded-2xl rounded-tl-sm shadow-sm border border-lumina-100 flex gap-1.5 items-center">
                 <span className="font-serif italic text-xs text-lumina-400">Thinking</span>
                 <span className="w-1 h-1 bg-lumina-400 rounded-full animate-bounce"></span>
                 <span className="w-1 h-1 bg-lumina-400 rounded-full animate-bounce delay-75"></span>
                 <span className="w-1 h-1 bg-lumina-400 rounded-full animate-bounce delay-150"></span>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-5 bg-white border-t border-lumina-100 flex gap-3 items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about cuts, color, or availability..."
            className="flex-1 bg-lumina-50/50 border border-lumina-200 rounded-full px-6 py-4 text-sm font-sans focus:outline-none focus:border-lumina-400 focus:bg-white transition-all placeholder-lumina-300"
          />
          <button 
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-lumina-900 text-white p-4 rounded-full hover:bg-lumina-700 transition-all disabled:opacity-50 shadow-md hover:shadow-lg"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIConsultant;