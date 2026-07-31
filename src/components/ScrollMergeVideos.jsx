import { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

const CLIPS = [
  {
    key: "infra",
    label: "Infrastructure",
    tag: "OPS FEED",
    color: "var(--color-node-a)",
    draw: drawServers,
  },
  {
    key: "build",
    label: "Software",
    tag: "BUILD FEED",
    color: "var(--color-node-b)",
    draw: drawCode,
  },
  {
    key: "talent",
    label: "Talent",
    tag: "HIRE FEED",
    color: "var(--color-node-c)",
    draw: drawNetwork,
  },
];

function drawServers(ctx, w, h, t) {
  ctx.fillStyle = "#0b1416";
  ctx.fillRect(0, 0, w, h);

  const cols = 6;
  const rows = 8;
  const gap = 8;
  const pad = 28;
  const cellW = (w - pad * 2 - gap * (cols - 1)) / cols;
  const cellH = (h - pad * 2 - gap * (rows - 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = pad + c * (cellW + gap);
      const y = pad + r * (cellH + gap);
      ctx.fillStyle = "#132226";
      ctx.fillRect(x, y, cellW, cellH);
      ctx.strokeStyle = "rgba(46,143,156,0.25)";
      ctx.strokeRect(x + 0.5, y + 0.5, cellW - 1, cellH - 1);

      for (let i = 0; i < 4; i++) {
        const on = Math.sin(t * 3 + r * 0.7 + c * 1.3 + i) > 0.2;
        ctx.fillStyle = on ? "#2E8F9C" : "rgba(46,143,156,0.2)";
        ctx.fillRect(x + 6 + i * 8, y + cellH / 2 - 2, 5, 5);
      }
    }
  }

  // scanline
  const sy = ((t * 40) % (h + 40)) - 20;
  const grad = ctx.createLinearGradient(0, sy - 30, 0, sy + 30);
  grad.addColorStop(0, "transparent");
  grad.addColorStop(0.5, "rgba(46,143,156,0.12)");
  grad.addColorStop(1, "transparent");
  ctx.fillStyle = grad;
  ctx.fillRect(0, sy - 30, w, 60);
}

function drawCode(ctx, w, h, t) {
  ctx.fillStyle = "#0e1018";
  ctx.fillRect(0, 0, w, h);

  const lines = [
    "deploy.pipeline({ env: 'staging' })",
    "await tests.run('integration')",
    "api.mount('/v1', handlers)",
    "cache.warm(keys.session)",
    "release.tag('1.4.2')",
    "monitor.attach(service.core)",
    "handover.write(runbook)",
    "git.push('origin/main')",
  ];

  ctx.font = "13px ui-monospace, monospace";
  const lineH = 28;
  const offset = Math.floor(t * 1.6) % lines.length;

  for (let i = 0; i < 12; i++) {
    const idx = (offset + i) % lines.length;
    const y = 40 + i * lineH;
    const alpha = 0.25 + (i / 12) * 0.75;
    ctx.fillStyle = `rgba(62,99,201,${alpha * 0.35})`;
    ctx.fillText(String(i + 1).padStart(2, "0"), 18, y);
    ctx.fillStyle = `rgba(200,210,240,${alpha})`;
    const text = lines[idx];
    const reveal = Math.min(text.length, Math.floor(((t * 12 + i * 3) % (text.length + 8))));
    ctx.fillText(text.slice(0, reveal), 52, y);
  }

  // cursor
  const cy = 40 + 5 * lineH;
  ctx.fillStyle = "#3E63C9";
  if (Math.floor(t * 2) % 2 === 0) ctx.fillRect(52 + 140, cy - 12, 8, 14);
}

function drawNetwork(ctx, w, h, t) {
  ctx.fillStyle = "#120f1a";
  ctx.fillRect(0, 0, w, h);

  const nodes = [
    { x: 0.2, y: 0.35 },
    { x: 0.5, y: 0.22 },
    { x: 0.78, y: 0.38 },
    { x: 0.32, y: 0.68 },
    { x: 0.62, y: 0.72 },
    { x: 0.5, y: 0.5 },
  ];

  const edges = [
    [0, 5],
    [1, 5],
    [2, 5],
    [3, 5],
    [4, 5],
    [0, 1],
    [2, 4],
    [3, 4],
  ];

  edges.forEach(([a, b], i) => {
    const n1 = nodes[a];
    const n2 = nodes[b];
    const x1 = n1.x * w;
    const y1 = n1.y * h;
    const x2 = n2.x * w;
    const y2 = n2.y * h;
    ctx.strokeStyle = "rgba(107,82,184,0.35)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const p = (Math.sin(t * 1.5 + i) + 1) / 2;
    const px = x1 + (x2 - x1) * p;
    const py = y1 + (y2 - y1) * p;
    ctx.fillStyle = "#6B52B8";
    ctx.beginPath();
    ctx.arc(px, py, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  nodes.forEach((n, i) => {
    const pulse = 6 + Math.sin(t * 2 + i) * 2;
    ctx.beginPath();
    ctx.arc(n.x * w, n.y * h, pulse + 6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(107,82,184,0.12)";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(n.x * w, n.y * h, 5, 0, Math.PI * 2);
    ctx.fillStyle = i === 5 ? "#A89BE0" : "#6B52B8";
    ctx.fill();
  });
}

function FeedCanvas({ draw, color }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf = 0;
    let start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const tick = (now) => {
      const t = (now - start) / 1000;
      const { width, height } = canvas.getBoundingClientRect();
      draw(ctx, width, height, t);
      // vignette tint
      const g = ctx.createRadialGradient(
        width / 2,
        height / 2,
        width * 0.2,
        width / 2,
        height / 2,
        width * 0.75
      );
      g.addColorStop(0, "transparent");
      g.addColorStop(1, "rgba(0,0,0,0.35)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [draw]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-abyss">
      <canvas ref={ref} className="h-full w-full" />
      <div
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-screen"
        style={{
          background: `linear-gradient(135deg, ${color}, transparent 55%)`,
        }}
      />
    </div>
  );
}

function Clip({ clip, style, progress }) {
  const labelOpacity = useTransform(progress, [0.55, 0.85], [1, 0]);

  return (
    <motion.div
      style={style}
      className="absolute left-1/2 top-1/2 h-[42vmin] w-[58vmin] max-h-[320px] max-w-[480px] overflow-hidden rounded-2xl border border-white/15 bg-abyss shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]"
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-3 py-2 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-sm" style={{ background: clip.color }} />
          <span className="font-[var(--font-mono)] text-[9px] tracking-[0.16em] text-white/50">
            {clip.tag}
          </span>
        </div>
        <motion.span
          className="h-1.5 w-1.5 rounded-sm bg-emerald-400/80"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        />
      </div>
      <div className="h-[calc(100%-34px)]">
        <FeedCanvas draw={clip.draw} color={clip.color} />
      </div>
      <motion.div
        style={{ opacity: labelOpacity }}
        className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-black/50 px-2.5 py-1 font-[var(--font-display)] text-[12px] font-semibold text-white/90 backdrop-blur-sm"
      >
        {clip.label}
      </motion.div>
    </motion.div>
  );
}

export default function ScrollMergeVideos() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // panel 0 — from upper left, dropping in
  const x0 = useTransform(scrollYProgress, [0, 0.55, 0.85], ["-34vw", "-18vw", "0vw"]);
  const y0 = useTransform(scrollYProgress, [0, 0.55, 0.85], ["-28vh", "-8vh", "0vh"]);
  const r0 = useTransform(scrollYProgress, [0, 0.85], [-8, 0]);
  const s0 = useTransform(scrollYProgress, [0, 0.55, 0.9], [0.72, 0.88, 1.02]);

  // panel 1 — from upper right
  const x1 = useTransform(scrollYProgress, [0, 0.55, 0.85], ["34vw", "18vw", "0vw"]);
  const y1 = useTransform(scrollYProgress, [0, 0.55, 0.85], ["-22vh", "-4vh", "0vh"]);
  const r1 = useTransform(scrollYProgress, [0, 0.85], [7, 0]);
  const s1 = useTransform(scrollYProgress, [0, 0.55, 0.9], [0.7, 0.88, 1.02]);

  // panel 2 — rising from below
  const x2 = useTransform(scrollYProgress, [0, 0.55, 0.85], ["0vw", "0vw", "0vw"]);
  const y2 = useTransform(scrollYProgress, [0, 0.55, 0.85], ["36vh", "14vh", "0vh"]);
  const r2 = useTransform(scrollYProgress, [0, 0.85], [3, 0]);
  const s2 = useTransform(scrollYProgress, [0, 0.55, 0.9], [0.68, 0.86, 1.02]);

  const mergeOpacity = useTransform(scrollYProgress, [0.7, 0.95], [0, 1]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.2, 0.45], [1, 0.6, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0.75, 0.95], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.75, 0.95], [24, 0]);

  const filter0 = useMotionTemplate`brightness(${useTransform(scrollYProgress, [0.6, 0.95], [1, 0.55])})`;
  const filter1 = useMotionTemplate`brightness(${useTransform(scrollYProgress, [0.6, 0.95], [1, 0.7])})`;

  return (
    <section
      ref={ref}
      className="relative h-[260vh] border-b border-ink/8 dark:border-white/8"
      aria-label="Systems converging as you scroll"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-[#07090c]">
        {/* atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[50vmin] w-[50vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-node-b) 40%, transparent), transparent 70%)",
            opacity: mergeOpacity,
          }}
        />

        <motion.p
          style={{ opacity: hintOpacity }}
          className="absolute top-10 left-1/2 z-20 -translate-x-1/2 font-[var(--font-mono)] text-[11px] tracking-[0.22em] text-white/40"
        >
          SCROLL TO MERGE SYSTEMS
        </motion.p>

        {/* three feeds coming down / in and merging */}
        <Clip
          clip={CLIPS[0]}
          progress={scrollYProgress}
          style={{
            x: x0,
            y: y0,
            rotate: r0,
            scale: s0,
            translateX: "-50%",
            translateY: "-50%",
            zIndex: 1,
            filter: filter0,
          }}
        />
        <Clip
          clip={CLIPS[1]}
          progress={scrollYProgress}
          style={{
            x: x1,
            y: y1,
            rotate: r1,
            scale: s1,
            translateX: "-50%",
            translateY: "-50%",
            zIndex: 2,
            filter: filter1,
          }}
        />
        <Clip
          clip={CLIPS[2]}
          progress={scrollYProgress}
          style={{
            x: x2,
            y: y2,
            rotate: r2,
            scale: s2,
            translateX: "-50%",
            translateY: "-50%",
            zIndex: 3,
          }}
        />

        {/* merged caption */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="pointer-events-none absolute bottom-16 left-1/2 z-30 w-[min(90vw,520px)] -translate-x-1/2 text-center"
        >
          <p className="mb-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-white/45">
            One engagement
          </p>
          <p className="font-[var(--font-display)] text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Infrastructure, software, and talent —
            <span className="bg-gradient-to-r from-[var(--color-node-a)] via-[var(--color-node-b)] to-[var(--color-node-c)] bg-clip-text text-transparent">
              {" "}
              locked together
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
