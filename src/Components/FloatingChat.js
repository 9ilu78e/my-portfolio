import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Bot } from "lucide-react";
import ChatBotWidget from "./ChatBotWidget";
import { profile } from "../data/siteData";

/**
 * Floating WhatsApp / portfolio-bot button (behaviour unchanged):
 * single click  -> opens WhatsApp (or the bot when bot mode is on)
 * double click  -> toggles between WhatsApp mode and bot mode
 */
export default function FloatingChat() {
  const [botMode, setBotMode] = useState(false);
  const [botOpen, setBotOpen] = useState(false);
  const clickTimeoutRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setBotMode((current) => (botOpen ? current : !current));
    }, 15000);
    return () => clearInterval(interval);
  }, [botOpen]);

  useEffect(
    () => () => {
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    },
    []
  );

  const handleClick = (e) => {
    e.preventDefault();
    if (clickTimeoutRef.current) return;
    clickTimeoutRef.current = setTimeout(() => {
      clickTimeoutRef.current = null;
      if (botMode) {
        setBotOpen(true);
        return;
      }
      window.open(profile.whatsappLink, "_blank", "noopener,noreferrer");
    }, 220);
  };

  const handleDoubleClick = (e) => {
    e.preventDefault();
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = null;
    }
    setBotOpen(false);
    setBotMode((v) => !v);
  };

  return (
    <>
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.5 }}
          className={`hidden max-w-[240px] rounded-2xl border px-3 py-2 text-right text-xs font-semibold leading-snug shadow-lg backdrop-blur lg:block ${
            botMode
              ? "border-slate-200 bg-white/90 text-ink dark:border-white/10 dark:bg-panel/90 dark:text-white"
              : "border-white/20 bg-[#25D366]/95 text-white"
          }`}
        >
          {botMode
            ? "Bot mode is on. Click to chat; double-click to switch back to WhatsApp."
            : "Chat on WhatsApp. Double-click to ask my bot about me instead."}
        </motion.p>

        <motion.button
          type="button"
          onClick={handleClick}
          onDoubleClick={handleDoubleClick}
          aria-label={botMode ? "Open portfolio bot" : "Chat on WhatsApp"}
          className={`grid h-14 w-14 place-items-center rounded-full text-white shadow-2xl ring-1 ring-black/5 transition-transform duration-300 hover:scale-110 ${
            botMode ? "bg-gradient-to-br from-primary to-secondary" : "bg-[#25D366]"
          }`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, type: "spring" }}
        >
          {botMode ? (
            <Bot className="h-7 w-7" />
          ) : (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          )}
        </motion.button>
      </div>
      <ChatBotWidget open={botOpen} onClose={() => setBotOpen(false)} />
    </>
  );
}
