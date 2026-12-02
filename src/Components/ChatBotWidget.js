import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, X } from 'lucide-react';
import { getBotResponse, portfolioProfile } from '../bot/portfolioBot';

const ChatBotWidget = ({ open, onClose }) => {
  const initialMessages = useMemo(
    () => [
      {
        role: 'bot',
        content: `Hi! I'm ${portfolioProfile.name}'s bot. Ask me about projects, pricing, services, tech stack, or hiring.`
      }
    ],
    []
  );

  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  const updateInput = (event) => {
    setInput(event.target.value);
    event.target.style.height = 'auto';
    event.target.style.height = `${Math.min(event.target.scrollHeight, 120)}px`;
    event.target.style.overflowY = event.target.scrollHeight > 120 ? 'auto' : 'hidden';
  };

  useEffect(() => {
    if (!open) return;
    setTimeout(() => {
      if (!listRef.current) return;
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }, 0);
  }, [open, messages.length]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || busy) return;

    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setInput('');
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.overflowY = 'hidden';
    }
    setBusy(true);

    const reply = getBotResponse(text);

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'bot', content: reply }]);
      setBusy(false);
    }, 350);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close chatbot backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[199] bg-black/40 backdrop-blur-sm md:hidden"
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[200] p-0 md:bottom-24 md:right-6 md:inset-auto md:w-[92vw] md:max-w-sm"
            role="dialog"
            aria-label="Portfolio bot"
          >
            <div className="h-full overflow-hidden rounded-none md:rounded-3xl border border-gray-200/60 dark:border-white/10 bg-white/95 dark:bg-gray-950/90 backdrop-blur shadow-2xl">
            <div className="px-4 py-3 flex items-center justify-between border-b border-gray-200/60 dark:border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </span>
                <div className="leading-tight">
                  <div className="text-sm font-bold text-neutral-900 dark:text-white">Ask me about Ajisafe</div>
                  <div className="text-xs text-neutral-600 dark:text-neutral-400">Projects, pricing, services, hiring</div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 flex items-center justify-center"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-neutral-900 dark:text-white" />
              </button>
            </div>

            <div ref={listRef} className="overflow-y-auto px-4 py-4 space-y-3 h-[calc(100%-156px)] md:h-auto md:max-h-[360px]">
              {messages.map((m, idx) => {
                const isUser = m.role === 'user';
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.18 }}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm leading-relaxed whitespace-pre-line ${
                        isUser
                          ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                          : 'bg-gray-100 text-neutral-900 dark:bg-white/10 dark:text-white'
                      }`}
                    >
                      {m.content}
                    </div>
                  </motion.div>
                );
              })}
              {busy && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-2xl px-4 py-2 text-sm bg-gray-100 text-neutral-900 dark:bg-white/10 dark:text-white">
                    Typing...
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-gray-200/60 p-3 dark:border-white/10">
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={updateInput}
                  onKeyDown={onKeyDown}
                  rows={1}
                  aria-label="Message the portfolio bot"
                  placeholder="Ask about projects, skills, pricing..."
                  className="max-h-[120px] min-h-12 flex-1 resize-none overflow-y-hidden rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm leading-5 text-neutral-900 shadow-sm transition placeholder:text-gray-500 hover:border-gray-300 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-white/10 dark:bg-black/40 dark:text-white dark:placeholder:text-neutral-400 dark:hover:border-white/20"
                />
                <button
                  type="button"
                  onClick={sendMessage}
                  disabled={busy || !input.trim()}
                  className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-neutral-900 text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
                  aria-label="Send message"
                  title="Send message"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="mt-2 px-1 text-[11px] text-gray-500 dark:text-neutral-400">
                Enter to send · Shift + Enter for a new line
              </p>
            </div>
          </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ChatBotWidget;
