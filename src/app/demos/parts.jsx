"use client";
import { useState } from "react";
import { img } from "../work/data/photos";

/* ── icons ── */
const I = {
  arrow: "M5 12h14M13 5l7 7-7 7",
  check: "M20 6 9 17l-5-5",
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  star: "m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z",
  menu: "M4 6h16M4 12h16M4 18h16",
  x: "M18 6 6 18M6 6l12 12",
  cart: "M6 6h15l-1.5 9h-12zM6 6 5 2H2M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2-4.3-4.3",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-14v4l3 2",
  plus: "M12 5v14M5 12h14",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
};
export const Icon = ({ n, className = "h-5 w-5", fill = false }) => (
  <svg viewBox="0 0 24 24" className={className} fill={fill ? "currentColor" : "none"} stroke={fill ? "none" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={I[n]} />
  </svg>
);

export const Img = ({ id, w = 1400, alt = "", className = "" }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={img(id, w)} alt={alt} loading="lazy" className={`dimg ${className}`} />
);

export const H = ({ as: Tag = "h2", site, className = "", children }) => (
  <Tag className={`dh ${site.theme.upper ? "up" : ""} ${className}`}>{children}</Tag>
);

export function Shell({ site, children }) {
  const t = site.theme;
  const vars = { "--bg": t.bg, "--sf": t.sf, "--ink": t.ink, "--mt": t.mt, "--ac": t.ac, "--on": t.on, "--r": `${t.r}px`, "--hf": t.hf, "--bf": t.bf, "--ls": t.ls ?? "-0.02em", "--alt": t.alt ?? t.ac };
  return (
    <div className="dm" style={vars}>
      {children}
      <ConceptBadge slug={site.slug} />
    </div>
  );
}

function ConceptBadge({ slug }) {
  return (
    <a
      href={`/work/websites/${slug}`}
      className="fixed bottom-4 right-4 z-[60] flex items-center gap-2 rounded-full bg-[#0B1413] px-4 py-2.5 text-xs font-semibold text-white shadow-xl ring-1 ring-white/10 transition hover:bg-[#024C4B]"
      style={{ fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}
    >
      <span className="h-2 w-2 rounded-full bg-[#58AFA9]" />
      Concept site by Bilal · View case study
    </a>
  );
}

export function Nav({ site, links = ["Services", "About", "Contact"], dark = false, transparent = false }) {
  const [open, setOpen] = useState(false);
  const color = dark ? "text-white" : "";
  return (
    <header className={`${transparent ? "absolute inset-x-0 top-0" : "sticky top-0 border-b dline"} z-50 ${transparent ? "" : "backdrop-blur"} ${color}`} style={transparent ? {} : { background: `color-mix(in srgb, var(--bg) 88%, transparent)` }}>
      <div className="dwrap flex h-[72px] items-center justify-between gap-4">
        <a href="#top" className={`dh text-xl ${site.theme.upper ? "up" : ""}`}>{site.name}</a>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, "-")}`} className="opacity-80 transition hover:opacity-100">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#book" className="dbtn hidden !py-2.5 text-sm sm:inline-flex">{site.cta}</a>
          <button aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full md:hidden" style={{ border: "1px solid color-mix(in srgb, currentColor 25%, transparent)" }}>
            <Icon n={open ? "x" : "menu"} />
          </button>
        </div>
      </div>
      {open && (
        <div className="dwrap pb-4 md:hidden">
          <div className="dcard flex flex-col p-2 text-[var(--ink)] shadow-xl">
            {links.map((l) => (
              <a key={l} onClick={() => setOpen(false)} href={`#${l.toLowerCase().replace(/\s+/g, "-")}`} className="rounded-lg px-4 py-3 font-medium">{l}</a>
            ))}
            <a onClick={() => setOpen(false)} href="#book" className="dbtn m-2">{site.cta}</a>
          </div>
        </div>
      )}
    </header>
  );
}

export function SectionHead({ site, eyebrow, title, text, center = false, light = false }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && <p className={`mb-3 text-sm font-semibold ${light ? "opacity-80" : "dac"}`}>{eyebrow}</p>}
      <H site={site} className="text-3xl sm:text-5xl">{title}</H>
      {text && <p className={`mt-4 text-lg ${light ? "opacity-80" : "dmut"}`}>{text}</p>}
    </div>
  );
}

export function Stars({ className = "h-4 w-4" }) {
  return (
    <div className="flex gap-0.5 dac" aria-label="5 stars">
      {[0, 1, 2, 3, 4].map((i) => <Icon key={i} n="star" fill className={className} />)}
    </div>
  );
}

export function Testimonials({ site, dark = false }) {
  if (!site.testimonials?.length) return null;
  return (
    <section id="reviews" className="dsec">
      <div className="dwrap">
        <SectionHead site={site} eyebrow="Reviews" title="What people say" />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {site.testimonials.map((t) => (
            <figure key={t.n} className="dcard p-7" style={dark ? { background: "var(--sf)" } : {}}>
              <Stars />
              <blockquote className="mt-4 text-lg leading-relaxed">&ldquo;{t.q}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm"><b>{t.n}</b> <span className="dmut">· {t.r}</span></figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-xs dmut">Sample reviews for this concept design.</p>
      </div>
    </section>
  );
}

export function Faq({ site }) {
  if (!site.faqs?.length) return null;
  return (
    <section id="faq" className="dsec">
      <div className="dwrap grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <SectionHead site={site} eyebrow="FAQ" title="Questions, answered" />
        <div className="divide-y dline border-y">
          {site.faqs.map(([q, a]) => (
            <details key={q} className="dfaq py-5">
              <summary className="flex items-center justify-between gap-4 text-lg font-semibold">
                {q}
                <span className="dplus grid h-8 w-8 shrink-0 place-items-center rounded-full dsf"><Icon n="plus" className="h-4 w-4" /></span>
              </summary>
              <p className="mt-3 dmut">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BookingForm({ site, title, fields = ["name", "phone", "date", "note"], button }) {
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className="py-10 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full" style={{ background: "var(--ac)", color: "var(--on)" }}><Icon n="check" className="h-7 w-7" /></div>
        <p className="dh mt-5 text-2xl">Request received</p>
        <p className="mt-2 dmut">This is a concept site, so nothing was sent, but this is where your customer would see a confirmation.</p>
        <button onClick={() => setSent(false)} className="dbtn2 mt-6">Send another</button>
      </div>
    );
  const labels = { name: "Full name", phone: "Phone number", email: "Email", date: "Preferred date", time: "Preferred time", guests: "Guests", note: "Anything we should know?", service: "Service", address: "Address or postcode" };
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4 sm:grid-cols-2">
      {title && <p className="dh text-2xl sm:col-span-2">{title}</p>}
      {fields.map((f) => (
        <label key={f} className={`grid gap-1.5 text-sm font-medium ${f === "note" || f === "address" ? "sm:col-span-2" : ""}`}>
          {labels[f]}
          {f === "note" ? (
            <textarea className="dinput" rows={3} />
          ) : f === "service" ? (
            <select className="dinput" defaultValue="">
              <option value="" disabled>Choose a service</option>
              {(site.services || []).map((s) => <option key={s.t}>{s.t}</option>)}
            </select>
          ) : (
            <input className="dinput" type={f === "date" ? "date" : f === "time" ? "time" : f === "guests" ? "number" : f === "email" ? "email" : f === "phone" ? "tel" : "text"} min={f === "guests" ? 1 : undefined} required={f === "name" || f === "phone"} />
          )}
        </label>
      ))}
      <button type="submit" className="dbtn sm:col-span-2">{button || site.cta} <Icon n="arrow" className="h-4 w-4" /></button>
    </form>
  );
}

export function Footer({ site, dark = false }) {
  return (
    <footer className="border-t dline py-12">
      <div className="dwrap flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className={`dh text-2xl ${site.theme.upper ? "up" : ""}`}>{site.name}</p>
          <p className="mt-2 max-w-sm text-sm dmut">{site.type} · {site.city}</p>
        </div>
        <div className="grid gap-2 text-sm">
          <span className="flex items-center gap-2"><Icon n="phone" className="h-4 w-4" /> {site.contact.phone}</span>
          <span className="flex items-center gap-2"><Icon n="clock" className="h-4 w-4" /> {site.contact.hours}</span>
          <span className="flex items-center gap-2"><Icon n="pin" className="h-4 w-4" /> {site.city}</span>
        </div>
      </div>
      <div className="dwrap mt-10 pb-12 text-xs dmut">© 2026 {site.name}. Concept website designed and built by Muhammad Bilal. Photos: Unsplash.</div>
    </footer>
  );
}
