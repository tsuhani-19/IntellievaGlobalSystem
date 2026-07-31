import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, ChevronDown } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { PILLARS } from "../data/pillars";
import Brand from "./Brand";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [systemsOpen, setSystemsOpen] = useState(false);
  const closeTimer = useRef(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openSystems = () => {
    clearTimeout(closeTimer.current);
    setSystemsOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setSystemsOpen(false), 150);
  };

  const linkClass = ({ isActive }) =>
    `relative text-[13.5px] font-medium transition-colors ${
      isActive
        ? "text-ink dark:text-white"
        : "text-ink/60 hover:text-ink dark:text-white/55 dark:hover:text-white"
    }`;

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-ink/8 bg-paper/90 backdrop-blur-lg dark:border-white/8 dark:bg-abyss/85"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center">
          <Brand variant="nav" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <div
            className="relative"
            onMouseEnter={openSystems}
            onMouseLeave={scheduleClose}
          >
            <button className="flex items-center gap-1 text-[13.5px] font-medium text-ink/60 transition-colors hover:text-ink dark:text-white/55 dark:hover:text-white">
              Systems
              <ChevronDown size={14} className={`transition-transform ${systemsOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {systemsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-xl border border-ink/10 bg-paper-elev shadow-[0_12px_32px_-8px_rgba(0,0,0,0.18)] dark:border-white/10 dark:bg-abyss-elev">
                    {PILLARS.map((p) => (
                      <Link
                        key={p.key}
                        to={p.path}
                        className="flex items-start gap-3 border-b border-ink/6 px-4 py-3 last:border-0 hover:bg-ink/[0.03] dark:border-white/6 dark:hover:bg-white/[0.04]"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: p.color }}
                        />
                        <span>
                          <span className="block text-[13.5px] font-semibold">{p.label}</span>
                          <span className="block text-[12px] text-ink/50 dark:text-white/45">{p.short}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/team" className={linkClass}>Team</NavLink>
          <NavLink to="/approach" className={linkClass}>Approach</NavLink>
          <NavLink to="/capabilities" className={linkClass}>Capabilities</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 text-ink/70 transition-colors hover:border-ink/25 dark:border-white/12 dark:text-white/70 dark:hover:border-white/30"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <Link
            to="/contact"
            className="hidden rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-paper transition-transform hover:scale-[1.03] dark:bg-white dark:text-abyss sm:inline-block"
          >
            Start a project
          </Link>

          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 dark:border-white/12 md:hidden"
            aria-label="Open menu"
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-ink/8 bg-paper/95 backdrop-blur-lg dark:border-white/8 dark:bg-abyss/95 md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wide text-ink/40 dark:text-white/35">
                Systems
              </p>
              {PILLARS.map((p) => (
                <Link
                  key={p.key}
                  to={p.path}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink/80 hover:bg-ink/5 dark:text-white/80 dark:hover:bg-white/5"
                >
                  {p.label}
                </Link>
              ))}
              <div className="my-2 h-px bg-ink/8 dark:bg-white/8" />
              {[
                { to: "/about", label: "About" },
                { to: "/team", label: "Team" },
                { to: "/approach", label: "Approach" },
                { to: "/capabilities", label: "Capabilities" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink/80 hover:bg-ink/5 dark:text-white/80 dark:hover:bg-white/5"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-ink px-4 py-2.5 text-center text-sm font-semibold text-paper dark:bg-white dark:text-abyss"
              >
                Start a project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
