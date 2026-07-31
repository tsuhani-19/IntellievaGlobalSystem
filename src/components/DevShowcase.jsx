import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  Wifi,
  BatteryFull,
  Signal,
  Home,
  Search,
  BarChart3,
  User,
  Menu,
  Globe,
  LayoutDashboard,
  MessageSquareWarning,
  AlertCircle,
  CheckCircle2,
  Clock,
  Smartphone,
  Monitor,
  MapPin,
  Bell,
  Truck,
  Wallet,
  Package,
  Star,
  ChevronRight,
  MoreHorizontal,
  Plus,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];
const COLOR = "var(--color-node-b)";

/* ================================================================== */
/*  MOBILE APPS — multiple products, each with real screens           */
/* ================================================================== */

const MOBILE_APPS = [
  {
    id: "field",
    name: "FieldOps",
    tag: "Field service",
    screens: [
      {
        key: "dash",
        label: "Home",
        icon: Home,
        render: () => (
          <div className="flex h-full flex-col bg-[#F7F8FB] dark:bg-[#12141A]">
            <div className="bg-gradient-to-br from-[#3E63C9] to-[#2A46C4] px-4 pb-5 pt-3 text-white">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-white/70">Good morning</p>
                  <p className="font-[var(--font-display)] text-[16px] font-semibold">
                    Priya Sharma
                  </p>
                </div>
                <span className="relative grid h-9 w-9 place-items-center rounded-full bg-white/15">
                  <Bell size={14} />
                  <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-amber-300" />
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  ["Today", "6"],
                  ["Done", "4"],
                  ["ETA", "2.1h"],
                ].map(([l, v]) => (
                  <div key={l} className="rounded-xl bg-white/15 px-2 py-2 backdrop-blur">
                    <p className="text-[9px] text-white/65">{l}</p>
                    <p className="text-[15px] font-semibold">{v}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 space-y-2.5 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B7280] dark:text-white/40">
                Next jobs
              </p>
              {[
                { title: "CCTV audit · Andheri", time: "10:30", status: "On route" },
                { title: "Firewall install · Powai", time: "13:00", status: "Queued" },
                { title: "AMC visit · BKC", time: "16:15", status: "Queued" },
              ].map((j) => (
                <div
                  key={j.title}
                  className="flex items-center gap-3 rounded-xl border border-black/5 bg-white p-3 shadow-sm dark:border-white/8 dark:bg-[#1A1C24]"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#3E63C9]/15 text-[#3E63C9]">
                    <MapPin size={14} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-semibold text-[#111827] dark:text-white">
                      {j.title}
                    </p>
                    <p className="text-[10px] text-[#6B7280] dark:text-white/45">{j.time}</p>
                  </div>
                  <span className="rounded-full bg-[#3E63C9]/12 px-2 py-0.5 text-[9px] font-semibold text-[#3E63C9]">
                    {j.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ),
      },
      {
        key: "map",
        label: "Map",
        icon: MapPin,
        render: () => (
          <div className="relative flex h-full flex-col bg-[#E8EEF8] dark:bg-[#0E1524]">
            <div className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(#3E63C9 1px, transparent 1px), linear-gradient(90deg, #3E63C9 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
            {[
              { t: "18%", l: "22%" },
              { t: "42%", l: "58%" },
              { t: "68%", l: "35%" },
            ].map((p, i) => (
              <motion.span
                key={i}
                className="absolute z-10 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#3E63C9] text-[10px] font-bold text-white shadow-lg"
                style={{ top: p.t, left: p.l }}
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
              >
                {i + 1}
              </motion.span>
            ))}
            <div className="relative z-20 mt-auto m-3 rounded-2xl border border-black/5 bg-white p-3 shadow-lg dark:border-white/10 dark:bg-[#1A1C24]">
              <p className="text-[12px] font-semibold text-[#111827] dark:text-white">
                Route · 3 stops
              </p>
              <p className="mt-0.5 text-[10px] text-[#6B7280] dark:text-white/45">
                14.2 km · ~48 min with traffic
              </p>
              <button
                type="button"
                className="mt-2.5 w-full rounded-xl bg-[#3E63C9] py-2 text-[11px] font-semibold text-white"
              >
                Start navigation
              </button>
            </div>
          </div>
        ),
      },
      {
        key: "jobs",
        label: "Jobs",
        icon: Package,
        render: () => (
          <div className="flex h-full flex-col bg-[#F7F8FB] p-3.5 dark:bg-[#12141A]">
            <p className="mb-3 font-[var(--font-display)] text-[15px] font-semibold text-[#111827] dark:text-white">
              Job board
            </p>
            <div className="mb-3 flex gap-2">
              {["All", "Open", "Done"].map((t, i) => (
                <span
                  key={t}
                  className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                    i === 0
                      ? "bg-[#3E63C9] text-white"
                      : "bg-black/5 text-[#6B7280] dark:bg-white/8 dark:text-white/50"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="space-y-2">
              {[
                ["Server rack check", "High", "Andheri East"],
                ["Printer fleet AMC", "Med", "Lower Parel"],
                ["Boom barrier fix", "High", "Nalasopara"],
              ].map(([title, pri, loc]) => (
                <div
                  key={title}
                  className="rounded-xl border border-black/5 bg-white p-3 dark:border-white/8 dark:bg-[#1A1C24]"
                >
                  <div className="mb-1 flex items-center justify-between">
                    <p className="text-[12px] font-semibold text-[#111827] dark:text-white">
                      {title}
                    </p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${
                        pri === "High"
                          ? "bg-red-500/15 text-red-500"
                          : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      {pri}
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10px] text-[#6B7280] dark:text-white/45">
                    <MapPin size={10} /> {loc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ),
      },
      {
        key: "me",
        label: "Profile",
        icon: User,
        render: () => (
          <div className="flex h-full flex-col items-center bg-[#F7F8FB] px-4 pt-8 dark:bg-[#12141A]">
            <div className="mb-3 grid h-16 w-16 place-items-center rounded-full bg-[#3E63C9] text-lg font-bold text-white">
              PS
            </div>
            <p className="font-[var(--font-display)] text-[15px] font-semibold text-[#111827] dark:text-white">
              Priya Sharma
            </p>
            <p className="text-[11px] text-[#6B7280] dark:text-white/45">Field engineer · Zone A</p>
            <div className="mt-5 w-full space-y-2">
              {["Shift & roster", "Equipment checklist", "Support"].map((t) => (
                <div
                  key={t}
                  className="flex items-center justify-between rounded-xl border border-black/5 bg-white px-3 py-3 text-[12px] font-medium text-[#111827] dark:border-white/8 dark:bg-[#1A1C24] dark:text-white"
                >
                  {t}
                  <ChevronRight size={14} className="text-[#9CA3AF]" />
                </div>
              ))}
            </div>
          </div>
        ),
      },
    ],
  },
  {
    id: "pay",
    name: "PayLedger",
    tag: "Fintech",
    screens: [
      {
        key: "wallet",
        label: "Wallet",
        icon: Wallet,
        render: () => (
          <div className="flex h-full flex-col bg-[#0B1220] p-4 text-white">
            <p className="text-[10px] uppercase tracking-wide text-white/45">Available balance</p>
            <p className="mt-1 font-[var(--font-display)] text-[28px] font-semibold">₹1,24,680</p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {["Send", "Request", "Scan"].map((a) => (
                <button
                  key={a}
                  type="button"
                  className="rounded-xl bg-white/10 py-3 text-[11px] font-semibold backdrop-blur"
                >
                  {a}
                </button>
              ))}
            </div>
            <p className="mb-2 mt-5 text-[11px] font-semibold text-white/50">Recent</p>
            <div className="space-y-2">
              {[
                ["Vendor payout", "-₹18,400", "Today"],
                ["Client credit", "+₹52,000", "Yesterday"],
                ["AMC renew", "-₹6,200", "Mon"],
              ].map(([t, a, d]) => (
                <div
                  key={t}
                  className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5"
                >
                  <div>
                    <p className="text-[12px] font-medium">{t}</p>
                    <p className="text-[9px] text-white/40">{d}</p>
                  </div>
                  <span
                    className={`text-[12px] font-semibold ${
                      a.startsWith("+") ? "text-emerald-400" : "text-white/80"
                    }`}
                  >
                    {a}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ),
      },
      {
        key: "cards",
        label: "Cards",
        icon: LayoutDashboard,
        render: () => (
          <div className="flex h-full flex-col bg-[#F7F8FB] p-4 dark:bg-[#12141A]">
            <p className="mb-3 font-[var(--font-display)] text-[15px] font-semibold text-[#111827] dark:text-white">
              Cards
            </p>
            <div className="mb-4 rounded-2xl bg-gradient-to-br from-[#1e293b] to-[#3E63C9] p-4 text-white shadow-lg">
              <p className="text-[10px] text-white/60">Corporate · Virtual</p>
              <p className="mt-6 font-[var(--font-mono)] text-[13px] tracking-[0.2em]">
                •••• 4821
              </p>
              <div className="mt-4 flex justify-between text-[10px]">
                <span>PRIYA S.</span>
                <span>09/28</span>
              </div>
            </div>
            <div className="space-y-2">
              {["Freeze card", "Set limit", "Statements"].map((t) => (
                <div
                  key={t}
                  className="flex items-center justify-between rounded-xl border border-black/5 bg-white px-3 py-3 text-[12px] dark:border-white/8 dark:bg-[#1A1C24] dark:text-white"
                >
                  {t}
                  <ChevronRight size={14} className="text-[#9CA3AF]" />
                </div>
              ))}
            </div>
          </div>
        ),
      },
      {
        key: "activity",
        label: "Activity",
        icon: BarChart3,
        render: () => (
          <div className="flex h-full flex-col bg-[#F7F8FB] p-4 dark:bg-[#12141A]">
            <p className="mb-3 font-[var(--font-display)] text-[15px] font-semibold text-[#111827] dark:text-white">
              Spend this month
            </p>
            <div className="mb-4 flex h-28 items-end gap-1.5 rounded-2xl border border-black/5 bg-white p-3 dark:border-white/8 dark:bg-[#1A1C24]">
              {[35, 52, 28, 70, 48, 88, 62].map((h, i) => (
                <span
                  key={i}
                  className="w-full rounded-t-md"
                  style={{
                    height: `${h}%`,
                    background: i === 5 ? "#3E63C9" : "rgba(62,99,201,0.28)",
                  }}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-black/5 bg-white p-3 dark:border-white/8 dark:bg-[#1A1C24]">
                <p className="text-[10px] text-[#6B7280] dark:text-white/45">Outflow</p>
                <p className="text-[14px] font-semibold text-[#111827] dark:text-white">₹86.2k</p>
              </div>
              <div className="rounded-xl border border-black/5 bg-white p-3 dark:border-white/8 dark:bg-[#1A1C24]">
                <p className="text-[10px] text-[#6B7280] dark:text-white/45">Saved</p>
                <p className="text-[14px] font-semibold text-emerald-500">₹12.4k</p>
              </div>
            </div>
          </div>
        ),
      },
      {
        key: "me",
        label: "Profile",
        icon: User,
        render: () => (
          <div className="flex h-full flex-col bg-[#F7F8FB] p-4 dark:bg-[#12141A]">
            <div className="mb-4 flex items-center gap-3 rounded-2xl border border-black/5 bg-white p-3 dark:border-white/8 dark:bg-[#1A1C24]">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#3E63C9] font-semibold text-white">
                PS
              </span>
              <div>
                <p className="text-[13px] font-semibold text-[#111827] dark:text-white">
                  Priya Sharma
                </p>
                <p className="text-[10px] text-[#6B7280] dark:text-white/45">KYC verified</p>
              </div>
            </div>
            {["Security", "Linked banks", "Help"].map((t) => (
              <div
                key={t}
                className="mb-2 flex items-center justify-between rounded-xl border border-black/5 bg-white px-3 py-3 text-[12px] dark:border-white/8 dark:bg-[#1A1C24] dark:text-white"
              >
                {t}
                <ChevronRight size={14} className="text-[#9CA3AF]" />
              </div>
            ))}
          </div>
        ),
      },
    ],
  },
  {
    id: "delivery",
    name: "RouteDrop",
    tag: "Logistics",
    screens: [
      {
        key: "home",
        label: "Home",
        icon: Truck,
        render: () => (
          <div className="flex h-full flex-col bg-[#F7F8FB] dark:bg-[#12141A]">
            <div className="border-b border-black/5 bg-white px-4 py-3 dark:border-white/8 dark:bg-[#1A1C24]">
              <p className="text-[10px] text-[#6B7280] dark:text-white/45">Active route</p>
              <p className="font-[var(--font-display)] text-[16px] font-semibold text-[#111827] dark:text-white">
                Andheri → BKC loop
              </p>
            </div>
            <div className="space-y-2 p-3.5">
              {[
                { n: "01", place: "Warehouse pickup", done: true },
                { n: "02", place: "Client A · delivery", done: true },
                { n: "03", place: "Client B · exchange", done: false },
                { n: "04", place: "Return to hub", done: false },
              ].map((s) => (
                <div
                  key={s.n}
                  className="flex items-center gap-3 rounded-xl border border-black/5 bg-white p-3 dark:border-white/8 dark:bg-[#1A1C24]"
                >
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-full text-[11px] font-bold ${
                      s.done
                        ? "bg-emerald-500/15 text-emerald-500"
                        : "bg-[#3E63C9]/15 text-[#3E63C9]"
                    }`}
                  >
                    {s.done ? "✓" : s.n}
                  </span>
                  <p
                    className={`text-[12px] font-medium ${
                      s.done
                        ? "text-[#9CA3AF] line-through"
                        : "text-[#111827] dark:text-white"
                    }`}
                  >
                    {s.place}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ),
      },
      {
        key: "orders",
        label: "Orders",
        icon: Package,
        render: () => (
          <div className="flex h-full flex-col bg-[#F7F8FB] p-3.5 dark:bg-[#12141A]">
            <p className="mb-3 font-[var(--font-display)] text-[15px] font-semibold text-[#111827] dark:text-white">
              Orders
            </p>
            {[
              ["#RD-2091", "Out for delivery", "emerald"],
              ["#RD-2088", "At hub", "blue"],
              ["#RD-2084", "Delayed", "amber"],
            ].map(([id, st, tone]) => (
              <div
                key={id}
                className="mb-2 rounded-xl border border-black/5 bg-white p-3 dark:border-white/8 dark:bg-[#1A1C24]"
              >
                <div className="flex items-center justify-between">
                  <p className="font-[var(--font-mono)] text-[11px] text-[#111827] dark:text-white">
                    {id}
                  </p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${
                      tone === "emerald"
                        ? "bg-emerald-500/15 text-emerald-500"
                        : tone === "amber"
                          ? "bg-amber-500/15 text-amber-600"
                          : "bg-[#3E63C9]/15 text-[#3E63C9]"
                    }`}
                  >
                    {st}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-1 text-[10px] text-[#6B7280] dark:text-white/45">
                  <Star size={10} className="text-amber-400" /> 4.9 · 12 stops today
                </div>
              </div>
            ))}
          </div>
        ),
      },
      {
        key: "scan",
        label: "Scan",
        icon: Search,
        render: () => (
          <div className="flex h-full flex-col items-center justify-center bg-[#0B1220] p-6 text-center text-white">
            <div className="relative mb-4 h-40 w-40 rounded-2xl border-2 border-dashed border-white/25">
              <motion.div
                className="absolute inset-x-3 h-0.5 bg-[#3E63C9]"
                animate={{ top: ["12%", "85%", "12%"] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <p className="text-[14px] font-semibold">Scan package barcode</p>
            <p className="mt-1 text-[11px] text-white/45">Align code inside the frame</p>
          </div>
        ),
      },
      {
        key: "me",
        label: "Profile",
        icon: User,
        render: () => (
          <div className="flex h-full flex-col bg-[#F7F8FB] p-4 dark:bg-[#12141A]">
            <p className="mb-3 font-[var(--font-display)] text-[15px] font-semibold text-[#111827] dark:text-white">
              Driver profile
            </p>
            {[
              ["Completed today", "9"],
              ["On-time rate", "96%"],
              ["Vehicle", "MH-02-AB-4412"],
            ].map(([l, v]) => (
              <div
                key={l}
                className="mb-2 flex items-center justify-between rounded-xl border border-black/5 bg-white px-3 py-3 dark:border-white/8 dark:bg-[#1A1C24]"
              >
                <span className="text-[12px] text-[#6B7280] dark:text-white/50">{l}</span>
                <span className="text-[12px] font-semibold text-[#111827] dark:text-white">
                  {v}
                </span>
              </div>
            ))}
          </div>
        ),
      },
    ],
  },
];

function PhoneMock() {
  const [appIdx, setAppIdx] = useState(0);
  const [screenIdx, setScreenIdx] = useState(0);
  const app = MOBILE_APPS[appIdx];
  const screen = app.screens[screenIdx];

  useEffect(() => {
    const id = setInterval(() => {
      setScreenIdx((i) => {
        const len = MOBILE_APPS[appIdx].screens.length;
        if (i + 1 < len) return i + 1;
        setAppIdx((a) => (a + 1) % MOBILE_APPS.length);
        return 0;
      });
    }, 3200);
    return () => clearInterval(id);
  }, [appIdx]);

  // keep screen index valid when switching apps manually
  useEffect(() => {
    setScreenIdx(0);
  }, [appIdx]);

  return (
    <div className="relative mx-auto w-[250px] sm:w-[280px]">
      {/* glow so phone reads on dark backgrounds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-[3rem] opacity-60 blur-2xl dark:opacity-80"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-node-b) 45%, transparent), transparent 70%)",
        }}
      />

      {/* device shell — light rim in dark mode so it doesn't vanish */}
      <div className="relative rounded-[2.4rem] border-[7px] border-[#1a1b1e] bg-[#1a1b1e] p-[5px] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.12)] dark:border-[#c8ccd4] dark:bg-[#c8ccd4] dark:shadow-[0_30px_80px_-16px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.35)]">
        <div className="absolute left-1/2 top-2.5 z-20 h-5 w-[78px] -translate-x-1/2 rounded-full bg-[#1a1b1e] dark:bg-[#0a0a0b]" />
        <div className="relative h-[520px] overflow-hidden rounded-[1.9rem] bg-[#F7F8FB] dark:bg-[#12141A]">
          {/* status */}
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 pb-1 pt-3 text-[#111827]/70 dark:text-white/75">
            <span className="text-[10px] font-semibold">9:41</span>
            <div className="flex items-center gap-1">
              <Signal size={11} />
              <Wifi size={11} />
              <BatteryFull size={12} />
            </div>
          </div>

          <div className="relative h-[calc(100%-56px)] pt-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${app.id}-${screen.key}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="absolute inset-x-0 bottom-0 top-7"
              >
                {screen.render()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* tab bar */}
          <div className="absolute bottom-0 inset-x-0 z-10 flex items-center justify-around border-t border-black/5 bg-white/95 py-2.5 backdrop-blur dark:border-white/10 dark:bg-[#1A1C24]/95">
            {app.screens.map((s, i) => {
              const SIcon = s.icon;
              const on = i === screenIdx;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setScreenIdx(i)}
                  className="grid place-items-center rounded-lg p-1.5"
                  style={{
                    color: on ? "#3E63C9" : undefined,
                    background: on ? "rgba(62,99,201,0.12)" : "transparent",
                  }}
                >
                  <SIcon
                    size={15}
                    className={on ? "" : "text-[#6B7280] dark:text-white/40"}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* app switcher */}
      <div className="relative z-10 mt-5 flex flex-wrap justify-center gap-2">
        {MOBILE_APPS.map((a, i) => (
          <button
            key={a.id}
            type="button"
            onClick={() => {
              setAppIdx(i);
              setScreenIdx(0);
            }}
            className="rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors"
            style={{
              borderColor:
                i === appIdx
                  ? "color-mix(in srgb, var(--color-node-b) 45%, transparent)"
                  : "color-mix(in srgb, currentColor 12%, transparent)",
              background:
                i === appIdx
                  ? "color-mix(in srgb, var(--color-node-b) 14%, transparent)"
                  : "transparent",
              color: i === appIdx ? COLOR : undefined,
            }}
          >
            <span className={i === appIdx ? "" : "text-ink/55 dark:text-white/50"}>
              {a.name}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-ink/45 dark:text-white/40">
        {app.tag} · {screen.label}
      </p>
    </div>
  );
}

/* ================================================================== */
/*  DESKTOP WEB APPS                                                   */
/* ================================================================== */

const WEB_APPS = [
  {
    key: "website",
    label: "Marketing site",
    host: "novaops.in",
    icon: Globe,
    render: () => (
      <div className="flex h-full flex-col bg-[#F4F5F8] dark:bg-[#0E1016]">
        <header className="flex items-center justify-between border-b border-black/5 bg-white px-6 py-3.5 dark:border-white/8 dark:bg-[#161822]">
          <span className="font-[var(--font-display)] text-[14px] font-semibold text-[#3E63C9]">
            NovaOps
          </span>
          <nav className="hidden gap-6 text-[11px] text-[#6B7280] dark:text-white/45 md:flex">
            {["Product", "Solutions", "Pricing", "Docs"].map((l) => (
              <span key={l}>{l}</span>
            ))}
          </nav>
          <button
            type="button"
            className="rounded-full bg-[#3E63C9] px-3.5 py-1.5 text-[10px] font-semibold text-white"
          >
            Book a demo
          </button>
        </header>
        <div className="grid flex-1 gap-6 p-6 md:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-center">
            <p className="mb-2 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[#3E63C9]">
              Operations OS
            </p>
            <h3 className="mb-3 max-w-md font-[var(--font-display)] text-[22px] font-semibold leading-tight text-[#111827] dark:text-white sm:text-[26px]">
              One place for jobs, tickets, and field teams
            </h3>
            <p className="mb-4 max-w-sm text-[12px] leading-relaxed text-[#6B7280] dark:text-white/50">
              Replace WhatsApp threads and spreadsheets with a live board your
              managers and technicians both open every day.
            </p>
            <div className="flex gap-2">
              <span className="rounded-full bg-[#3E63C9] px-4 py-2 text-[11px] font-semibold text-white">
                Start free trial
              </span>
              <span className="rounded-full border border-black/10 px-4 py-2 text-[11px] font-semibold text-[#111827] dark:border-white/15 dark:text-white">
                See product
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 self-center">
            {[
              ["Live map", "12 units"],
              ["Open tickets", "38"],
              ["SLA health", "97%"],
              ["Today's jobs", "64"],
            ].map(([t, v]) => (
              <div
                key={t}
                className="rounded-xl border border-black/5 bg-white p-3.5 shadow-sm dark:border-white/8 dark:bg-[#161822]"
              >
                <p className="text-[10px] text-[#6B7280] dark:text-white/40">{t}</p>
                <p className="mt-1 text-[18px] font-semibold text-[#111827] dark:text-white">
                  {v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "crm",
    label: "CRM",
    host: "crm.novaops.in",
    icon: LayoutDashboard,
    render: () => (
      <div className="flex h-full bg-[#F4F5F8] dark:bg-[#0E1016]">
        <aside className="flex w-14 flex-col items-center gap-3 border-r border-black/5 bg-white py-4 dark:border-white/8 dark:bg-[#161822] sm:w-16">
          {[LayoutDashboard, User, BarChart3, MessageSquareWarning, Package].map((Ic, i) => (
            <span
              key={i}
              className={`grid h-8 w-8 place-items-center rounded-lg ${
                i === 0
                  ? "bg-[#3E63C9]/15 text-[#3E63C9]"
                  : "text-[#9CA3AF]"
              }`}
            >
              <Ic size={14} />
            </span>
          ))}
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between border-b border-black/5 bg-white px-5 py-3 dark:border-white/8 dark:bg-[#161822]">
            <p className="font-[var(--font-display)] text-[14px] font-semibold text-[#111827] dark:text-white">
              Pipeline · Q2
            </p>
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-lg bg-[#3E63C9] px-2.5 py-1.5 text-[10px] font-semibold text-white"
            >
              <Plus size={12} /> Deal
            </button>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-3 overflow-hidden p-4">
            {[
              {
                col: "Qualified",
                items: [
                  ["Harbor Retail", "₹18L"],
                  ["Orbit Media", "₹9L"],
                ],
              },
              {
                col: "Proposal",
                items: [
                  ["Acme Corp", "₹42L"],
                  ["Nimbus Ltd", "₹21L"],
                ],
              },
              {
                col: "Negotiation",
                items: [
                  ["Vertex Labs", "₹65L"],
                  ["Sierra Bank", "₹30L"],
                ],
              },
            ].map((col) => (
              <div key={col.col} className="min-w-0">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-[#6B7280] dark:text-white/40">
                  {col.col}
                </p>
                <div className="space-y-2">
                  {col.items.map(([name, val]) => (
                    <div
                      key={name}
                      className="rounded-xl border border-black/5 bg-white p-3 shadow-sm dark:border-white/8 dark:bg-[#161822]"
                    >
                      <p className="truncate text-[12px] font-semibold text-[#111827] dark:text-white">
                        {name}
                      </p>
                      <p className="mt-1 text-[11px] text-[#3E63C9]">{val}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "cms",
    label: "Complaints",
    host: "support.novaops.in",
    icon: MessageSquareWarning,
    render: () => (
      <div className="flex h-full flex-col bg-[#F4F5F8] dark:bg-[#0E1016]">
        <div className="flex items-center justify-between border-b border-black/5 bg-white px-5 py-3 dark:border-white/8 dark:bg-[#161822]">
          <div>
            <p className="font-[var(--font-display)] text-[14px] font-semibold text-[#111827] dark:text-white">
              Complaint management
            </p>
            <p className="text-[10px] text-[#6B7280] dark:text-white/40">
              SLA queue · Mumbai region
            </p>
          </div>
          <div className="flex gap-2">
            {[
              ["Open", "6", "#ef4444"],
              ["Progress", "4", "#eab308"],
              ["Closed", "31", "#22c55e"],
            ].map(([l, v, c]) => (
              <div
                key={l}
                className="rounded-lg border border-black/5 bg-[#F4F5F8] px-2.5 py-1.5 dark:border-white/8 dark:bg-[#0E1016]"
              >
                <p className="text-[8px] text-[#6B7280] dark:text-white/40">{l}</p>
                <p className="text-[13px] font-semibold" style={{ color: c }}>
                  {v}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid flex-1 gap-3 p-4 md:grid-cols-[1fr_280px]">
          <div className="space-y-2 overflow-auto">
            {[
              { id: "#1042", title: "Delayed refund on AMC", who: "Mehta Traders", st: "open", Ic: AlertCircle },
              { id: "#1041", title: "OTP not received", who: "Sanya K.", st: "progress", Ic: Clock },
              { id: "#1038", title: "Wrong invoice amount", who: "Orbit Media", st: "resolved", Ic: CheckCircle2 },
              { id: "#1035", title: "App crash on photo upload", who: "Field unit 12", st: "open", Ic: AlertCircle },
              { id: "#1031", title: "Boom barrier offline", who: "Seema Complex", st: "progress", Ic: Clock },
            ].map((t) => {
              const tone =
                t.st === "resolved"
                  ? { c: "#22c55e", l: "Resolved" }
                  : t.st === "progress"
                    ? { c: "#eab308", l: "In progress" }
                    : { c: "#ef4444", l: "Open" };
              return (
                <div
                  key={t.id}
                  className="flex items-center justify-between rounded-xl border border-black/5 bg-white px-3.5 py-3 dark:border-white/8 dark:bg-[#161822]"
                >
                  <div className="flex items-center gap-3">
                    <t.Ic size={15} style={{ color: tone.c }} />
                    <div>
                      <p className="text-[12px] font-semibold text-[#111827] dark:text-white">
                        {t.title}
                      </p>
                      <p className="text-[10px] text-[#6B7280] dark:text-white/40">
                        {t.id} · {t.who}
                      </p>
                    </div>
                  </div>
                  <span
                    className="rounded-full px-2 py-0.5 text-[9px] font-semibold"
                    style={{ background: `${tone.c}22`, color: tone.c }}
                  >
                    {tone.l}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="hidden rounded-xl border border-black/5 bg-white p-4 dark:border-white/8 dark:bg-[#161822] md:block">
            <p className="mb-2 text-[11px] font-semibold text-[#111827] dark:text-white">
              Ticket #1042
            </p>
            <p className="mb-3 text-[11px] leading-relaxed text-[#6B7280] dark:text-white/50">
              Customer reports refund not credited after AMC cancellation.
              Assigned to finance + helpdesk.
            </p>
            <div className="mb-3 space-y-1.5">
              {["Intake", "Verification", "Finance", "Close"].map((s, i) => (
                <div key={s} className="flex items-center gap-2 text-[10px]">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      i < 2 ? "bg-[#3E63C9]" : "bg-black/10 dark:bg-white/15"
                    }`}
                  />
                  <span className="text-[#6B7280] dark:text-white/50">{s}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="w-full rounded-lg bg-[#3E63C9] py-2 text-[11px] font-semibold text-white"
            >
              Update status
            </button>
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "admin",
    label: "Admin console",
    host: "admin.novaops.in",
    icon: LayoutDashboard,
    render: () => (
      <div className="flex h-full flex-col bg-[#F4F5F8] dark:bg-[#0E1016]">
        <div className="flex items-center justify-between border-b border-black/5 bg-white px-5 py-3 dark:border-white/8 dark:bg-[#161822]">
          <p className="font-[var(--font-display)] text-[14px] font-semibold text-[#111827] dark:text-white">
            Tenant admin
          </p>
          <MoreHorizontal size={16} className="text-[#9CA3AF]" />
        </div>
        <div className="grid flex-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Users", "148", "+6 this week"],
            ["Sites", "22", "3 pending"],
            ["Devices", "1,204", "AMC active"],
            ["Uptime", "99.97%", "30-day"],
          ].map(([l, v, h]) => (
            <div
              key={l}
              className="rounded-xl border border-black/5 bg-white p-4 dark:border-white/8 dark:bg-[#161822]"
            >
              <p className="text-[10px] text-[#6B7280] dark:text-white/40">{l}</p>
              <p className="mt-1 text-[22px] font-semibold text-[#111827] dark:text-white">
                {v}
              </p>
              <p className="mt-1 text-[10px] text-[#3E63C9]">{h}</p>
            </div>
          ))}
        </div>
        <div className="mx-4 mb-4 overflow-hidden rounded-xl border border-black/5 bg-white dark:border-white/8 dark:bg-[#161822]">
          <div className="grid grid-cols-4 border-b border-black/5 px-4 py-2 text-[10px] font-semibold text-[#6B7280] dark:border-white/8 dark:text-white/40">
            <span>User</span>
            <span>Role</span>
            <span>Site</span>
            <span>Status</span>
          </div>
          {[
            ["Arjun Mehta", "Owner", "HQ", "Active"],
            ["Sanya Kapoor", "Admin", "Engineering", "Active"],
            ["Rohan Iyer", "Ops", "Infra", "Active"],
          ].map((row) => (
            <div
              key={row[0]}
              className="grid grid-cols-4 border-b border-black/5 px-4 py-2.5 text-[11px] last:border-0 dark:border-white/5"
            >
              <span className="font-medium text-[#111827] dark:text-white">{row[0]}</span>
              <span className="text-[#6B7280] dark:text-white/45">{row[1]}</span>
              <span className="text-[#6B7280] dark:text-white/45">{row[2]}</span>
              <span className="text-emerald-500">{row[3]}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

function BrowserMock() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const current = WEB_APPS[active];

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [160, 0]);
  const rawScale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const rawRotateX = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const rawOpacity = useTransform(scrollYProgress, [0, 0.2, 1], [0, 0.55, 1]);
  const y = useSpring(rawY, { stiffness: 70, damping: 20 });
  const scale = useSpring(rawScale, { stiffness: 70, damping: 20 });
  const rotateX = useSpring(rawRotateX, { stiffness: 70, damping: 20 });
  const opacity = useSpring(rawOpacity, { stiffness: 80, damping: 22 });

  useEffect(() => {
    setProgress(0);
    const start = performance.now();
    const duration = 4200;
    let raf = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setActive((i) => (i + 1) % WEB_APPS.length);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <div ref={ref} className="w-full max-w-5xl [perspective:1400px]">
      <motion.div
        style={{ y, scale, rotateX, opacity, transformStyle: "preserve-3d" }}
        className="relative"
      >
        {/* ambient glow + orbit rings */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 -z-10 rounded-[2rem] opacity-50 blur-3xl dark:opacity-70"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--color-node-b) 55%, transparent), transparent 65%)",
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative overflow-hidden rounded-2xl border border-ink/12 bg-paper-elev shadow-[0_40px_100px_-30px_rgba(0,0,0,0.5)] dark:border-white/15 dark:bg-[#161822] dark:shadow-[0_40px_100px_-24px_rgba(0,0,0,0.85)]">
          {/* full-height vertical scan line — top edge to bottom edge */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-30 w-px"
            style={{
              background:
                "linear-gradient(to bottom, transparent 0%, rgba(62,99,201,0.15) 8%, #3E63C9 50%, rgba(62,99,201,0.15) 92%, transparent 100%)",
              boxShadow: "0 0 18px 2px rgba(62,99,201,0.45)",
            }}
            animate={{ left: ["0%", "100%"] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
          />
          {/* soft trail behind the line */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-20 w-16"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(62,99,201,0.1), transparent)",
            }}
            animate={{ left: ["-4%", "96%"] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
          />

          {/* chrome */}
          <div className="relative z-10 flex items-center gap-3 border-b border-ink/8 bg-[#ECEEF2] px-3 py-2.5 dark:border-white/10 dark:bg-[#1E2130]">
            <div className="flex gap-1.5">
              {[
                ["#FF5F57", 0],
                ["#FEBC2E", 0.15],
                ["#28C840", 0.3],
              ].map(([c, d]) => (
                <motion.span
                  key={c}
                  className="h-3 w-3 rounded-full"
                  style={{ background: c }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: d }}
                />
              ))}
            </div>
            <div className="relative flex flex-1 items-center gap-2 overflow-hidden rounded-lg border border-black/5 bg-white px-3 py-1.5 dark:border-white/10 dark:bg-[#0E1016]">
              <motion.span
                className="h-2 w-2 rounded-full bg-[#3E63C9]"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
              <AnimatePresence mode="wait">
                <motion.span
                  key={current.host}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="font-[var(--font-mono)] text-[11px] text-ink/50 dark:text-white/45"
                >
                  https://{current.host}
                </motion.span>
              </AnimatePresence>
              {/* typing caret */}
              <motion.span
                className="h-3 w-[2px] bg-[#3E63C9]"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity }}
              />
            </div>
            <Menu size={14} className="text-ink/30 dark:text-white/30" />
          </div>

          {/* screen */}
          <div className="relative h-[380px] overflow-hidden sm:h-[440px] lg:h-[480px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={{ opacity: 0, scale: 0.92, rotateY: 28, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, rotateY: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.04, rotateY: -18, filter: "blur(6px)" }}
                transition={{ duration: 0.55, ease: EASE }}
                className="absolute inset-0 origin-center"
                style={{ transformStyle: "preserve-3d" }}
              >
                {current.render()}
              </motion.div>
            </AnimatePresence>

            {/* fake cursor */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute z-40 hidden sm:block"
              animate={{
                x: [40, 220, 380, 160, 40],
                y: [80, 140, 220, 300, 80],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
                <path
                  d="M1 1L1 17L5.5 13.5L9.5 21L12 20L8 12.5L14 12.5L1 1Z"
                  fill="#111827"
                  stroke="white"
                  strokeWidth="1.2"
                />
              </svg>
              <motion.span
                className="absolute left-3 top-4 h-5 w-5 rounded-full border-2 border-[#3E63C9]/60"
                animate={{ scale: [0.6, 1.4], opacity: [0.7, 0] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
            </motion.div>
          </div>

          {/* auto-cycle progress */}
          <div className="h-[3px] bg-ink/5 dark:bg-white/5">
            <motion.div
              className="h-full bg-[#3E63C9]"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mt-7 flex flex-wrap items-center justify-center gap-2"
      >
        {WEB_APPS.map((s, i) => {
          const SIcon = s.icon;
          const on = i === active;
          return (
            <motion.button
              key={s.key}
              type="button"
              onClick={() => setActive(i)}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 rounded-full border px-4 py-2 text-[12px] font-semibold transition-colors"
              style={{
                borderColor: on
                  ? "color-mix(in srgb, var(--color-node-b) 45%, transparent)"
                  : "color-mix(in srgb, currentColor 12%, transparent)",
                background: on
                  ? "color-mix(in srgb, var(--color-node-b) 12%, transparent)"
                  : "transparent",
                color: on ? COLOR : undefined,
              }}
            >
              <SIcon size={13} className={on ? "" : "text-ink/45 dark:text-white/40"} />
              <span className={on ? "" : "text-ink/60 dark:text-white/55"}>{s.label}</span>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}

/* ================================================================== */
/*  PAGE SECTIONS                                                      */
/* ================================================================== */

function MobileSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [-220, 0]);
  const rawRotate = useTransform(scrollYProgress, [0, 1], [-12, 0]);
  const rawOpacity = useTransform(scrollYProgress, [0, 0.25, 1], [0, 0.4, 1]);
  const y = useSpring(rawY, { stiffness: 90, damping: 22 });
  const rotate = useSpring(rawRotate, { stiffness: 90, damping: 22 });
  const opacity = useSpring(rawOpacity, { stiffness: 90, damping: 22 });

  return (
    <div ref={ref} className="relative">
      <div className="mb-8 flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#3E63C9]/15 text-[#3E63C9]">
          <Smartphone size={16} />
        </span>
        <p className="font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-[#3E63C9]">
          Mobile development
        </p>
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <h2 className="mb-4 max-w-lg font-[var(--font-display)] text-3xl font-semibold tracking-tight text-ink dark:text-white sm:text-4xl">
            Apps that feel native — scroll to watch the phone drop in
          </h2>
          <p className="mb-7 max-w-md text-[15.5px] leading-relaxed text-ink/60 dark:text-white/55">
            Field service, payments, and logistics examples cycle automatically.
            Each product has multiple real screens — dashboard, map, wallet,
            scan — with layouts that stay clear in light and dark mode.
          </p>
          <ul className="space-y-3.5">
            {[
              "Three sample products: FieldOps, PayLedger, RouteDrop",
              "Multi-screen flows with tab navigation and live UI",
              "iOS & Android-ready patterns — lists, maps, wallets, scan",
              "Store-ready builds with staging handovers",
            ].map((pt) => (
              <li
                key={pt}
                className="flex gap-3 text-[14.5px] leading-relaxed text-ink/65 dark:text-white/60"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-[#3E63C9]" />
                {pt}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div style={{ y, rotate, opacity }} className="flex justify-center lg:justify-end">
          <PhoneMock />
        </motion.div>
      </div>
    </div>
  );
}

export default function DevShowcase() {
  return (
    <section className="border-b border-ink/8 py-16 dark:border-white/8 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <MobileSection />

        <div className="mt-20 border-t border-ink/8 pt-16 dark:border-white/8 sm:mt-28 sm:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-12 max-w-2xl"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#3E63C9]/15 text-[#3E63C9]">
                <Monitor size={16} />
              </span>
              <p className="font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-[#3E63C9]">
                Web applications
              </p>
            </div>
            <h2 className="mb-3 font-[var(--font-display)] text-3xl font-semibold tracking-tight text-ink dark:text-white sm:text-4xl">
              Desktop screens that fly in as you scroll
            </h2>
            <p className="max-w-xl text-[15.5px] leading-relaxed text-ink/60 dark:text-white/55">
              Watch the browser unfold in 3D, flip between site · CRM ·
              complaints · admin, with a live cursor and progress bar.
            </p>
          </motion.div>

          <div className="flex justify-center">
            <BrowserMock />
          </div>
        </div>
      </div>
    </section>
  );
}
