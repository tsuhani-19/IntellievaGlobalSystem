import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export default function TeamAvatar({ initials, color, delay = 0 }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[280px]">
      {/* rotating dashed ring */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        initial={{ opacity: 0, rotate: -20 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay, ease: EASE }}
      >
        <motion.circle
          cx="100"
          cy="100"
          r="94"
          fill="none"
          stroke={color}
          strokeOpacity="0.35"
          strokeWidth="1.4"
          strokeDasharray="3 7"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "100px 100px" }}
        />
      </motion.svg>

      {/* soft glow */}
      <motion.div
        className="absolute inset-6 rounded-full blur-2xl"
        style={{ background: color, opacity: 0.28 }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.22, 0.32, 0.22] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay }}
      />

      {/* main blob card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 16 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: delay + 0.1, ease: EASE }}
        whileHover={{ y: -4 }}
        className="absolute inset-4 grid place-items-center overflow-hidden rounded-[38%_62%_63%_37%/41%_44%_56%_59%] border border-white/15 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.4)]"
        style={{
          background: `linear-gradient(155deg, ${color} 0%, color-mix(in srgb, ${color} 55%, black) 100%)`,
        }}
      >
        <span className="font-[var(--font-display)] text-4xl font-semibold tracking-tight text-white/95 sm:text-5xl">
          {initials}
        </span>

        {/* subtle grid texture overlay */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.12]">
          <svg className="h-full w-full">
            <defs>
              <pattern id={`tex-${initials}`} width="14" height="14" patternUnits="userSpaceOnUse">
                <path d="M14 0 L0 0 0 14" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#tex-${initials})`} />
          </svg>
        </div>
      </motion.div>

      {/* orbiting node dot, brand vocabulary echo */}
      <motion.span
        className="absolute h-3 w-3 rounded-full"
        style={{ background: color, top: "8%", right: "12%" }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay }}
      />
    </div>
  );
}
