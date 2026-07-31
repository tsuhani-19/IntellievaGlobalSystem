import Approach from "../components/Approach";
import CTA from "../components/CTA";

export default function ApproachPage() {
  return (
    <>
      <section className="border-b border-ink/8 pt-32 pb-4 dark:border-white/8 sm:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="mb-5 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim">
            Process
          </p>
          <h1 className="mb-5 max-w-2xl font-[var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
            The same four stages, every time
          </h1>
          <p className="max-w-xl text-[16.5px] leading-relaxed text-ink/60 dark:text-white/55">
            Whether it's a server room, a codebase, or a headcount gap — every
            engagement moves through assess, architect, implement, operate. No
            engagement skips a stage.
          </p>
        </div>
      </section>
      <Approach />
      <CTA />
    </>
  );
}
