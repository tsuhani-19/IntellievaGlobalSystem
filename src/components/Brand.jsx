import { useTheme } from "../context/ThemeContext";
import logoLight from "../assets/logo.png";
import logoDark from "../assets/logo-dark.png";

const SIZES = {
  nav: { icon: "h-9 w-9", name: "text-[15px] sm:text-base", sub: "text-[9px] sm:text-[9.5px]" },
  footer: { icon: "h-8 w-8", name: "text-sm", sub: "text-[9px]" },
  loader: { icon: "h-24 w-24 sm:h-28 sm:w-28", name: "text-lg", sub: "text-[11px]" },
};

export function useBrandLogo() {
  const { theme } = useTheme();
  return theme === "dark" ? logoDark : logoLight;
}

export default function Brand({ variant = "nav", showSubtitle = true, className = "" }) {
  const logo = useBrandLogo();
  const s = SIZES[variant] || SIZES.nav;

  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <img src={logo} alt="Intellieva Global Systems" className={`${s.icon} shrink-0 object-contain`} />
      <span className="flex flex-col leading-none">
        <span className={`inline-flex items-center gap-1 font-[var(--font-display)] ${s.name} font-semibold tracking-tight`}>
          INTELLIEVA
          <span
            aria-hidden="true"
            className="mb-[1px] inline-block h-[5px] w-[5px] rotate-45 rounded-[1.5px]"
            style={{ backgroundImage: "linear-gradient(135deg, var(--color-node-a), var(--color-node-c))" }}
          />
        </span>
        {showSubtitle && (
          <span className={`mt-1 hidden items-center gap-1.5 ${s.sub} font-medium tracking-[0.28em] text-signal dark:text-signal-dim sm:flex`}>
            <span className="h-px w-3 bg-current opacity-50" />
            GLOBAL SYSTEMS
            <span className="h-px w-3 bg-current opacity-50" />
          </span>
        )}
      </span>
    </span>
  );
}
