"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

// Awwwards-style fixed dock: logo tile, section tabs with scroll-spy, and a bright Visit Site button.
export default function CaseDock({ slug, tabs, next, base = "/work/websites", visit, visitLabel = "Visit Site" }) {
  const [active, setActive] = useState(tabs[0][0]);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 240);
      let cur = tabs[0][0];
      for (const [id] of tabs) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) cur = id; }
      setActive(cur);
    };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [tabs]);
  return (
    <motion.nav aria-label="Case study sections" initial={false} animate={{ y: show ? 0 : 120, opacity: show ? 1 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className="fixed inset-x-0 bottom-4 z-50 mx-auto flex w-max max-w-[calc(100vw-16px)] items-stretch gap-1.5 rounded-[18px] bg-[#2B2B2B]/95 p-1.5 shadow-[0_20px_60px_-15px_rgba(0,0,0,.6)] ring-1 ring-white/10 backdrop-blur-md sm:gap-2 sm:p-2">
      <Link href={base} aria-label="All websites" className="grid w-12 shrink-0 place-items-center rounded-[12px] bg-[#1A1A1A] text-[22px] font-black text-white sm:w-16 sm:text-[26px]"><span>b<span className="text-[#7ED957]">.</span></span></Link>
      <div className="flex min-w-0 gap-1 overflow-x-auto rounded-[14px] bg-[#3A3A3A] p-1 [scrollbar-width:none] sm:gap-1.5">
        {tabs.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="relative shrink-0 rounded-[10px] px-3 py-2.5 text-[13px] font-medium transition sm:px-5 sm:py-3 sm:text-[15px]" style={{ color: active === id ? "#C8F27A" : "rgba(255,255,255,.82)" }}>
            {active === id && <motion.span layoutId="dock-active" className="absolute inset-0 rounded-[10px] ring-1 ring-[#C8F27A]" style={{ background: "#2E2E2E" }} transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <span className="relative">{label}</span>
          </a>
        ))}
        {next && <Link href={`${base}/${next.slug}`} className="hidden shrink-0 rounded-[10px] px-4 py-3 text-[15px] font-medium text-white/60 hover:text-white md:block">Next →</Link>}
      </div>
      <a href={visit || `/demos/${slug}`} target="_blank" rel="noreferrer" className="grid shrink-0 place-items-center rounded-[12px] px-4 text-[13px] font-bold text-[#0F1A12] transition hover:brightness-105 sm:px-6 sm:text-[15px]" style={{ background: "linear-gradient(135deg,#C8F27A,#7ED957)" }}>{visitLabel}</a>
    </motion.nav>
  );
}
