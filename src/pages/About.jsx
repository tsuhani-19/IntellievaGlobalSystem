import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Target, Compass, ArrowUpRight } from "lucide-react";
import { TEAM } from "../data/team";

const EASE = [0.16, 1, 0.3, 1];

const STATS = [
  { n: "3", label: "Disciplines run as one system" },
  { n: "40+", label: "Engagements delivered" },
  { n: "12", label: "Years combined leadership experience" },
  { n: "24/7", label: "Infrastructure monitoring" },
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/8 pt-32 pb-16 dark:border-white/8 sm:pt-40 sm:pb-20">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <p className="mb-5 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim">
            About Intellieva
          </p>
          <h1 className="mb-5 max-w-2xl font-[var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
            Built by people who've run the systems they now manage
          </h1>
          <p className="max-w-xl text-[16.5px] leading-relaxed text-ink/60 dark:text-white/55">
            Intellieva Global Systems started as a small infrastructure practice
            and grew into three coordinated disciplines — IT management,
            software development, and HR recruitment — because our clients
            kept asking for all three from people they already trusted.
          </p>
        </div>
      </section>

      {/* About us */}
      <section className="border-b border-ink/8 py-20 dark:border-white/8 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <p className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim">
                Who we are
              </p>
              <h2 className="mb-5 font-[var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
                One accountable team, not three separate vendors
              </h2>
              <div className="space-y-4 text-[15px] leading-relaxed text-ink/60 dark:text-white/55">
                <p>
                  Most growing companies end up stitching together an IT
                  vendor, a development shop, and a recruiter — none of whom
                  talk to each other. Intellieva exists to close that gap. We
                  run infrastructure, build software, and staff technical
                  roles under one roof, with one point of contact who
                  actually understands how the three connect.
                </p>
                <p>
                  Every engagement is handled by people who've done the work
                  themselves — engineers who've been on call, recruiters
                  who've shipped code, operators who've felt the cost of a
                  bad hire. That's the difference between advice and
                  execution.
                </p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="grid grid-cols-2 gap-4 self-start sm:gap-5"
            >
              {STATS.map((s, si) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: si * 0.07, ease: EASE }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-ink/10 p-6 transition-colors hover:border-ink/25 dark:border-white/10 dark:hover:border-white/25"
                >
                  <div className="mb-2 font-[var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
                    {s.n}
                  </div>
                  <div className="text-[13px] leading-snug text-ink/55 dark:text-white/50">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-b border-ink/8 py-20 dark:border-white/8 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-16 max-w-2xl">
            <p className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim">
              What drives the work
            </p>
            <h2 className="font-[var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
              Vision &amp; mission
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: EASE }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-ink/10 p-8 transition-colors hover:border-ink/25 dark:border-white/10 dark:hover:border-white/25 sm:p-10"
            >
              <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl border border-ink/12 text-signal dark:border-white/12 dark:text-signal-dim">
                <Compass size={19} />
              </span>
              <h3 className="mb-3 font-[var(--font-display)] text-xl font-semibold">
                Our vision
              </h3>
              <p className="text-[14.5px] leading-relaxed text-ink/60 dark:text-white/55">
                A future where a growing company never has to choose between
                its infrastructure, its product, and its people — where one
                trusted system runs all three, and none of them are the
                reason growth stalls.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-ink/10 p-8 transition-colors hover:border-ink/25 dark:border-white/10 dark:hover:border-white/25 sm:p-10"
            >
              <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl border border-ink/12 text-signal dark:border-white/12 dark:text-signal-dim">
                <Target size={19} />
              </span>
              <h3 className="mb-3 font-[var(--font-display)] text-xl font-semibold">
                Our mission
              </h3>
              <p className="text-[14.5px] leading-relaxed text-ink/60 dark:text-white/55">
                To run IT operations, build software, and staff technical
                teams with the same discipline — clear ownership, written
                plans, and people who stay attached to what they deliver
                long after the handover.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team teaser */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <p className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim">
                Who you'll work with
              </p>
              <h2 className="mb-4 font-[var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
                Meet the team
              </h2>
              <p className="mb-7 max-w-md text-[15px] leading-relaxed text-ink/60 dark:text-white/55">
                Four people leading the three disciplines Intellieva runs —
                see who's actually behind the infrastructure, the builds, and
                the hires.
              </p>
              <Link
                to="/team"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-transform hover:scale-[1.03] dark:bg-white dark:text-abyss"
              >
                Meet the full team
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="grid grid-cols-2 gap-4 sm:gap-5"
            >
              {TEAM.map((m, i) => (
                <Link
                  to="/team"
                  key={m.name}
                  className="group rounded-2xl border border-ink/10 p-5 transition-colors hover:border-ink/25 dark:border-white/10 dark:hover:border-white/25"
                >
                  <div
                    className="mb-4 grid h-11 w-11 place-items-center rounded-full font-[var(--font-display)] text-[14px] font-semibold text-white transition-transform group-hover:scale-105"
                    style={{ backgroundColor: m.color }}
                  >
                    {m.initials}
                  </div>
                  <h3 className="mb-0.5 font-[var(--font-display)] text-[14px] font-semibold">
                    {m.name}
                  </h3>
                  <p className="text-[12.5px] text-ink/55 dark:text-white/50">
                    {m.role}
                  </p>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
