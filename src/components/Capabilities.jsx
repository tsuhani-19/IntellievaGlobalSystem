import { motion } from "framer-motion";

const GROUPS = [
  {
    title: "Cloud & Infrastructure",
    items: ["AWS", "Azure", "GCP", "Kubernetes", "Terraform", "Cloudflare"],
  },
  {
    title: "Engineering",
    items: ["React", "Node.js", "Python", "Go", "PostgreSQL", "GraphQL"],
  },
  {
    title: "Security & Ops",
    items: ["SIEM", "Zero Trust", "SOC 2 readiness", "Backup & DR", "IAM", "24/7 monitoring"],
  },
  {
    title: "Talent Operations",
    items: ["Technical screening", "ATS management", "Contract staffing", "Payroll & compliance", "Onboarding design", "Workforce planning"],
  },
];

export default function Capabilities() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim">
            What we actually work with
          </p>
          <h2 className="font-[var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
            Capabilities, not buzzwords
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((g, gi) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: gi * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-transparent p-1 transition-colors hover:border-ink/8 dark:hover:border-white/8"
            >
              <h3 className="mb-4 px-4 pt-3 text-[13px] font-semibold uppercase tracking-wide text-ink/45 dark:text-white/40">
                {g.title}
              </h3>
              <div className="flex flex-col gap-2.5 px-4 pb-3">
                {g.items.map((item, ii) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.35, delay: gi * 0.08 + ii * 0.04, ease: "easeOut" }}
                    className="group flex items-center gap-2 font-[var(--font-mono)] text-[13.5px] text-ink/75 dark:text-white/70"
                  >
                    <span className="h-1 w-1 rounded-full bg-ink/25 transition-all group-hover:w-2.5 group-hover:bg-signal dark:bg-white/25 dark:group-hover:bg-signal-dim" />
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
