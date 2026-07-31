import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  Users,
  Briefcase,
  Clock,
  MapPin,
  Video,
  FileText,
  UserCheck,
  ArrowRight,
  BadgeCheck,
  Building2,
  MessageSquare,
  Sparkles,
  Star,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];
const ACCENT = "var(--color-node-c)";
const tint = (pct) => `color-mix(in srgb, ${ACCENT} ${pct}%, transparent)`;

function useCountUp(target, active, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return value;
}

/* ------------------------------------------------------------------ */
/*  1. Animated hiring funnel                                          */
/* ------------------------------------------------------------------ */

const FUNNEL = [
  { stage: "Applications", count: 186, note: "This quarter", icon: FileText },
  { stage: "Screened", count: 64, note: "Skill-checked", icon: BadgeCheck },
  { stage: "Interviewing", count: 22, note: "Active panels", icon: Video },
  { stage: "Offers out", count: 9, note: "Awaiting reply", icon: Briefcase },
  { stage: "Joined", count: 7, note: "This month", icon: UserCheck },
];

function FunnelCard({ f, i, active }) {
  const Icon = f.icon;
  const n = useCountUp(f.count, active, 900 + i * 120);

  return (
    <motion.div
      initial={{ opacity: 0, y: 48, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: i * 0.1, ease: EASE }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-paper-elev p-5 dark:border-white/10 dark:bg-abyss-elev"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl"
        style={{ background: ACCENT }}
        animate={{ opacity: [0.08, 0.2, 0.08], scale: [1, 1.15, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.25 }}
      />

      <motion.span
        className="relative mb-4 grid h-11 w-11 place-items-center rounded-xl"
        style={{ background: tint(14), color: ACCENT }}
        animate={{ rotate: [0, -6, 0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: i * 0.3 }}
      >
        <Icon size={18} />
      </motion.span>

      <p className="relative mb-1 font-[var(--font-mono)] text-[10px] uppercase tracking-wide text-ink/40 dark:text-white/35">
        Step {i + 1}
      </p>
      <p className="relative font-[var(--font-display)] text-[15px] font-semibold text-ink dark:text-white">
        {f.stage}
      </p>
      <p className="relative mt-2 text-3xl font-semibold tracking-tight" style={{ color: ACCENT }}>
        {n}
      </p>
      <p className="relative mt-1 text-[12px] text-ink/45 dark:text-white/40">{f.note}</p>

      {/* pulse ring on hover-ish continuous */}
      <motion.span
        aria-hidden="true"
        className="absolute bottom-3 right-3 h-2 w-2 rounded-full"
        style={{ background: ACCENT }}
        animate={{ scale: [1, 1.6, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
      />
    </motion.div>
  );
}

function HiringFunnel() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const lineScale = useSpring(
    useTransform(scrollYProgress, [0.1, 0.85], [0, 1]),
    { stiffness: 60, damping: 20 }
  );
  const tipLeft = useTransform(lineScale, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mb-10 max-w-xl"
      >
        <p
          className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em]"
          style={{ color: ACCENT }}
        >
          How hiring moves
        </p>
        <h2 className="mb-3 font-[var(--font-display)] text-3xl font-semibold tracking-tight text-ink dark:text-white sm:text-4xl">
          A live funnel — from first résumé to day one
        </h2>
        <p className="text-[15.5px] leading-relaxed text-ink/60 dark:text-white/55">
          Every technical role runs through the same stages. You always know
          where candidates sit, who owns the next step, and what's blocked.
        </p>
      </motion.div>

      <div className="relative [perspective:800px]">
        <div className="pointer-events-none absolute left-6 right-6 top-[42px] hidden h-[3px] rounded-full bg-ink/8 dark:bg-white/8 lg:block">
          <motion.div
            className="h-full origin-left rounded-full"
            style={{ scaleX: lineScale, background: ACCENT }}
          />
          <motion.div
            className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: ACCENT, left: tipLeft }}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
          {FUNNEL.map((f, i) => (
            <FunnelCard key={f.stage} f={f} i={i} active={inView} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  2. Candidate shortlist — dramatic card stack                       */
/* ------------------------------------------------------------------ */

const CANDIDATES = [
  {
    name: "Neha Kulkarni",
    role: "Sr. Backend Engineer",
    match: 94,
    location: "Mumbai",
    tags: ["Node.js", "PostgreSQL", "AWS"],
    status: "Interview",
    note: "Strong system design. Cleared technical screen in 48 hours.",
  },
  {
    name: "Vikram Shetty",
    role: "DevOps Engineer",
    match: 88,
    location: "Bengaluru",
    tags: ["Kubernetes", "Terraform", "CI/CD"],
    status: "Screened",
    note: "Hands-on infra background — can vet the work, not just the résumé.",
  },
  {
    name: "Sana Merchant",
    role: "QA Automation Lead",
    match: 81,
    location: "Pune",
    tags: ["Cypress", "Playwright", "API tests"],
    status: "Shortlist",
    note: "Built test platforms at scale. Ready for hiring-manager round.",
  },
  {
    name: "Rahul Deshmukh",
    role: "Platform Engineer",
    match: 97,
    location: "Remote",
    tags: ["Go", "Kafka", "Observability"],
    status: "Offer",
    note: "Offer drafted. Compensation aligned with market band.",
  },
];

function CandidateShortlist() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const stackY = useSpring(useTransform(scrollYProgress, [0, 1], [60, 0]), {
    stiffness: 80,
    damping: 18,
  });

  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => (i + 1) % CANDIDATES.length);
    }, 3800);
    return () => clearInterval(id);
  }, []);

  const c = CANDIDATES[active];
  const match = useCountUp(c.match, true, 700);

  return (
    <div ref={ref} className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
      <motion.div
        initial={{ opacity: 0, x: -28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <p
          className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em]"
          style={{ color: ACCENT }}
        >
          Pre-screened shortlists
        </p>
        <h2 className="mb-4 font-[var(--font-display)] text-3xl font-semibold tracking-tight text-ink dark:text-white sm:text-4xl">
          Small lists. Real matches. No résumé floods.
        </h2>
        <p className="mb-6 max-w-md text-[15px] leading-relaxed text-ink/60 dark:text-white/55">
          We send a handful of people who already passed a skill screen for
          the role you're hiring — so your time goes into deciding, not
          filtering.
        </p>
        <ul className="space-y-3">
          {[
            "Match scored against the actual job, not keywords",
            "Direct hire, contract, or contract-to-hire",
            "Feedback captured after every interview stage",
          ].map((t, i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.08 }}
              className="flex gap-3 text-[14px] text-ink/65 dark:text-white/60"
            >
              <motion.span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm"
                style={{ background: ACCENT }}
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              />
              {t}
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <motion.div style={{ y: stackY }} className="relative min-h-[360px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 rounded-[2rem] opacity-40 blur-3xl dark:opacity-60"
          style={{
            background: `radial-gradient(circle, ${tint(50)}, transparent 70%)`,
          }}
        />

        {CANDIDATES.map((card, i) => {
          const offset = (i - active + CANDIDATES.length) % CANDIDATES.length;
          if (offset > 2) return null;
          return (
            <motion.div
              key={card.name}
              className="absolute inset-x-0 top-0"
              animate={{
                y: offset * 16,
                scale: 1 - offset * 0.045,
                opacity: 1 - offset * 0.25,
                rotate: offset === 0 ? 0 : offset % 2 === 0 ? -1.5 : 1.5,
                zIndex: 10 - offset,
              }}
              transition={{ type: "spring", stiffness: 140, damping: 16 }}
            >
              <div className="overflow-hidden rounded-2xl border border-ink/10 bg-paper-elev p-6 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.4)] dark:border-white/10 dark:bg-abyss-elev">
                {offset === 0 ? (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={c.name}
                      initial={{ opacity: 0, rotateY: 40, filter: "blur(6px)" }}
                      animate={{ opacity: 1, rotateY: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, rotateY: -30, filter: "blur(4px)" }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <div className="mb-4 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <motion.span
                            className="grid h-12 w-12 place-items-center rounded-full text-[13px] font-bold text-white"
                            style={{ background: ACCENT }}
                            animate={{ boxShadow: [`0 0 0 0 ${tint(40)}`, `0 0 0 12px ${tint(0)}`] }}
                            transition={{ duration: 1.8, repeat: Infinity }}
                          >
                            {c.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </motion.span>
                          <div>
                            <p className="font-[var(--font-display)] text-[17px] font-semibold text-ink dark:text-white">
                              {c.name}
                            </p>
                            <p className="text-[13px] text-ink/50 dark:text-white/45">{c.role}</p>
                          </div>
                        </div>
                        <motion.span
                          key={c.match}
                          initial={{ scale: 0.6 }}
                          animate={{ scale: 1 }}
                          className="rounded-full px-2.5 py-1 text-[11px] font-bold"
                          style={{ background: tint(14), color: ACCENT }}
                        >
                          {match}% match
                        </motion.span>
                      </div>

                      <div className="mb-3 flex flex-wrap items-center gap-2 text-[12px] text-ink/50 dark:text-white/45">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={12} /> {c.location}
                        </span>
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                          style={{ background: tint(12), color: ACCENT }}
                        >
                          {c.status}
                        </span>
                      </div>

                      <p className="mb-4 text-[13.5px] leading-relaxed text-ink/60 dark:text-white/55">
                        {c.note}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {c.tags.map((t, ti) => (
                          <motion.span
                            key={t}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + ti * 0.06 }}
                            className="rounded-full border border-ink/10 px-2.5 py-1 text-[11px] font-medium text-ink/60 dark:border-white/10 dark:text-white/55"
                          >
                            {t}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <div className="h-[210px]" />
                )}
              </div>
            </motion.div>
          );
        })}

        <div className="relative z-20 flex justify-center gap-2 pt-[310px]">
          {CANDIDATES.map((card, i) => (
            <button
              key={card.name}
              type="button"
              onClick={() => setActive(i)}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: i === active ? 24 : 7,
                background: i === active ? ACCENT : "color-mix(in srgb, currentColor 20%, transparent)",
              }}
              aria-label={card.name}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  3. Talent constellation — replaces week panel                      */
/* ------------------------------------------------------------------ */

const ORBIT = [
  { label: "Engineering", x: 18, y: 28, delay: 0 },
  { label: "DevOps", x: 72, y: 18, delay: 0.2 },
  { label: "QA", x: 82, y: 58, delay: 0.4 },
  { label: "Product", x: 28, y: 72, delay: 0.15 },
  { label: "Data", x: 55, y: 78, delay: 0.35 },
  { label: "Security", x: 48, y: 38, delay: 0.5 },
];

function TalentConstellation() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [0.85, 1]), {
    stiffness: 70,
    damping: 18,
  });
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.25, 1], [0, 0.5, 1]), {
    stiffness: 80,
    damping: 20,
  });

  return (
    <div ref={ref} className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <p
          className="mb-3 inline-flex items-center gap-2 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em]"
          style={{ color: ACCENT }}
        >
          <Sparkles size={12} /> Talent map
        </p>
        <h2 className="mb-4 font-[var(--font-display)] text-3xl font-semibold tracking-tight text-ink dark:text-white sm:text-4xl">
          Roles we fill — connected as one search
        </h2>
        <p className="mb-6 max-w-md text-[15px] leading-relaxed text-ink/60 dark:text-white/55">
          Engineering, DevOps, QA, product, data, and security hires share the
          same screening discipline. One desk owns the pipeline end to end.
        </p>
        <div className="flex flex-wrap gap-2">
          {["Direct hire", "Contract", "Contract-to-hire"].map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.08 }}
              whileHover={{ scale: 1.05 }}
              className="rounded-full border px-3.5 py-1.5 text-[12px] font-semibold"
              style={{ borderColor: tint(35), color: ACCENT, background: tint(10) }}
            >
              {t}
            </motion.span>
          ))}
        </div>
      </motion.div>

      <motion.div
        style={{ scale, opacity }}
        className="relative mx-auto aspect-square w-full max-w-[420px]"
      >
        {/* glow */}
        <motion.div
          className="absolute inset-[15%] rounded-full blur-3xl"
          style={{ background: tint(40) }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* rings */}
        <motion.div
          className="absolute inset-[8%] rounded-full border border-dashed"
          style={{ borderColor: tint(25) }}
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-[22%] rounded-full border"
          style={{ borderColor: tint(20) }}
          animate={{ rotate: -360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        />

        {/* center hub */}
        <div className="absolute left-1/2 top-1/2 z-10 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ink/10 bg-paper-elev text-center shadow-lg dark:border-white/15 dark:bg-abyss-elev">
          <div>
            <Users size={18} style={{ color: ACCENT }} className="mx-auto mb-1" />
            <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-wide text-ink/45 dark:text-white/40">
              Talent
            </p>
          </div>
        </div>

        {ORBIT.map((n) => (
          <motion.div
            key={n.label}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + n.delay, type: "spring", stiffness: 160 }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3 + n.delay,
                repeat: Infinity,
                ease: "easeInOut",
                delay: n.delay,
              }}
              whileHover={{ scale: 1.08 }}
              className="rounded-xl border border-ink/10 bg-paper-elev px-3 py-2 shadow-md dark:border-white/12 dark:bg-abyss-elev"
            >
              <p className="whitespace-nowrap text-[12px] font-semibold text-ink dark:text-white">
                {n.label}
              </p>
              <motion.span
                className="mt-1 block h-0.5 w-full rounded-full"
                style={{ background: ACCENT }}
                animate={{ scaleX: [0.4, 1, 0.4] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: n.delay }}
              />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  4. Engagement modes                                                */
/* ------------------------------------------------------------------ */

const MODES = [
  {
    title: "Direct hire",
    text: "Permanent placements for engineering and IT roles, with a shortlist you can actually interview.",
    icon: Building2,
  },
  {
    title: "Contract staffing",
    text: "Project or surge capacity — screened contractors who can start on a clear scope.",
    icon: Clock,
  },
  {
    title: "Contract-to-hire",
    text: "Try the fit before you convert. Same screening standard as a full-time search.",
    icon: ArrowRight,
  },
  {
    title: "Workforce planning",
    text: "Headcount roadmap for teams scaling eng or IT — roles sequenced, not guesswork.",
    icon: Users,
  },
];

function EngagementModes() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 max-w-xl"
      >
        <p
          className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em]"
          style={{ color: ACCENT }}
        >
          How we engage
        </p>
        <h2 className="font-[var(--font-display)] text-3xl font-semibold tracking-tight text-ink dark:text-white sm:text-4xl">
          Four ways to staff — one screening bar
        </h2>
      </motion.div>
      <div className="grid gap-4 sm:grid-cols-2">
        {MODES.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.09, ease: EASE }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-paper-elev p-6 dark:border-white/10 dark:bg-abyss-elev"
            >
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl"
                style={{ background: ACCENT }}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.18 }}
              />
              <div className="relative mb-4 flex items-center gap-3">
                <motion.span
                  className="grid h-10 w-10 place-items-center rounded-xl"
                  style={{ background: tint(14), color: ACCENT }}
                  whileHover={{ rotate: -8, scale: 1.08 }}
                >
                  <Icon size={18} />
                </motion.span>
                <h3 className="font-[var(--font-display)] text-[17px] font-semibold text-ink dark:text-white">
                  {m.title}
                </h3>
              </div>
              <p className="relative text-[14px] leading-relaxed text-ink/60 dark:text-white/55">
                {m.text}
              </p>
              <motion.div
                className="relative mt-4 h-px w-0 group-hover:w-full"
                style={{ background: ACCENT }}
                transition={{ duration: 0.35 }}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  5. Process strip                                                   */
/* ------------------------------------------------------------------ */

const STEPS = [
  { n: "01", title: "Role brief", text: "Skills, level, and must-haves — written with your hiring lead." },
  { n: "02", title: "Source & screen", text: "We filter for the work, not buzzwords on a CV." },
  { n: "03", title: "Shortlist", text: "A few strong profiles — not a stack of résumés." },
  { n: "04", title: "Close & onboard", text: "Offer support, joining, and early check-ins." },
];

function ProcessStrip() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const rail = useSpring(useTransform(scrollYProgress, [0.15, 0.9], [0, 1]), {
    stiffness: 55,
    damping: 20,
  });

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl border border-ink/10 bg-gradient-to-br from-paper-elev to-paper p-6 dark:border-white/10 dark:from-abyss-elev dark:to-abyss sm:p-8"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full blur-3xl"
        style={{ background: tint(35) }}
        animate={{ x: [0, 40, 0], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      <div className="relative mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p
            className="mb-2 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em]"
            style={{ color: ACCENT }}
          >
            Engagement flow
          </p>
          <h2 className="font-[var(--font-display)] text-2xl font-semibold tracking-tight text-ink dark:text-white sm:text-3xl">
            Clear stages. Named owners.
          </h2>
        </div>
        <motion.span
          className="inline-flex items-center gap-1.5 text-[13px] font-medium"
          style={{ color: ACCENT }}
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <MessageSquare size={14} /> Talk to talent desk
        </motion.span>
      </div>

      <div className="relative mb-2 hidden h-1 overflow-hidden rounded-full bg-ink/8 dark:bg-white/8 lg:block">
        <motion.div
          className="h-full origin-left rounded-full"
          style={{ scaleX: rail, background: ACCENT }}
        />
      </div>

      <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: EASE }}
            whileHover={{ y: -4 }}
            className="relative"
          >
            <motion.p
              className="mb-2 font-[var(--font-display)] text-3xl font-semibold"
              style={{ color: tint(40) }}
              whileInView={{ color: ACCENT }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              {s.n}
            </motion.p>
            <h3 className="mb-1.5 font-[var(--font-display)] text-[15px] font-semibold text-ink dark:text-white">
              {s.title}
            </h3>
            <p className="text-[13px] leading-relaxed text-ink/55 dark:text-white/50">{s.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  6. Placement pulse — social proof strip                            */
/* ------------------------------------------------------------------ */

function PlacementPulse() {
  const items = [
    { icon: Star, label: "Offer accept", value: "91%" },
    { icon: Clock, label: "Avg. time to hire", value: "22 days" },
    { icon: UserCheck, label: "Joined this month", value: "7" },
    { icon: Briefcase, label: "Open requisitions", value: "14" },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it, i) => {
        const Icon = it.icon;
        return (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.45 }}
            whileHover={{ y: -5 }}
            className="relative overflow-hidden rounded-2xl border border-ink/10 bg-paper-elev px-5 py-4 dark:border-white/10 dark:bg-abyss-elev"
          >
            <motion.div
              className="absolute inset-x-0 bottom-0 h-[2px] origin-left"
              style={{ background: ACCENT }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
            />
            <div className="mb-2 flex items-center gap-2 text-ink/40 dark:text-white/35">
              <Icon size={14} style={{ color: ACCENT }} />
              <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-wide">
                {it.label}
              </span>
            </div>
            <p className="font-[var(--font-display)] text-2xl font-semibold text-ink dark:text-white">
              {it.value}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function HrShowcase() {
  return (
    <section className="border-b border-ink/8 py-16 dark:border-white/8 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-24 px-5 sm:space-y-28 sm:px-8">
        <HiringFunnel />
        <PlacementPulse />
        <CandidateShortlist />
        <TalentConstellation />
        <EngagementModes />
        <ProcessStrip />
      </div>
    </section>
  );
}
