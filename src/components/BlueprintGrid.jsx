export default function BlueprintGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse">
            <path
              d="M 42 0 L 0 0 0 42"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-ink/[0.06] dark:text-white/[0.055]"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* corner registration ticks — schematic / blueprint vocabulary */}
      <div className="absolute left-6 top-24 h-5 w-px bg-ink/15 dark:bg-white/15 sm:left-10" />
      <div className="absolute left-6 top-24 h-px w-5 bg-ink/15 dark:bg-white/15 sm:left-10" />
      <div className="absolute right-6 top-24 h-5 w-px bg-ink/15 dark:bg-white/15 sm:right-10" />
      <div className="absolute right-6 top-24 h-px w-5 -translate-x-full bg-ink/15 dark:bg-white/15 sm:right-10" />

      <div className="absolute right-6 top-24 hidden font-[var(--font-mono)] text-[10px] tracking-widest text-ink/30 dark:text-white/25 sm:right-10 sm:block">
        REV. 04 &nbsp;/&nbsp; SYS-3
      </div>
    </div>
  );
}
