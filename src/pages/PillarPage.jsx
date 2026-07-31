import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import CTA from "../components/CTA";
import DevShowcase from "../components/DevShowcase";
import HrShowcase from "../components/HrShowcase";
import ItShowcase from "../components/ItShowcase";
import { ItBoard, DevWorkbench, HrPipeline } from "../components/PillarVisuals";
import { PILLARS } from "../data/pillars";

const EASE = [0.16, 1, 0.3, 1];

function Visual({ pillar }) {
  if (pillar.key === "it") return <ItBoard pillar={pillar} />;
  if (pillar.key === "dev") return <DevWorkbench pillar={pillar} />;
  return <HrPipeline pillar={pillar} />;
}

export default function PillarPage({ slug }) {
  const pillar = PILLARS.find((p) => p.key === slug);
  const others = PILLARS.filter((p) => p.key !== slug);
  const Icon = pillar.icon;

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/8 pt-32 pb-16 dark:border-white/8 sm:pt-40 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full blur-3xl"
          style={{ background: pillar.color, opacity: 0.12 }}
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex items-center gap-2 font-[var(--font-mono)] text-[12px] text-ink/45 dark:text-white/40">
            <Link to="/" className="hover:text-ink dark:hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span>Systems</span>
            <span>/</span>
            <span style={{ color: pillar.color }}>{pillar.label}</span>
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span
                  className="grid h-11 w-11 place-items-center rounded-lg"
                  style={{
                    background: `color-mix(in srgb, ${pillar.color} 14%, transparent)`,
                    color: pillar.color,
                    boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${pillar.color} 30%, transparent)`,
                  }}
                >
                  <Icon size={20} />
                </span>
                <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-ink/40 dark:text-white/35">
                  {pillar.short}
                </span>
              </div>

              <h1 className="mb-5 max-w-xl font-[var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
                {pillar.label}
              </h1>
              <p className="max-w-xl text-[16.5px] leading-relaxed text-ink/60 dark:text-white/55">
                {pillar.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper dark:bg-white dark:text-abyss"
                >
                  Discuss this system
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>

            <div className="lg:pt-2">
              <Visual pillar={pillar} />
            </div>
          </div>
        </div>
      </section>

      {/* IT-only: hardware keypad showcase */}
      {pillar.key === "it" && <ItShowcase />}

      {/* Software-only: mobile + web animated showcase */}
      {pillar.key === "dev" && <DevShowcase />}

      {/* HR-only: recruiter + candidate showcase */}
      {pillar.key === "hr" && <HrShowcase />}

      <section className="border-b border-ink/8 py-16 dark:border-white/8 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <p className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim">
                What's included
              </p>
              <h2 className="mb-8 font-[var(--font-display)] text-2xl font-semibold tracking-tight sm:text-3xl">
                The scope of this system
              </h2>
              <ul className="space-y-4">
                {pillar.points.map((pt, i) => (
                  <motion.li
                    key={pt}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                    className="flex gap-3.5 rounded-xl border border-ink/10 p-4 dark:border-white/10"
                  >
                    <Check size={17} className="mt-0.5 shrink-0" style={{ color: pillar.color }} />
                    <span className="text-[14.5px] leading-relaxed text-ink/70 dark:text-white/65">
                      {pt}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim">
                Good to know
              </p>
              <h2 className="mb-8 font-[var(--font-display)] text-2xl font-semibold tracking-tight sm:text-3xl">
                How this gets started
              </h2>
              <div className="rounded-2xl border border-ink/10 p-6 dark:border-white/10">
                <p className="text-[15px] leading-relaxed text-ink/65 dark:text-white/60">
                  {pillar.engagementNote}
                </p>
              </div>

              <div className="mt-8">
                <p className="mb-4 text-[12px] font-semibold uppercase tracking-wide text-ink/40 dark:text-white/35">
                  The other two systems
                </p>
                <div className="flex flex-col gap-3">
                  {others.map((o) => (
                    <Link
                      key={o.key}
                      to={o.path}
                      className="group flex items-center justify-between rounded-xl border border-ink/10 px-4 py-3.5 transition-colors hover:border-ink/25 dark:border-white/10 dark:hover:border-white/25"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="h-1.5 w-1.5 rounded-sm"
                          style={{ backgroundColor: o.color }}
                        />
                        <span className="text-[14px] font-medium">{o.label}</span>
                      </span>
                      <ArrowUpRight
                        size={15}
                        className="text-ink/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-white/40"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
