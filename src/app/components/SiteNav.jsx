"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { contact } from "../data";
import Logo from "./Logo";

// Navbar + full-screen menu, modelled on zyntersoft.com.
const menu = [
  ["About", "me", "/#about"],
  ["My", "Work", "/work"],
  ["Explore my", "Services", "/#services"],
  ["See", "Case Studies", "/#work"],
  ["Schedule free", "Discovery Call", "/#contact"],
];

const Icon = {
  linkedin: (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.06c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5.07c0-1.21-.02-2.77-1.69-2.77-1.69 0-1.95 1.32-1.95 2.68V21h-4V9.75Z" /></svg>
  ),
  behance: (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true"><path d="M8.2 11.3c.9-.4 1.5-1.2 1.5-2.4C9.7 6.7 8.1 6 6 6H1v12h5.2c2.2 0 4.3-1 4.3-3.5 0-1.5-.8-2.7-2.3-3.2ZM3.4 8h2.2c.8 0 1.6.2 1.6 1.2 0 .9-.6 1.2-1.4 1.2H3.4V8Zm2.5 8H3.4v-3.3h2.6c1 0 1.7.4 1.7 1.6 0 1.2-.8 1.7-1.8 1.7ZM18.9 9.4c-2.8 0-4.6 2-4.6 4.6 0 2.7 1.7 4.6 4.6 4.6 2.2 0 3.6-1 4.3-3.1h-2.3c-.3.8-1.2 1.2-2 1.2-1.5 0-2.2-.8-2.2-2.2H23c.2-2.9-1.4-5.1-4.1-5.1Zm-2.2 3.6c.1-1.2.9-1.8 2-1.8 1.1 0 1.8.7 1.9 1.8h-3.9ZM16 6.8h5.3v1.3H16V6.8Z" /></svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>
  ),
};

export default function SiteNav({ tone = "dark" }) {
  const [open, setOpen] = useState(false);
  const [past, setPast] = useState(false);

  // Over the dark hero the bar is glass; once you scroll onto light sections it turns solid so it stays readable.
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  // tone="dark": clear glass over the green hero, frosted light glass once you scroll. tone="light": frosted light glass.
  const onDark = !open && tone === "dark" && !past;
  const bar = open ? "border border-transparent text-ink" : onDark ? "glass text-white" : "glass-light text-ink";

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-[60] px-3 pt-4 sm:px-6 lg:px-[88px] lg:pt-5">
        <div className={`mx-auto flex h-14 max-w-[1300px] items-center justify-between rounded-2xl px-5 transition-[background,color,box-shadow] duration-300 sm:px-7 ${bar}`}>
          <Link href="/" aria-label="Bilal, home" onClick={() => setOpen(false)}>
            <Logo tone={onDark ? "light" : "dark"} className="text-[30px]" />
          </Link>
          <a href={`mailto:${contact.email}`} className="hidden items-center gap-3 font-serif text-[17px] uppercase tracking-wide opacity-90 transition hover:opacity-100 md:flex">
            {contact.email} <ArrowUpRightIcon className="h-3.5 w-3.5" strokeWidth={2.2} />
          </a>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-menu" className="flex items-center gap-3 font-serif text-[18px] uppercase">
            {open ? "Close" : "Menu"}
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span className={`absolute left-0 h-[1.5px] w-6 bg-current transition duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-6 bg-current transition duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[55] overflow-y-auto bg-white text-ink"
          >
            <div className="relative z-10 mx-auto flex min-h-full max-w-[1300px] flex-col px-5 pb-[34vw] pt-32 lg:pb-[16vw] sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-[60px] lg:pt-24">
              <ul className="grid gap-1 sm:gap-2">
                {menu.map(([a, b, href], i) => (
                  <motion.li key={href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.5 }}>
                    <Link href={href} onClick={() => setOpen(false)} className="group inline-block text-[34px] font-medium leading-[1.25] tracking-[-0.02em] sm:text-[44px] lg:text-[52px]">
                      {a} <em className="font-serif text-[1.08em] font-normal tracking-normal transition group-hover:text-brand-600">{b}</em>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-12 flex flex-col items-start gap-5 lg:mt-24 lg:items-end">
                <Link href="/#contact" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-full border border-ink px-5 py-3 font-serif text-[20px] italic transition hover:bg-ink hover:text-white">
                  connect now <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-white"><ArrowUpRightIcon className="h-3.5 w-3.5" strokeWidth={2.4} /></span>
                </Link>
                <div className="flex gap-2.5">
                  {[["LinkedIn", contact.linkedin, Icon.linkedin], ["Behance", contact.behance, Icon.behance], ["Email", `mailto:${contact.email}`, Icon.mail]].map(([n, href, ic]) => (
                    <a key={n} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={`Bilal on ${n}`} className="grid h-12 w-12 place-items-center rounded-full border border-ink/80 transition hover:bg-ink hover:text-white">{ic}</a>
                  ))}
                </div>
                <a href={`mailto:${contact.email}`} className="font-serif text-[18px] hover:text-brand-600">{contact.email}</a>
              </motion.div>
            </div>
            <p aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 translate-y-[28%] select-none text-center font-serif text-[42vw] italic leading-[0.8] text-ink/[0.07] lg:text-[26vw]">bilal</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
