import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Quote } from "lucide-react";
import { TEAM } from "../data/team";
import TeamAvatar from "../components/TeamAvatar";

const EASE = [0.16, 1, 0.3, 1];
const CONVERGE = { type: "spring", stiffness: 90, damping: 16, mass: 0.9 };

export default function Team() {
  return (
    <>
      <section className="border-b border-ink/8 pt-32 pb-16 dark:border-white/8 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mb-5 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim"
          >
            Meet the team
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: EASE }}
            className="mb-5 max-w-2xl font-[var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            The people running your systems
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
            className="max-w-xl text-[16.5px] leading-relaxed text-ink/60 dark:text-white/55"
          >
            Four people, three disciplines, one point of contact. Here's who
            you'll actually be working with once an engagement starts.
          </motion.p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {TEAM.map((m, i) => {
          const isReversed = i % 2 === 1;
          return (
            <section
              key={m.name}
              className={`grid items-center gap-10 py-16 sm:py-20 md:grid-cols-2 md:gap-12 lg:gap-16 ${
                i < TEAM.length - 1 ? "border-b border-ink/8 dark:border-white/8" : ""
              }`}
            >
              {/* photo — converges inward from whichever side it visually sits on */}
              <motion.div
                initial={{ opacity: 0, x: isReversed ? 140 : -140, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ ...CONVERGE, delay: 0.05 }}
                whileHover={{ y: -4 }}
                className={`mx-auto w-full max-w-[280px] ${
                  isReversed
                    ? "md:order-2 md:mx-0 md:justify-self-start"
                    : "md:order-1 md:mx-0 md:justify-self-end"
                }`}
              >
                <TeamAvatar initials={m.initials} color={m.color} delay={i * 0.05} />
              </motion.div>

              {/* description — converges inward from the opposite side of the photo */}
              <motion.div
                initial={{ opacity: 0, x: isReversed ? -140 : 140 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ ...CONVERGE, delay: 0.1 }}
                className={`mx-auto flex w-full max-w-xl flex-col items-start ${
                  isReversed
                    ? "md:order-1 md:mx-0 md:justify-self-end"
                    : "md:order-2 md:mx-0 md:justify-self-start"
                }`}
              >
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
                  className="mb-2 font-[var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.2em]"
                  style={{ color: m.color }}
                >
                  {m.role}
                </motion.p>
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.55, delay: 0.25, ease: EASE }}
                  className="mb-4 font-[var(--font-display)] text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  {m.name}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
                  className="mb-5 max-w-xl text-[15px] leading-relaxed text-ink/60 dark:text-white/55"
                >
                  {m.bio}
                </motion.p>

                <motion.div
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={{
                    hidden: {},
                    show: {
                      transition: { staggerChildren: 0.06, delayChildren: 0.35 },
                    },
                  }}
                  className="mb-6 flex flex-wrap justify-start gap-2"
                >
                  {m.tags.map((t) => (
                    <motion.span
                      key={t}
                      variants={{
                        hidden: { opacity: 0, y: 8, scale: 0.9 },
                        show: { opacity: 1, y: 0, scale: 1 },
                      }}
                      transition={{ duration: 0.35, ease: EASE }}
                      whileHover={{ scale: 1.06, borderColor: m.color }}
                      className="rounded-full border border-ink/12 px-3 py-1.5 text-[12px] font-medium text-ink/65 transition-colors dark:border-white/12 dark:text-white/60"
                    >
                      {t}
                    </motion.span>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
                  whileHover={{ y: -2 }}
                  className="relative w-full max-w-lg rounded-xl border border-ink/10 bg-ink/[0.02] p-5 text-left dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <motion.div
                    initial={{ opacity: 0, rotate: -8, scale: 0.8 }}
                    whileInView={{ opacity: 0.3, rotate: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.45, ease: EASE }}
                    className="mb-2"
                  >
                    <Quote size={18} style={{ color: m.color }} />
                  </motion.div>
                  <p className="text-[14px] italic leading-relaxed text-ink/70 dark:text-white/65">
                    "{m.quote}"
                  </p>
                </motion.div>
              </motion.div>
            </section>
          );
        })}
      </div>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col items-center gap-5 rounded-2xl border border-ink/10 p-10 text-center dark:border-white/10 sm:p-14"
          >
            <h2 className="max-w-md font-[var(--font-display)] text-2xl font-semibold tracking-tight sm:text-3xl">
              Ready to hand your systems to people who actually run them?
            </h2>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-transform dark:bg-white dark:text-abyss"
              >
                Start a conversation
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}