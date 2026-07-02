'use client';

import { useState, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Terminal } from 'lucide-react';

export default function AgentWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    onToolCall({ toolCall }) {
      if (toolCall.toolName === 'scrollToSection') {
        const { sectionId } = toolCall.args;
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (toolCall.toolName === 'downloadResume') {
        const link = document.createElement('a');
        link.href = '/Resume.pdf';
        link.download = 'Jeevakamal_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-[350px] h-[500px] z-50 rounded-2xl border border-purple-500/30 bg-slate-950/90 backdrop-blur-xl shadow-2xl shadow-purple-900/20 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/20 rounded-full border border-purple-500/50">
                  <Terminal size={18} className="text-purple-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-200">System Agent</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-wider">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 text-slate-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 scrollbar-thin scrollbar-thumb-purple-500/20 scrollbar-track-transparent relative">
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-50 space-y-4">
                  <Bot size={40} className="text-purple-400" />
                  <p className="text-sm text-slate-400">
                    Hello! I'm Jeevakamal's personal agent. I can answer questions or navigate the site for you.
                  </p>
                </div>
              )}
              
              {messages.map(m => (
                <div key={m.id} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.role !== 'user' && (
                    <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0">
                      <Bot size={14} className="text-purple-400" />
                    </div>
                  )}
                  
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                    m.role === 'user' 
                      ? 'bg-purple-600 text-white rounded-br-none' 
                      : 'bg-slate-900 border border-slate-800 text-slate-300 rounded-bl-none'
                  }`}>
                    {/* Render tool invocations gracefully */}
                    {m.toolInvocations ? (
                      <div className="space-y-2">
                        {m.content && <p>{m.content}</p>}
                        {m.toolInvocations.map((tool, idx) => (
                          <div key={idx} className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-md text-purple-300 text-xs font-mono">
                            <Terminal size={12} />
                            Executing {tool.toolName}...
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="leading-relaxed">{m.content}</p>
                    )}
                  </div>

                  {m.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-purple-900 border border-purple-700 flex items-center justify-center flex-shrink-0">
                      <User size={14} className="text-purple-300" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0">
                    <Bot size={14} className="text-purple-400 animate-pulse" />
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-bl-none px-4 py-3 flex gap-1">
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce delay-200"></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-white/10 bg-[#050505]/50">
              <div className="relative">
                <input
                  value={input}
                  onChange={handleInputChange}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      // Next.js ai/react handleSubmit expects an event.
                      // We can dispatch a synthetic event on the form itself.
                      const form = e.currentTarget.form;
                      if (form) {
                        form.requestSubmit();
                      }
                    }
                  }}
                  placeholder="Ask me anything..."
                  className="w-full bg-slate-900/50 border border-white/10 text-slate-200 text-sm rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all placeholder:text-slate-500"
                />
                <button 
                  type="submit" 
                  disabled={isLoading || !input || !input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-accent hover:text-cyan-300 hover:bg-accent/10 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: 2, duration: 0.5 }}
              className="bg-[#050505]/90 backdrop-blur-md border border-accent/30 text-slate-200 text-sm px-4 py-2 rounded-full shadow-lg shadow-accent/20 hidden sm:block"
            >
              Ask my AI Agent!
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-14 bg-gradient-to-r from-purple-600 to-accent rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all border border-white/20"
        >
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
          
          {/* Glowing ring effect */}
          {!isOpen && (
            <div className="absolute inset-0 rounded-full border border-accent/50 animate-ping opacity-75"></div>
          )}
        </motion.button>
      </div>
    </>
  );
}
