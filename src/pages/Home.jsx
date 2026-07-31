import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Hero from "../components/Hero";
import CTA from "../components/CTA";
import Approach from "../components/Approach";
import LogoIntro from "../components/LogoIntro";
import { PILLARS } from "../data/pillars";
import { SERVICE_GROUPS } from "../data/services";

const EASE = [0.16, 1, 0.3, 1];

const MARQUEE = SERVICE_GROUPS.flatMap((g) => g.items);

export default function Home() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("intellieva-intro-seen");
    if (!seen) {
      setShowIntro(true);
      sessionStorage.setItem("intellieva-intro-seen", "1");
    }
  }, []);

  return (
    <>
      {showIntro && <LogoIntro onDone={() => setShowIntro(false)} />}

      <Hero />

      {/* systems */}
      <section id="systems" className="relative border-b border-ink/8 py-20 dark:border-white/8 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-14 max-w-2xl"
          >
            <p className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim">
              Three disciplines, one system
            </p>
            <h2 className="font-[var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
              What we run for you
            </h2>
          </motion.div>

          <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
            {PILLARS.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.key}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.1, ease: EASE }}
                  whileHover={{ y: -6 }}
                >
                  <Link
                    to={p.path}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 p-7 transition-colors hover:border-ink/25 dark:border-white/10 dark:hover:border-white/25 sm:p-8"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
                      style={{ background: p.color }}
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-px"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${p.color}, transparent)`,
                        opacity: 0.55,
                      }}
                    />

                    <span
                      className="relative mb-6 grid h-12 w-12 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                      style={{
                        background: `color-mix(in srgb, ${p.color} 14%, transparent)`,
                        color: p.color,
                      }}
                    >
                      <Icon size={20} />
                    </span>

                    <p className="relative mb-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-ink/40 dark:text-white/35">
                      0{i + 1} · {p.short}
                    </p>
                    <h3 className="relative mb-3 font-[var(--font-display)] text-xl font-semibold tracking-tight">
                      {p.label}
                    </h3>
                    <p className="relative mb-8 flex-1 text-[14.5px] leading-relaxed text-ink/55 dark:text-white/50">
                      {p.summary}
                    </p>
                    <span
                      className="relative inline-flex items-center gap-1.5 text-[13.5px] font-semibold"
                      style={{ color: p.color }}
                    >
                      Explore system
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* services marquee */}
      <section className="overflow-hidden border-b border-ink/8 py-10 dark:border-white/8">
        <div className="mb-5 px-5 sm:px-8">
          <p className="text-center font-[var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-ink/35 dark:text-white/30">
            Across the stack
          </p>
        </div>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent dark:from-abyss sm:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent dark:from-abyss sm:w-28" />
          <motion.div
            className="flex w-max gap-3"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          >
            {[...MARQUEE, ...MARQUEE].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="shrink-0 rounded-full border border-ink/10 bg-paper-elev/80 px-4 py-2 font-[var(--font-mono)] text-[12.5px] text-ink/60 dark:border-white/10 dark:bg-abyss-elev/50 dark:text-white/55"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="border-b border-ink/8 dark:border-white/8">
        <Approach />
      </div>

      {/* why / about teaser — no team grid */}
      <section className="relative overflow-hidden border-b border-ink/8 py-20 dark:border-white/8 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <motion.div
            className="absolute right-0 top-1/4 h-72 w-72 rounded-full blur-3xl"
            style={{ background: "var(--color-node-b)", opacity: 0.1 }}
            animate={{ scale: [1, 1.15, 1], x: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <p className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim">
                Why Intellieva
              </p>
              <h2 className="mb-5 max-w-lg font-[var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
                One accountable engagement — not three separate vendors
              </h2>
              <p className="mb-8 max-w-md text-[15.5px] leading-relaxed text-ink/60 dark:text-white/55">
                Infrastructure, product, and hiring stay connected under the same
                ownership. Clear plans, written handovers, and people who stay
                attached after delivery.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper dark:bg-white dark:text-abyss"
                >
                  Our story
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  to="/capabilities"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold text-ink/80 dark:border-white/20 dark:text-white/80"
                >
                  Capabilities
                </Link>
              </div>
            </motion.div>

            <div className="grid gap-4">
              {[
                { label: "Disciplines", value: "03", note: "IT · Software · HR", color: "var(--color-node-a)" },
                { label: "Process", value: "04", note: "Assess → Operate", color: "var(--color-node-b)" },
                { label: "Ownership", value: "01", note: "Single point of contact", color: "var(--color-node-c)" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-5 rounded-2xl border border-ink/10 bg-paper-elev/50 px-5 py-4 dark:border-white/10 dark:bg-abyss-elev/40"
                >
                  <span
                    className="font-[var(--font-display)] text-3xl font-semibold tracking-tight"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </span>
                  <span>
                    <span className="block text-[13px] font-semibold uppercase tracking-wide text-ink/45 dark:text-white/40">
                      {stat.label}
                    </span>
                    <span className="text-[14px] text-ink/70 dark:text-white/65">
                      {stat.note}
                    </span>
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
