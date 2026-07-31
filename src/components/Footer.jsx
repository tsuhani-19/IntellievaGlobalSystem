import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import Brand from "./Brand";
import { SERVICE_GROUPS } from "../data/services";
import { CONTACT } from "../data/contact";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0E1524] text-[#E8ECF4]">
      {/* differentiating atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute -left-24 top-0 h-72 w-72 rounded-full opacity-30 blur-3xl"
          style={{ background: "var(--color-node-a)" }}
        />
        <div
          className="absolute right-0 top-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
          style={{ background: "var(--color-node-b)" }}
        />
        <div
          className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--color-node-c)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-14 flex flex-col gap-6 border-b border-white/10 pb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 [&_img]:brightness-0 [&_img]:invert">
              <Brand variant="footer" />
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-white/55">
              IT management, software development, and HR recruitment — run as one
              coordinated engagement across Mumbai and beyond.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#3E63C9] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-transform hover:scale-[1.03]"
          >
            Contact us
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_GROUPS.map((group) => (
            <div key={group.title}>
              <Link
                to={group.path}
                className="mb-5 inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7EB8C4] hover:text-white"
              >
                {group.title}
                <ArrowUpRight size={12} className="opacity-60" />
              </Link>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item}>
                    <Link
                      to={group.path}
                      className="text-[13.5px] text-white/55 transition-colors hover:text-white"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#A89BE0]">
              Get in touch
            </h3>
            <ul className="space-y-3.5">
              {CONTACT.phones.map((ph) => (
                <li key={ph.href}>
                  <a
                    href={ph.href}
                    className="group flex items-center gap-2.5 text-[13.5px] text-white/60 transition-colors hover:text-white"
                  >
                    <Phone size={14} className="shrink-0 text-[#7EB8C4]" />
                    {ph.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={CONTACT.email.href}
                  className="group flex items-start gap-2.5 text-[13.5px] text-white/60 transition-colors hover:text-white"
                >
                  <Mail size={14} className="mt-0.5 shrink-0 text-[#7EB8C4]" />
                  <span className="break-all">{CONTACT.email.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.location.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-2.5 text-[13.5px] leading-relaxed text-white/60 transition-colors hover:text-white"
                >
                  <MapPin size={14} className="mt-0.5 shrink-0 text-[#7EB8C4]" />
                  <span>
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-white/35">
                      Corporate office
                    </span>
                    {CONTACT.location.corporate}
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-white/55">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-[#A89BE0]" />
                  <span>
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-white/35">
                      Registered office
                    </span>
                    {CONTACT.location.registered}
                  </span>
                </div>
              </li>
            </ul>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-white/35">
                Company
              </p>
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {[
                  { to: "/about", label: "About" },
                  { to: "/team", label: "Team" },
                  { to: "/approach", label: "Approach" },
                  { to: "/capabilities", label: "Capabilities" },
                  { to: "/contact", label: "Contact" },
                ].map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="text-[13px] text-white/50 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12.5px] text-white/35">
            © {new Date().getFullYear()} Intellieva Global Systems. All rights reserved.
          </p>
          <p className="text-[12px] text-white/30">
            Mumbai · Infrastructure · Software · Talent
          </p>
        </div>
      </div>
    </footer>
  );
}
