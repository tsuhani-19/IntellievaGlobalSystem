import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, Mail, X, Sparkles } from "lucide-react";
import { CONTACT } from "../data/contact";

const EASE = [0.16, 1, 0.3, 1];

const ACTIONS = [
  {
    key: "whatsapp",
    icon: MessageCircle,
    label: "WhatsApp",
    sub: CONTACT.whatsapp.display,
    href: CONTACT.whatsapp.href,
    external: true,
    accent: "var(--color-node-a)",
  },
  {
    key: "call",
    icon: Phone,
    label: "Call us",
    sub: CONTACT.phone.display,
    href: CONTACT.phone.href,
    external: false,
    accent: "var(--color-node-b)",
  },
  {
    key: "email",
    icon: Mail,
    label: "Email",
    sub: CONTACT.email.display,
    href: CONTACT.email.href,
    external: false,
    accent: "var(--color-node-c)",
  },
];

export default function ContactWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="w-[300px] overflow-hidden rounded-2xl border border-ink/10 bg-paper-elev shadow-[0_20px_60px_-12px_rgba(0,0,0,0.35)] dark:border-white/10 dark:bg-abyss-elev sm:w-[320px]"
          >
            <div className="relative overflow-hidden bg-ink px-5 py-4 dark:bg-abyss">
              <div className="relative flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ backgroundColor: "var(--color-node-a)" }} />
                  <span className="relative inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: "var(--color-node-a)" }} />
                </span>
                <p className="text-[13px] font-semibold text-paper">
                  Talk to Intellieva
                </p>
              </div>
              <p className="relative mt-1 text-[12px] leading-relaxed text-paper/55">
                Pick a channel — a real person replies, usually within the hour.
              </p>
            </div>

            <div className="flex flex-col gap-1 p-2">
              {ACTIONS.map((a) => (
                <a
                  key={a.key}
                  href={a.href}
                  target={a.external ? "_blank" : undefined}
                  rel={a.external ? "noreferrer" : undefined}
                  className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-ink/[0.04] dark:hover:bg-white/[0.05]"
                >
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full"
                    style={{ backgroundColor: `color-mix(in srgb, ${a.accent} 16%, transparent)`, color: a.accent }}
                  >
                    <a.icon size={16} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[13px] font-semibold">{a.label}</span>
                    <span className="block text-[12px] text-ink/50 dark:text-white/45">{a.sub}</span>
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* main assistant toggle */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close contact panel" : "Open contact panel"}
        className="grid h-14 w-14 place-items-center rounded-full bg-ink text-paper shadow-[0_10px_30px_-8px_rgba(0,0,0,0.4)] transition-transform hover:scale-105 dark:bg-white dark:text-abyss"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 45 }}
              transition={{ duration: 0.18 }}
            >
              <X size={20} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ opacity: 0, rotate: 45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -45 }}
              transition={{ duration: 0.18 }}
            >
              <Sparkles size={19} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
