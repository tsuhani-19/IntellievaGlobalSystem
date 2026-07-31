import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { PILLARS } from "../data/pillars";

export default function SystemsHub({ activeKey = null }) {
  const navigate = useNavigate();

  return (
    <div className="relative mx-auto w-full max-w-[440px]" role="img" aria-label="Connected systems: IT Management, Software Development, and HR Recruitment">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl dark:opacity-40"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-node-b) 50%, transparent), transparent 70%)",
          }}
        />
      </div>

      {/* orbit rings */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          className="absolute h-[88%] w-[88%] rounded-full border border-dashed border-ink/10 dark:border-white/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute h-[62%] w-[62%] rounded-full border border-ink/8 dark:border-white/8"
          animate={{ rotate: -360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative flex flex-col gap-4 py-2">
        {PILLARS.map((p, i) => {
          const isActive = activeKey === null || activeKey === p.key;
          const isCurrent = activeKey === p.key;
          const Icon = p.icon;

          return (
            <motion.button
              key={p.key}
              type="button"
              onClick={() => !isCurrent && navigate(p.path)}
              disabled={isCurrent}
              initial={{ opacity: 0, x: i % 2 === 0 ? -28 : 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={isCurrent ? undefined : { y: -3, scale: 1.01 }}
              className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border px-4 py-4 text-left transition-colors ${
                isCurrent
                  ? "cursor-default border-ink/20 bg-paper-elev shadow-sm dark:border-white/20 dark:bg-abyss-elev"
                  : "cursor-pointer border-ink/10 bg-paper-elev/70 hover:border-ink/25 dark:border-white/10 dark:bg-abyss-elev/60 dark:hover:border-white/25"
              }`}
              style={{
                opacity: isActive ? 1 : 0.42,
                marginLeft: i === 1 ? "1.25rem" : 0,
                marginRight: i === 1 ? 0 : "1.25rem",
              }}
            >
              {/* connector rail */}
              {i < PILLARS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-4 left-[2.15rem] z-10 h-4 w-px"
                  style={{
                    background: `linear-gradient(${p.color}, ${PILLARS[i + 1].color})`,
                    opacity: 0.55,
                  }}
                />
              )}

              <span
                className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                style={{
                  background: `color-mix(in srgb, ${p.color} 14%, transparent)`,
                  color: p.color,
                  boxShadow: isCurrent
                    ? `0 0 0 1px color-mix(in srgb, ${p.color} 45%, transparent)`
                    : undefined,
                }}
              >
                <Icon size={18} />
                {isCurrent && (
                  <motion.span
                    className="absolute inset-0 rounded-xl"
                    style={{ boxShadow: `0 0 0 1px ${p.color}` }}
                    animate={{ opacity: [0.35, 0.9, 0.35] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block font-[var(--font-display)] text-[15px] font-semibold tracking-tight">
                  {p.label}
                </span>
                <span className="mt-0.5 block text-[12.5px] text-ink/50 dark:text-white/45">
                  {p.short}
                </span>
              </span>

              <span
                className="hidden h-2 w-2 shrink-0 rounded-full sm:block"
                style={{ backgroundColor: p.color, opacity: isActive ? 1 : 0.35 }}
              />
            </motion.button>
          );
        })}
      </div>

      {/* center label */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.45, duration: 0.5 }}
        className="mt-5 text-center font-[var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-ink/40 dark:text-white/35"
      >
        One engagement · three systems
      </motion.p>
    </div>
  );
}
