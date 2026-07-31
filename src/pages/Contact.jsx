import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Phone, MapPin, Mail, ArrowUpRight } from "lucide-react";
import Instagram from "../components/icons/InstagramIcon";
import { CONTACT } from "../data/contact";

const CHANNELS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: CONTACT.whatsapp.display,
    href: CONTACT.whatsapp.href,
    note: "Fastest for a quick question or a same-day reply.",
  },
  ...CONTACT.phones.map((ph, i) => ({
    icon: Phone,
    label: i === 0 ? "Call" : `Call ${i + 1}`,
    value: ph.display,
    href: ph.href,
    note: "Mon–Sat, 9:30am–7:00pm IST.",
  })),
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email.display,
    href: CONTACT.email.href,
    note: "Best for detailed briefs or documents.",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: CONTACT.instagram.display,
    href: CONTACT.instagram.href,
    note: "Behind-the-scenes updates & hiring calls.",
  },
  {
    icon: MapPin,
    label: "Corporate office",
    value: CONTACT.location.corporate,
    href: CONTACT.location.href,
    note: "Andheri East, Mumbai",
  },
  {
    icon: MapPin,
    label: "Registered office",
    value: CONTACT.location.registered,
    href: CONTACT.location.href,
    note: "Nalasopara East",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const mailtoHref = `mailto:${CONTACT.email.display}?subject=${encodeURIComponent(
    "Project enquiry — " + (form.name || "new contact")
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <>
      <section className="border-b border-ink/8 pt-32 pb-16 dark:border-white/8 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="mb-5 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-signal dark:text-signal-dim">
            Contact
          </p>
          <h1 className="mb-5 max-w-2xl font-[var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
            Tell us what's not working yet
          </h1>
          <p className="max-w-xl text-[16.5px] leading-relaxed text-ink/60 dark:text-white/55">
            Pick whichever channel is easiest — WhatsApp for something quick,
            email for a longer brief. We reply from a person, not a queue.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {CHANNELS.map((c, i) => (
                  <motion.a
                    key={c.label}
                    href={c.href}
                    target={c.label === "Email" || c.label.startsWith("Call") ? undefined : "_blank"}
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex items-start gap-4 rounded-xl border border-ink/10 p-5 transition-colors hover:border-ink/25 dark:border-white/10 dark:hover:border-white/25"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-ink/12 dark:border-white/12">
                      <c.icon size={17} />
                    </span>
                    <span className="flex-1">
                      <span className="mb-0.5 flex items-center justify-between">
                        <span className="text-[13px] font-semibold uppercase tracking-wide text-ink/45 dark:text-white/40">
                          {c.label}
                        </span>
                        <ArrowUpRight size={14} className="text-ink/30 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-white/30" />
                      </span>
                      <span className="block text-[15px] font-medium">{c.value}</span>
                      <span className="mt-1 block text-[13px] text-ink/50 dark:text-white/45">{c.note}</span>
                    </span>
                  </motion.a>
                ))}
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-ink/10 dark:border-white/10">
                <iframe
                  title="Office location"
                  src={CONTACT.location.mapEmbed}
                  className="h-52 w-full grayscale dark:invert dark:hue-rotate-180"
                  loading="lazy"
                />
              </div>
            </div>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onSubmit={(e) => e.preventDefault()}
              className="rounded-2xl border border-ink/10 p-7 dark:border-white/10 sm:p-9"
            >
              <div className="mb-5">
                <label className="mb-2 block text-[13px] font-medium text-ink/60 dark:text-white/55">
                  Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-ink/15 bg-transparent px-4 py-3 text-[14.5px] outline-none transition-colors placeholder:text-ink/35 focus:border-ink/40 dark:border-white/15 dark:placeholder:text-white/30 dark:focus:border-white/40"
                />
              </div>
              <div className="mb-5">
                <label className="mb-2 block text-[13px] font-medium text-ink/60 dark:text-white/55">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-ink/15 bg-transparent px-4 py-3 text-[14.5px] outline-none transition-colors placeholder:text-ink/35 focus:border-ink/40 dark:border-white/15 dark:placeholder:text-white/30 dark:focus:border-white/40"
                />
              </div>
              <div className="mb-7">
                <label className="mb-2 block text-[13px] font-medium text-ink/60 dark:text-white/55">
                  What are you trying to solve?
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="A short description of the system, product, or role"
                  className="w-full resize-none rounded-lg border border-ink/15 bg-transparent px-4 py-3 text-[14.5px] outline-none transition-colors placeholder:text-ink/35 focus:border-ink/40 dark:border-white/15 dark:placeholder:text-white/30 dark:focus:border-white/40"
                />
              </div>
              <a
                href={mailtoHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-transform hover:scale-[1.01] dark:bg-white dark:text-abyss"
              >
                Send message
                <ArrowUpRight size={16} />
              </a>
              <p className="mt-3 text-center text-[12px] text-ink/40 dark:text-white/35">
                Opens your email app with this message pre-filled.
              </p>
            </motion.form>
          </div>
        </div>
      </section>
    </>
  );
}
