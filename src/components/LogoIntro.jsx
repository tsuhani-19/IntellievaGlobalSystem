import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useBrandLogo } from "./Brand";

const EASE = [0.16, 1, 0.3, 1];

export default function LogoIntro({ onDone }) {
  const [visible, setVisible] = useState(true);
  const logo = useBrandLogo();

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(false), 1650);
    const t2 = setTimeout(() => onDone?.(), 2150);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-0 z-[100] grid place-items-center bg-paper dark:bg-abyss"
        >
          <div className="relative grid place-items-center">
            {/* rotating scan ring */}
            <motion.svg
              viewBox="0 0 200 200"
              className="absolute h-[168px] w-[168px] sm:h-[188px] sm:w-[188px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, rotate: 360 }}
              transition={{
                opacity: { duration: 0.4 },
                rotate: { duration: 3.4, repeat: Infinity, ease: "linear" },
              }}
            >
              <circle
                cx="100"
                cy="100"
                r="92"
                fill="none"
                stroke="var(--color-node-a)"
                strokeWidth="1.4"
                strokeOpacity="0.16"
              />
              <circle
                cx="100"
                cy="100"
                r="92"
                fill="none"
                stroke="url(#introRingGradient)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="80 498"
              />
              <defs>
                <linearGradient id="introRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--color-node-c)" />
                  <stop offset="55%" stopColor="var(--color-node-b)" />
                  <stop offset="100%" stopColor="var(--color-node-a)" />
                </linearGradient>
              </defs>
            </motion.svg>

            {/* soft pulsing glow behind the mark */}
            <motion.div
              className="absolute h-24 w-24 rounded-full blur-2xl sm:h-28 sm:w-28"
              style={{ background: "var(--color-node-b)" }}
              initial={{ opacity: 0.15, scale: 0.9 }}
              animate={{ opacity: [0.15, 0.32, 0.15], scale: [0.9, 1.08, 0.9] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* the real logo mark */}
            <motion.img
              src={logo}
              alt="Intellieva Global Systems"
              className="relative h-24 w-24 object-contain sm:h-28 sm:w-28"
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55, ease: EASE }}
              className="absolute top-[calc(100%+28px)] whitespace-nowrap font-[var(--font-mono)] text-[11px] font-medium tracking-[0.3em] text-ink/45 dark:text-white/40"
            >
              INTELLIEVA GLOBAL SYSTEMS
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
