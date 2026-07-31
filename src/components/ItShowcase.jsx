import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import {
  Laptop,
  Server,
  Printer,
  Projector,
  Shield,
  Camera,
  Bell,
  DoorOpen,
  Phone,
  Building2,
  Home,
  Flame,
  Search,
  CheckCircle2,
  HardDrive,
  Wifi,
  Headphones,
} from "lucide-react";
import { SERVICE_GROUPS } from "../data/services";

const EASE = [0.16, 1, 0.3, 1];
const ACCENT = "var(--color-node-a)";
const tint = (pct) => `color-mix(in srgb, ${ACCENT} ${pct}%, transparent)`;

const IT_ITEMS = SERVICE_GROUPS.find((g) => g.path === "/it-management")?.items ?? [];

/* Each key is a hardware tile — face looks like a product photo */
const KEYS = [
  {
    id: "laptop",
    label: "Laptop",
    query: "Desktops & Laptops",
    icon: Laptop,
    face: "from-[#1a3a42] via-[#2d6a75] to-[#3d9a8f]",
    result: {
      title: "Desktops & Laptops",
      blurb: "Supply, setup, imaging, and AMC for office workstations.",
      tags: ["Imaging", "AMC", "On-site"],
    },
  },
  {
    id: "server",
    label: "Server",
    query: "Servers",
    icon: Server,
    face: "from-[#152028] via-[#2a4a5c] to-[#3d7a8a]",
    result: {
      title: "Servers",
      blurb: "Rack, file, and edge servers — monitored and patched.",
      tags: ["Uptime", "Patching", "Backup"],
    },
  },
  {
    id: "printer",
    label: "Printer",
    query: "Printers",
    icon: Printer,
    face: "from-[#1e2430] via-[#3a4558] to-[#5a6a7e]",
    result: {
      title: "Printers",
      blurb: "Fleet install, drivers, and consumables support.",
      tags: ["Fleet", "Drivers", "Support"],
    },
  },
  {
    id: "projector",
    label: "Projector",
    query: "Projector Sales",
    icon: Projector,
    face: "from-[#241828] via-[#4a3060] to-[#6a4a88]",
    result: {
      title: "Projector Sales",
      blurb: "Meeting-room projectors with install and calibration.",
      tags: ["Sales", "Install", "Rooms"],
    },
  },
  {
    id: "firewall",
    label: "Firewall",
    query: "Firewall Security",
    icon: Shield,
    face: "from-[#1a2820] via-[#2a5840] to-[#3a8860]",
    result: {
      title: "Firewall Security",
      blurb: "Perimeter hardening, rules, and threat monitoring.",
      tags: ["Perimeter", "Rules", "Alerts"],
    },
  },
  {
    id: "cctv",
    label: "CCTV",
    query: "CCTV Systems",
    icon: Camera,
    face: "from-[#1a1e2a] via-[#2a3858] to-[#3a5088]",
    result: {
      title: "CCTV Systems",
      blurb: "Cameras, NVR, remote view, and floor coverage plans.",
      tags: ["NVR", "Remote", "Coverage"],
    },
  },
  {
    id: "alarm",
    label: "Alarm",
    query: "Intruder Alarm",
    icon: Bell,
    face: "from-[#2a1818] via-[#5a3030] to-[#8a4848]",
    result: {
      title: "Intruder Alarm",
      blurb: "Sensors, panels, and linked response for premises.",
      tags: ["Sensors", "Panels", "Response"],
    },
  },
  {
    id: "barrier",
    label: "Barrier",
    query: "Boom Barrier",
    icon: DoorOpen,
    face: "from-[#1e2218] via-[#3a4830] to-[#5a6840]",
    result: {
      title: "Boom Barrier",
      blurb: "Access control at gates — wired into your security stack.",
      tags: ["Access", "Gates", "Control"],
    },
  },
  {
    id: "intercom",
    label: "Intercom",
    query: "Intercom",
    icon: Phone,
    face: "from-[#182228] via-[#304850] to-[#486870]",
    result: {
      title: "Intercom",
      blurb: "Door and floor intercoms for offices and campuses.",
      tags: ["Door", "Campus", "Audio"],
    },
  },
  {
    id: "office",
    label: "Office",
    query: "Office Automation",
    icon: Building2,
    face: "from-[#181e28] via-[#304060] to-[#4860a0]",
    result: {
      title: "Office Automation",
      blurb: "Shared devices, networking, and day-to-day IT ops.",
      tags: ["Network", "Devices", "Ops"],
    },
  },
  {
    id: "home",
    label: "Home",
    query: "Home Automation",
    icon: Home,
    face: "from-[#221a18] via-[#504030] to-[#807050]",
    result: {
      title: "Home Automation",
      blurb: "Smart control for residences and executive spaces.",
      tags: ["Smart", "Control", "Spaces"],
    },
  },
  {
    id: "fire",
    label: "Fire",
    query: "Fire Extinguisher",
    icon: Flame,
    face: "from-[#2a1a14] via-[#6a3820] to-[#a05030]",
    result: {
      title: "Fire Extinguisher",
      blurb: "Safety kits and compliance for IT and facilities floors.",
      tags: ["Safety", "Compliance", "Kits"],
    },
  },
];

const EXTRA_RESULTS = [
  {
    title: "Helpdesk & SLAs",
    blurb: "Tiered support with same-day priority response.",
    tags: ["SLA", "Tickets", "On-site"],
    icon: Headphones,
  },
  {
    title: "Backup & DR",
    blurb: "Scheduled backups and a written recovery plan.",
    tags: ["Backup", "DR", "Restore"],
    icon: HardDrive,
  },
  {
    title: "Network & Wi‑Fi",
    blurb: "Stable LAN/WAN with access control and monitoring.",
    tags: ["LAN", "Wi‑Fi", "Monitor"],
    icon: Wifi,
  },
];

/* ------------------------------------------------------------------ */
/*  Hardware key face (product-photo style)                            */
/* ------------------------------------------------------------------ */

function KeyFace({ face, icon: Icon, label, pressed }) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-[10px] bg-gradient-to-br ${face} transition-transform duration-100 ${
        pressed ? "scale-[0.94] brightness-125" : ""
      }`}
    >
      {/* fake photo grain / sheen */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.35), transparent 55%), radial-gradient(ellipse at 80% 90%, rgba(0,0,0,0.35), transparent 50%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 3px)",
        }}
      />
      <div className="relative flex h-full flex-col items-center justify-center gap-1.5 p-2 text-white">
        <Icon size={22} strokeWidth={1.6} className="drop-shadow-md sm:size-[26px]" />
        <span className="text-center font-[var(--font-mono)] text-[9px] font-medium uppercase tracking-[0.12em] text-white/85 sm:text-[10px]">
          {label}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  LCD results display                                                */
/* ------------------------------------------------------------------ */

function LcdDisplay({ typed, phase, activeKey, results }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c1416] shadow-[inset_0_0_40px_rgba(0,0,0,0.45)]">
      {/* scanline */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 z-10 h-8 bg-gradient-to-b from-transparent via-[color-mix(in_srgb,var(--color-node-a)_18%,transparent)] to-transparent"
        animate={{ top: ["-10%", "110%"] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
      />

      <div className="flex items-center justify-between border-b border-white/8 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <motion.span
            className="h-2 w-2 rounded-full"
            style={{ background: ACCENT }}
            animate={{ opacity: [1, 0.35, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-white/40">
            IT console · search
          </span>
        </div>
        <span className="font-[var(--font-mono)] text-[10px]" style={{ color: ACCENT }}>
          {phase === "assemble"
            ? "ASSEMBLING"
            : phase === "typing"
              ? "TYPING"
              : "RESULTS"}
        </span>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {/* search row */}
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3">
          <Search size={15} className="shrink-0 text-white/35" />
          <p className="min-h-[1.25rem] flex-1 font-[var(--font-mono)] text-[13px] text-white/85 sm:text-[14px]">
            {typed}
            <motion.span
              className="ml-0.5 inline-block h-4 w-[2px] align-middle"
              style={{ background: ACCENT }}
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </p>
        </div>

        {/* status line */}
        <AnimatePresence mode="wait">
          <motion.p
            key={phase + (activeKey?.id ?? "")}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="font-[var(--font-mono)] text-[11px] text-white/40"
          >
            {phase === "assemble" && "Dropping hardware keys into the pad…"}
            {phase === "typing" &&
              activeKey &&
              `Key pressed → ${activeKey.label} · loading service catalog`}
            {phase === "results" &&
              `${results.length} IT services matched · ${IT_ITEMS.length} in catalog`}
          </motion.p>
        </AnimatePresence>

        {/* result cards */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map((r, i) => {
              const Icon = r.icon ?? CheckCircle2;
              return (
                <motion.div
                  key={r.title}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.06, ease: EASE }}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <span
                      className="grid h-8 w-8 place-items-center rounded-lg"
                      style={{ background: tint(18), color: ACCENT }}
                    >
                      <Icon size={14} />
                    </span>
                    <p className="font-[var(--font-display)] text-[13px] font-semibold text-white/90">
                      {r.title}
                    </p>
                  </div>
                  <p className="mb-2.5 text-[12px] leading-relaxed text-white/50">{r.blurb}</p>
                  <div className="flex flex-wrap gap-1">
                    {r.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full px-2 py-0.5 font-[var(--font-mono)] text-[9px] uppercase tracking-wide"
                        style={{ background: tint(14), color: ACCENT }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {phase === "assemble" && (
          <div className="grid grid-cols-3 gap-2 opacity-40 sm:grid-cols-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-16 animate-pulse rounded-xl border border-dashed border-white/15 bg-white/[0.02]"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Dropping key                                                       */
/* ------------------------------------------------------------------ */

function DropKey({ item, index, progress, pressed, onPressComplete }) {
  // Each key drops in its own scroll window
  const start = 0.05 + index * 0.035;
  const end = start + 0.18;
  const y = useTransform(progress, [start, end], [-140 - (index % 4) * 30, 0]);
  const rotate = useTransform(progress, [start, end], [index % 2 === 0 ? -14 : 14, 0]);
  const opacity = useTransform(progress, [start, start + 0.04, end], [0, 0.5, 1]);
  const scale = useTransform(progress, [start, end], [0.7, 1]);

  const springY = useSpring(y, { stiffness: 120, damping: 18 });
  const springRot = useSpring(rotate, { stiffness: 100, damping: 16 });
  const springOp = useSpring(opacity, { stiffness: 90, damping: 20 });
  const springSc = useSpring(scale, { stiffness: 110, damping: 18 });

  return (
    <motion.button
      type="button"
      style={{
        y: springY,
        rotate: springRot,
        opacity: springOp,
        scale: springSc,
        background: "linear-gradient(160deg, #2a3236 0%, #151a1c 100%)",
      }}
      className={`relative aspect-square w-full rounded-[14px] border p-[5px] shadow-[0_10px_24px_-12px_rgba(0,0,0,0.55)] transition-[box-shadow] ${
        pressed
          ? "border-[color-mix(in_srgb,var(--color-node-a)_55%,transparent)] shadow-[0_0_0_2px_color-mix(in_srgb,var(--color-node-a)_35%,transparent)]"
          : "border-white/12"
      }`}
      onClick={onPressComplete}
      aria-label={item.label}
    >
      {/* key bevel */}
      <div className="pointer-events-none absolute inset-x-2 top-1 h-px bg-white/20" />
      <KeyFace
        face={item.face}
        icon={item.icon}
        label={item.label}
        pressed={pressed}
      />
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/*  Main keypad scene                                                  */
/* ------------------------------------------------------------------ */

function HardwareKeypad() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const [assembled, setAssembled] = useState(false);
  const [phase, setPhase] = useState("assemble"); // assemble | typing | results
  const [typed, setTyped] = useState("");
  const [pressedId, setPressedId] = useState(null);
  const [activeKey, setActiveKey] = useState(null);
  const [results, setResults] = useState([]);
  const cycleRef = useRef(0);
  const manualLock = useRef(false);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setAssembled(v >= 0.52);
  });

  // Typewriter loop once keys have dropped in
  useEffect(() => {
    if (!assembled) {
      setPhase("assemble");
      setTyped("");
      setResults([]);
      setPressedId(null);
      setActiveKey(null);
      manualLock.current = false;
      return;
    }

    let cancelled = false;

    const loop = async () => {
      while (!cancelled) {
        if (manualLock.current) {
          await wait(400);
          continue;
        }

        const idx = cycleRef.current % KEYS.length;
        const key = KEYS[idx];
        cycleRef.current += 1;

        setPhase("typing");
        setActiveKey(key);
        setTyped("");
        setResults([]);

        setPressedId(key.id);
        await wait(160);
        if (cancelled) return;
        setPressedId(null);

        const q = key.query;
        for (let i = 1; i <= q.length; i++) {
          if (cancelled || manualLock.current) break;
          setTyped(q.slice(0, i));
          if (i % 4 === 0) {
            setPressedId(key.id);
            await wait(70);
            setPressedId(null);
          }
          await wait(38 + (i % 3) * 12);
        }

        if (cancelled) return;
        if (manualLock.current) continue;

        setResults([
          { ...key.result, icon: key.icon },
          ...EXTRA_RESULTS.slice(0, 2),
        ]);
        setPhase("results");
        await wait(2800);
      }
    };

    loop();
    return () => {
      cancelled = true;
    };
  }, [assembled]);

  const handleManual = (item) => {
    manualLock.current = true;
    setActiveKey(item);
    setPressedId(item.id);
    setTyped(item.query);
    setResults([{ ...item.result, icon: item.icon }, ...EXTRA_RESULTS.slice(0, 2)]);
    setPhase("results");
    setTimeout(() => setPressedId(null), 180);
    setTimeout(() => {
      manualLock.current = false;
    }, 3200);
  };

  const chassisY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [40, 0]),
    { stiffness: 80, damping: 20 }
  );

  return (
    <div ref={ref} className="relative h-[240vh]">
      <div className="sticky top-20 z-10 py-4 sm:top-24">
        <motion.div style={{ y: chassisY }} className="mx-auto max-w-4xl">
          <div
            className="relative overflow-hidden rounded-[28px] border border-ink/15 p-3 shadow-[0_40px_80px_-36px_rgba(0,0,0,0.55)] dark:border-white/12 sm:p-5"
            style={{
              background:
                "linear-gradient(165deg, #2e363a 0%, #1a2024 40%, #121618 100%)",
            }}
          >
            {[
              "left-3 top-3",
              "right-3 top-3",
              "left-3 bottom-3",
              "right-3 bottom-3",
            ].map((pos) => (
              <span
                key={pos}
                aria-hidden="true"
                className={`absolute h-2 w-2 rounded-full bg-black/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] ${pos}`}
              />
            ))}

            <div className="mb-4 flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span
                  className="grid h-8 w-8 place-items-center rounded-lg"
                  style={{ background: tint(20), color: ACCENT }}
                >
                  <Server size={15} />
                </span>
                <div>
                  <p className="font-[var(--font-display)] text-[13px] font-semibold text-white/90">
                    Intellieva Hardware Pad
                  </p>
                  <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.16em] text-white/35">
                    Scroll · assemble · type · results
                  </p>
                </div>
              </div>
              <motion.div
                className="hidden items-center gap-1.5 sm:flex"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: ACCENT }} />
                <span className="font-[var(--font-mono)] text-[10px] text-white/40">LIVE</span>
              </motion.div>
            </div>

            <LcdDisplay
              typed={typed}
              phase={assembled ? phase : "assemble"}
              activeKey={activeKey}
              results={assembled ? results : []}
            />

            <div className="mt-4 rounded-2xl border border-white/8 bg-black/25 p-2.5 sm:p-3">
              <div className="mb-2.5 flex items-center justify-between px-1">
                <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.16em] text-white/35">
                  Hardware keys · {KEYS.length} modules
                </p>
                <p className="font-[var(--font-mono)] text-[9px] text-white/30">
                  Tap any key
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-2.5 md:grid-cols-6">
                {KEYS.map((item, i) => (
                  <DropKey
                    key={item.id}
                    item={item}
                    index={i}
                    progress={scrollYProgress}
                    pressed={pressedId === item.id}
                    onPressComplete={() => handleManual(item)}
                  />
                ))}
              </div>
            </div>
          </div>

          <motion.p
            className="mt-4 text-center font-[var(--font-mono)] text-[11px] text-ink/40 dark:text-white/35"
            animate={{ opacity: [0.35, 0.8, 0.35] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            Keep scrolling — keys drop in, then the pad types your IT services
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}

function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/* ------------------------------------------------------------------ */
/*  Catalog strip                                                      */
/* ------------------------------------------------------------------ */

function ServiceStrip() {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-paper-elev py-4 dark:border-white/10 dark:bg-abyss-elev">
      <p className="mb-3 px-5 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-ink/40 dark:text-white/35">
        Full IT & infrastructure catalog
      </p>
      <div className="relative">
        <motion.div
          className="flex w-max gap-3 px-5"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {[...IT_ITEMS, ...IT_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-ink/10 px-3.5 py-1.5 text-[12.5px] font-medium text-ink/70 dark:border-white/10 dark:text-white/65"
            >
              <span className="h-1.5 w-1.5 rounded-sm" style={{ background: ACCENT }} />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function ItShowcase() {
  return (
    <section className="border-b border-ink/8 py-16 dark:border-white/8 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-10 max-w-2xl"
        >
          <p
            className="mb-3 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em]"
            style={{ color: ACCENT }}
          >
            Hardware & IT services
          </p>
          <h2 className="mb-3 font-[var(--font-display)] text-3xl font-semibold tracking-tight text-ink dark:text-white sm:text-4xl">
            A hardware keypad that types what we deliver
          </h2>
          <p className="text-[15.5px] leading-relaxed text-ink/60 dark:text-white/55">
            Scroll to drop each module into place — laptops, servers, CCTV,
            firewalls, and more. Once the pad is built, it starts typing and
            surfaces the IT services behind every key.
          </p>
        </motion.div>

        <HardwareKeypad />

        <div className="mt-8">
          <ServiceStrip />
        </div>
      </div>
    </section>
  );
}
