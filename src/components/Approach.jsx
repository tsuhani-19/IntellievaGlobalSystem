import { motion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Assess",
    text: "We audit the current systems, codebase, or headcount gap before proposing anything — no boilerplate scope of work.",
  },
  {
    n: "02",
    title: "Architect",
    text: "A concrete plan: the infrastructure changes, the build spec, or the role profile, with named owners and timelines.",
  },
  {
    n: "03",
    title: "Implement",
    text: "Work happens in short, visible cycles. You see progress weekly, not at a single reveal at the end.",
  },
  {
    n: "04",
    title: "Operate",
    text: "We stay attached to what we build — monitoring the systems, supporting the software, checking in on the hire.",
  },
];

export default function Approach() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim">
            How an engagement runs
          </p>
          <h2 className="font-[var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
            The same four stages, every time
          </h2>
        </div>

        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="relative"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mb-5 font-[var(--font-display)] text-4xl font-semibold text-ink/12 dark:text-white/12"
              >
                {s.n}
              </motion.div>
              <h3 className="mb-2.5 font-[var(--font-display)] text-lg font-semibold">
                {s.title}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-ink/60 dark:text-white/55">
                {s.text}
              </p>
              {i < STEPS.length - 1 && (
                <div className="absolute -right-4 top-3 hidden h-px w-8 overflow-hidden bg-ink/15 dark:bg-white/15 lg:block">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 + 0.35, ease: "easeOut" }}
                    style={{ transformOrigin: "left", background: "var(--color-signal)" }}
                    className="h-full w-full dark:opacity-70"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
