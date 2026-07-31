import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/** IT — rack / ops board, not a marketing card */
export function ItBoard({ pillar }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
      className="overflow-hidden rounded-2xl border border-ink/12 bg-[#0f1a1c] text-[#d8e6e8] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-sm bg-[var(--color-node-a)]" />
          <span className="font-[var(--font-mono)] text-[10px] tracking-[0.16em] text-white/45">
            OPS · RACK
          </span>
        </div>
        <span className="font-[var(--font-mono)] text-[10px] text-[var(--color-node-a)]">
          MONITORING
        </span>
      </div>

      <div className="space-y-2 p-4">
        {[
          { name: "Edge firewall", status: "healthy", bar: 92 },
          { name: "CCTV NVR · floor 2", status: "healthy", bar: 88 },
          { name: "File server", status: "watch", bar: 64 },
          { name: "Helpdesk queue", status: "healthy", bar: 41 },
        ].map((row, i) => (
          <motion.div
            key={row.name}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 + i * 0.08, duration: 0.45, ease: EASE }}
            className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2.5"
          >
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-medium text-white/85">{row.name}</span>
              <span
                className={`font-[var(--font-mono)] text-[10px] uppercase tracking-wide ${
                  row.status === "watch" ? "text-amber-300/80" : "text-[var(--color-node-a)]"
                }`}
              >
                {row.status}
              </span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background:
                    row.status === "watch"
                      ? "color-mix(in srgb, #fbbf24 80%, white)"
                      : "var(--color-node-a)",
                }}
                initial={{ width: 0 }}
                animate={{ width: `${row.bar}%` }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.8, ease: EASE }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-3 border-t border-white/10">
        {pillar.metrics.map((m) => (
          <div key={m.label} className="border-r border-white/10 px-3 py-3 last:border-r-0">
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-wide text-white/35">
              {m.label}
            </p>
            <p className="mt-1 font-[var(--font-display)] text-[15px] font-semibold text-white/90">
              {m.value}
            </p>
            <p className="text-[11px] text-white/40">{m.hint}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/** Software — quiet terminal / ship panel */
export function DevWorkbench({ pillar }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
      className="overflow-hidden rounded-2xl border border-ink/12 bg-[#12141c] text-[#e4e6ef] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-sm bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-sm bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-sm bg-white/20" />
        <span className="ml-2 font-[var(--font-mono)] text-[10px] tracking-[0.14em] text-white/40">
          project update
        </span>
      </div>

      <div className="space-y-1.5 px-4 py-4 text-[13px] leading-relaxed">
        {pillar.snippet.map((line, i) => (
          <motion.p
            key={line.text}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.4, ease: EASE }}
            className={
              line.tone === "accent"
                ? "text-[var(--color-node-b)]"
                : line.tone === "ok"
                  ? "text-emerald-400/90"
                  : "text-white/45"
            }
          >
            <span className="mr-2 font-[var(--font-mono)] text-white/25">
              {String(i + 1).padStart(2, "0")}
            </span>
            {line.text}
          </motion.p>
        ))}
        <motion.span
          className="mt-1 inline-block h-3.5 w-[7px] bg-[var(--color-node-b)]"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1.1, repeat: Infinity }}
        />
      </div>

      <div className="grid grid-cols-3 border-t border-white/10">
        {pillar.metrics.map((m) => (
          <div key={m.label} className="border-r border-white/10 px-3 py-3 last:border-r-0">
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-wide text-white/35">
              {m.label}
            </p>
            <p className="mt-1 font-[var(--font-display)] text-[15px] font-semibold text-white/90">
              {m.value}
            </p>
            <p className="text-[11px] text-white/40">{m.hint}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/** HR — hiring pipeline board */
export function HrPipeline({ pillar }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
      className="overflow-hidden rounded-2xl border border-ink/12 bg-[#16131f] text-[#ebe6f5] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <span className="font-[var(--font-mono)] text-[10px] tracking-[0.16em] text-white/45">
          HIRING BOARD
        </span>
        <span className="font-[var(--font-mono)] text-[10px] text-[var(--color-node-c)]">
          ACTIVE ROLE
        </span>
      </div>

      <div className="px-4 py-4">
        <p className="mb-1 font-[var(--font-display)] text-[15px] font-semibold">
          Mid-level DevOps · Mumbai
        </p>
        <p className="mb-4 text-[12px] text-white/45">Contract-to-hire · screened against live infra work</p>

        <div className="grid grid-cols-4 gap-2">
          {pillar.pipeline.map((col, i) => (
            <motion.div
              key={col.stage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.09, duration: 0.45, ease: EASE }}
              className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5"
            >
              <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-wide text-white/35">
                {col.stage}
              </p>
              <p className="mt-2 text-[12px] font-medium leading-snug text-white/80">{col.count}</p>
              <motion.div
                className="mt-3 h-0.5 origin-left rounded-full"
                style={{ background: "var(--color-node-c)" }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5, ease: EASE }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 border-t border-white/10">
        {pillar.metrics.map((m) => (
          <div key={m.label} className="border-r border-white/10 px-3 py-3 last:border-r-0">
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-wide text-white/35">
              {m.label}
            </p>
            <p className="mt-1 font-[var(--font-display)] text-[15px] font-semibold text-white/90">
              {m.value}
            </p>
            <p className="text-[11px] text-white/40">{m.hint}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
