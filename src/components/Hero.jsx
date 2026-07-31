import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import BlueprintGrid from "./BlueprintGrid";
import { PILLARS } from "../data/pillars";

const EASE = [0.16, 1, 0.3, 1];

const CLIP = [
  "polygon(0 0, 100% 0, 96% 100%, 0 100%)",
  "polygon(4% 0, 100% 0, 100% 100%, 0 100%)",
  "polygon(0 0, 96% 0, 100% 100%, 4% 100%)",
];

function SystemsLattice() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
      className="relative mx-auto w-full max-w-[440px] [perspective:900px]"
      aria-hidden="true"
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative overflow-hidden rounded-[1.75rem] border border-ink/12 bg-gradient-to-br from-paper-elev via-paper to-paper-elev p-4 shadow-[0_30px_80px_-28px_rgba(23,24,27,0.45)] dark:border-white/12 dark:from-abyss-elev dark:via-abyss dark:to-abyss-elev dark:shadow-[0_30px_80px_-28px_rgba(0,0,0,0.7)] sm:p-5"
      >
        {/* scanning beam */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 z-20 h-20"
          style={{
            background:
              "linear-gradient(to bottom, transparent, color-mix(in srgb, var(--color-signal) 22%, transparent), transparent)",
          }}
          animate={{ top: ["-25%", "115%"] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
        />

        {/* diagonal shimmer */}
        <motion.div
          className="pointer-events-none absolute -inset-y-8 left-0 z-10 w-24 skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent dark:via-white/10"
          animate={{ x: ["-120%", "520%"] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", repeatDelay: 2.2 }}
        />

        {/* header */}
        <div className="relative z-30 mb-4 flex items-center justify-between border-b border-ink/8 pb-3 dark:border-white/8">
          <div className="flex items-center gap-2">
            {["var(--color-node-a)", "var(--color-node-b)", "var(--color-node-c)"].map((c, i) => (
              <motion.span
                key={c}
                className="h-1.5 w-1.5 rounded-[2px]"
                style={{ background: c }}
                animate={{ scale: [1, 1.35, 1], opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.25, ease: "easeInOut" }}
              />
            ))}
            <span className="ml-2 font-[var(--font-mono)] text-[10px] tracking-[0.18em] text-ink/40 dark:text-white/35">
              SYS · CORE
            </span>
          </div>
          <motion.span
            className="font-[var(--font-mono)] text-[10px] tracking-widest text-signal dark:text-signal-dim"
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            SYNCED
          </motion.span>
        </div>

        {/* blades */}
        <div className="relative z-30 flex flex-col gap-3">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.key}
                initial={{ opacity: 0, x: 48, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.65, delay: 0.28 + i * 0.14, ease: EASE }}
                whileHover={{ x: 6, scale: 1.01 }}
                className="group relative overflow-hidden rounded-xl border border-ink/10 bg-paper/80 backdrop-blur-sm dark:border-white/10 dark:bg-abyss/55"
                style={{ clipPath: CLIP[i] }}
              >
                <motion.div
                  className="absolute inset-y-0 left-0 opacity-[0.14]"
                  style={{ background: p.color }}
                  animate={{ width: ["12%", "78%", "38%", "92%", "50%"] }}
                  transition={{
                    duration: 4.5 + i * 0.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.4,
                  }}
                />

                {/* active edge pulse */}
                <motion.div
                  className="absolute inset-y-0 left-0 w-[3px]"
                  style={{ background: p.color }}
                  animate={{ opacity: [0.35, 1, 0.35] }}
                  transition={{ duration: 2 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                />

                <div className="relative flex items-center gap-3.5 px-4 py-3.5">
                  <motion.span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-lg"
                    style={{
                      background: `color-mix(in srgb, ${p.color} 18%, transparent)`,
                      color: p.color,
                      boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${p.color} 35%, transparent)`,
                    }}
                    animate={{ rotate: [0, -4, 0, 4, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                  >
                    <Icon size={17} />
                  </motion.span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-[var(--font-display)] text-[14px] font-semibold tracking-tight">
                        {p.label}
                      </p>
                      <motion.span
                        className="font-[var(--font-mono)] text-[10px] text-ink/35 dark:text-white/30"
                        animate={{ opacity: [0.35, 1, 0.35] }}
                        transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
                      >
                        0{i + 1}
                      </motion.span>
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-ink/45 dark:text-white/40">
                      {p.short}
                    </p>

                    <div className="mt-2.5 flex h-3.5 items-end gap-[3px]">
                      {Array.from({ length: 14 }).map((_, bi) => (
                        <motion.span
                          key={bi}
                          className="w-[3px] rounded-sm"
                          style={{ background: p.color, height: 4 }}
                          animate={{
                            height: [4, 6 + ((bi * 5 + i * 4) % 12), 4, 10 + (bi % 5), 5, 14, 4],
                            opacity: [0.3, 0.95, 0.45, 1, 0.5, 0.85, 0.3],
                          }}
                          transition={{
                            duration: 1.35 + (bi % 5) * 0.18,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: bi * 0.06 + i * 0.12,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* footer bus */}
        <div className="relative z-30 mt-4 flex items-center gap-3 border-t border-ink/8 pt-3 dark:border-white/8">
          <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-ink/8 dark:bg-white/8">
            <motion.div
              className="h-full w-2/5 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--color-node-a), var(--color-node-b), var(--color-node-c), transparent)",
              }}
              animate={{ x: ["-120%", "280%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <motion.span
            className="font-[var(--font-mono)] text-[10px] tracking-[0.16em] text-ink/35 dark:text-white/30"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.6, repeat: Infinity }}
          >
            ONE ENGAGEMENT
          </motion.span>
        </div>
      </motion.div>

      {/* corner brackets */}
      <motion.span
        className="absolute -left-2 -top-2 h-5 w-5 border-l-2 border-t-2 border-ink/30 dark:border-white/30"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: [0.45, 1, 0.45], scale: 1 }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute -bottom-2 -right-2 h-5 w-5 border-b-2 border-r-2 border-ink/30 dark:border-white/30"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: [0.45, 1, 0.45], scale: 1 }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
      />
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[min(100svh,920px)] overflow-hidden border-b border-ink/8 pt-32 pb-16 dark:border-white/8 sm:pt-40 sm:pb-20">
      <BlueprintGrid />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{ background: "var(--color-node-b)", opacity: 0.16 }}
          animate={{ x: [0, 40, 0], y: [0, 28, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-20 top-24 h-[30rem] w-[30rem] rounded-full blur-3xl"
          style={{ background: "var(--color-node-a)", opacity: 0.14 }}
          animate={{ x: [0, -32, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        />
        <motion.div
          className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full blur-3xl"
          style={{ background: "var(--color-node-c)", opacity: 0.12 }}
          animate={{ y: [0, -24, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.05, ease: EASE }}
            className="max-w-3xl font-[var(--font-display)] text-[2.65rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.35rem]"
          >
            Systems that
            <span className="relative mx-2 inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[var(--color-node-a)] via-[var(--color-node-b)] to-[var(--color-node-c)] bg-clip-text text-transparent">
                hold
              </span>
              <motion.span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, var(--color-node-a), var(--color-node-b), var(--color-node-c))",
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
              />
            </span>
            under real pressure
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE }}
            className="mt-7 max-w-xl text-[16.5px] leading-relaxed text-ink/60 dark:text-white/55 sm:text-lg"
          >
            Infrastructure, software, and technical hiring — coordinated as one
            engagement so nothing falls between vendors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-transform hover:scale-[1.03] dark:bg-white dark:text-abyss"
            >
              Talk to our team
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <a
              href="#systems"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 text-sm font-semibold text-ink/80 transition-colors hover:border-ink/30 dark:border-white/20 dark:text-white/80 dark:hover:border-white/40"
            >
              See what we run
            </a>
          </motion.div>
        </div>

        <SystemsLattice />
      </div>
    </section>
  );
}
