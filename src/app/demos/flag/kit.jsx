"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

// Deliberately small kit: flagships use restraint, one signature interaction each.
export const ease = [0.22, 1, 0.36, 1];

export function In({ children, d = 0, y = 24, className = "", as = "div" }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "-10% 0px" });
  const still = useReducedMotion();
  const M = motion[as];
  return (
    <M ref={ref} className={className} initial={still ? false : { opacity: 0, y }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease, delay: d }}>
      {children}
    </M>
  );
}

// Image that unmasks once, from a direction
export function Unmask({ src, alt = "", className = "", from = "bottom", d = 0, imgClass = "" }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "-10% 0px" });
  const clip = { bottom: "inset(100% 0 0 0)", top: "inset(0 0 100% 0)", left: "inset(0 100% 0 0)", right: "inset(0 0 0 100%)" }[from];
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${imgClass}`} initial={{ clipPath: clip, scale: 1.12 }} animate={seen ? { clipPath: "inset(0 0 0 0)", scale: 1 } : {}} transition={{ duration: 1.3, ease, delay: d }} />
    </div>
  );
}

export function useClock(tz) {
  const [t, setT] = useState(null);
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz }));
    f(); const i = setInterval(f, 30000); return () => clearInterval(i);
  }, [tz]);
  return t;
}

// Small "back to portfolio" pill; expands on hover. Replaces the old floating badge.
export function BackPill({ slug, dark = false }) {
  const [embed, setEmbed] = useState(false);
  useEffect(() => { setEmbed(window.self !== window.top || /embed=1/.test(window.location.search)); }, []);
  if (embed) return null;
  return (
    <a href={`/work/websites/${slug}`} className="group fixed bottom-4 left-4 z-[80] flex h-9 items-center overflow-hidden rounded-full pl-1 pr-1 text-[11px] font-medium shadow-lg ring-1 transition-all" style={{ background: dark ? "#fff" : "#111", color: dark ? "#111" : "#fff", fontFamily: "system-ui, sans-serif" }} aria-label="Back to Muhammad Bilal's portfolio">
      <span className="grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold" style={{ background: dark ? "#111" : "#fff", color: dark ? "#fff" : "#111" }}>MB</span>
      <span className="max-w-0 whitespace-nowrap pl-0 opacity-0 transition-all duration-500 group-hover:max-w-[200px] group-hover:pl-2 group-hover:pr-2 group-hover:opacity-100">Case study &rarr;</span>
    </a>
  );
}
