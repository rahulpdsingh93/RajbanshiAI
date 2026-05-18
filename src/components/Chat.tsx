import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Loader2, Paperclip, Mic, Cpu, Volume2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useChat } from '../hooks/useChat';
import { cn } from '../lib/utils';

export const Chat = () => {
  const { messages, sendMessage, loading } = useChat();
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto w-full relative">
      <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar" ref={scrollRef}>
        {messages.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.4)]">
              <Cpu className="text-white" size={32} />
            </div>
            <div>
              <h2 className="text-4xl font-bold tracking-tight text-white mb-2">Omni Chat</h2>
              <p className="text-slate-400 max-w-sm mx-auto">
                Next-gen neural interface for Rajbanshi culture and global intelligence.
              </p>
            </div>
            <div class="grid grid-cols-2 gap-3 mt-4 w-full">
               <div class="bg-white/5 border border-white/5 p-4 rounded-xl hover:bg-white/10 transition-all cursor-pointer text-left group">
                  <h4 class="text-xs font-bold text-orange-400 mb-1 uppercase tracking-wider group-hover:text-orange-300">Heritage Insight</h4>
                  <p class="text-xs text-slate-400">Explore Rajbanshi folk literature roots...</p>
                </div>
                <div class="bg-white/5 border border-white/5 p-4 rounded-xl hover:bg-white/10 transition-all cursor-pointer text-left group">
                  <h4 class="text-xs font-bold text-cyan-400 mb-1 uppercase tracking-wider group-hover:text-cyan-300">Code Genesis</h4>
                  <p class="text-xs text-slate-400">Bootstrap modern React architectures...</p>
                </div>
            </div>
          </motion.div>
        )}

        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "flex gap-4",
              msg.role === 'user' ? "flex-row-reverse" : "flex-row"
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-full border flex items-center justify-center shrink-0",
              msg.role === 'user' 
                ? "bg-slate-800 border-white/10 text-slate-400" 
                : "bg-indigo-600/20 border-indigo-500/30 text-indigo-400"
            )}>
              {msg.role === 'user' ? <span className="text-xs font-bold">RU</span> : <span className="text-xs font-bold">RA</span>}
            </div>
            <div className={cn(
              "max-w-[80%] p-5 rounded-2xl relative group/msg backdrop-blur-md border",
              msg.role === 'user' 
                ? "bg-indigo-600/10 border-indigo-500/20 text-slate-200 rounded-tr-none" 
                : "bg-white/5 border-white/10 text-slate-200 rounded-tl-none"
            )}>
              <div className="markdown-body text-sm leading-relaxed">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
              {msg.role === 'model' && (
                <button 
                  onClick={() => {
                    const utterance = new SpeechSynthesisUtterance(msg.content);
                    window.speechSynthesis.speak(utterance);
                  }}
                  className="absolute -right-8 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-white/5 opacity-0 group-hover/msg:opacity-100 transition-opacity hover:text-cyan-400"
                >
                  <Volume2 size={12} />
                </button>
              )}
            </div>
          </motion.div>
        ))}

        {loading && (
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center animate-pulse">
              <span className="text-indigo-400 font-bold text-xs">RA</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none p-5">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" />
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-8">
        <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-2 flex items-center shadow-2xl focus-within:border-cyan-500/30 transition-all">
          <form onSubmit={handleSubmit} className="flex-1 flex items-center">
            <button type="button" className="p-3 text-slate-500 hover:text-cyan-400 transition-colors">
              <Paperclip size={20} />
            </button>
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Message RajbanshiAI..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-white py-3 px-2 text-sm placeholder:text-slate-500 focus:outline-none"
            />
            <div className="flex items-center gap-2 pr-2">
              <button type="button" className="p-2 text-slate-500 hover:text-white transition-colors">
                <Mic size={20} />
              </button>
              <button 
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-cyan-500 hover:bg-cyan-400 text-black p-3 rounded-2xl transition-all shadow-[0_0_15px_rgba(34,211,238,0.5)] disabled:opacity-50 disabled:grayscale"
              >
                <Send size={18} />
              </button>
            </div>
          </form>
        </div>
        <p className="text-center text-[10px] text-slate-600 mt-4 tracking-wide uppercase">RajbanshiAI v1.0.4. Specialized Cultural Intelligence.</p>
      </div>
    </div>
  );
};
