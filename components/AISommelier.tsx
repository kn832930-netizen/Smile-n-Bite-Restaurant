import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Wine } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

export const AISommelier: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Bonjour! I am Lumi, your AI Sommelier. How may I assist you with our menu or wine pairings today?",
      timestamp: Date.now()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue.trim();
    setInputValue('');
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', text: userText, timestamp: Date.now() }]);
    setIsLoading(true);

    // Get AI response
    const aiText = await getGeminiResponse(userText);
    
    setIsLoading(false);
    setMessages(prev => [...prev, { role: 'model', text: aiText, timestamp: Date.now() }]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 bg-gold-500 text-stone-950 p-4 rounded-full shadow-lg shadow-gold-500/30 transition-transform hover:scale-110 duration-300 ${isOpen ? 'scale-0' : 'scale-100'}`}
      >
        <div className="relative">
          <Sparkles className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
        </div>
      </button>

      {/* Chat Window */}
      <div 
        className={`fixed bottom-0 right-0 md:bottom-6 md:right-6 z-50 w-full md:w-96 bg-stone-950 border border-stone-800 shadow-2xl md:rounded-2xl flex flex-col transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'h-[600px] opacity-100 translate-y-0' : 'h-0 opacity-0 translate-y-12 pointer-events-none'}`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-stone-900 to-stone-800 p-4 border-b border-stone-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gold-500/10 rounded-full border border-gold-500/30">
              <Wine className="w-5 h-5 text-gold-500" />
            </div>
            <div>
              <h3 className="font-serif font-semibold text-stone-100">Lumi AI</h3>
              <p className="text-[10px] uppercase tracking-wider text-stone-400">Sommelier & Concierge</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-stone-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-950">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-stone-800 text-stone-100 rounded-br-sm' 
                    : 'bg-gold-500/10 border border-gold-500/20 text-stone-200 rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gold-500/5 border border-gold-500/10 p-4 rounded-2xl rounded-bl-sm flex gap-2 items-center">
                <span className="w-2 h-2 bg-gold-500 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gold-500 rounded-full animate-bounce delay-75"></span>
                <span className="w-2 h-2 bg-gold-500 rounded-full animate-bounce delay-150"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-stone-900 border-t border-stone-800">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask for a wine pairing..."
              className="flex-1 bg-stone-950 border border-stone-800 rounded-lg px-4 py-2 text-sm text-stone-200 focus:border-gold-500 focus:outline-none"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !inputValue.trim()}
              className="bg-gold-500 text-stone-950 p-2 rounded-lg hover:bg-gold-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
