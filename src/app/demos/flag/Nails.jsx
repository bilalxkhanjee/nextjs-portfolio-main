"use client";
import { useState } from "react";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource-variable/dm-sans";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { glass, Float } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const SHADES = [["Cherry Cola", "#7A1022", "#F3D9DC"], ["Butter", "#F2D27A", "#2C2410"], ["Sage Milk", "#A9B9A0", "#1F271C"], ["Ballet", "#E9C2C4", "#3A2224"], ["Midnight", "#1C2140", "#E3E6F5"], ["Tangerine", "#F07A2E", "#2B1405"]];
const SERVICES = [["Gel manicure", 55, 60], ["Builder gel (BIAB)", 70, 75], ["Classic pedicure", 50, 50], ["Nail art, per nail", 5, 5], ["Gel removal", 15, 15]];
const serif = { fontFamily: '"Bodoni Moda", Didot, serif' };

export default function Nails({ site }) {
  const [s, setS] = useState(0);
  const [pick, setPick] = useState([0]);
  const [name, col, fg] = SHADES[s];
  const total = pick.reduce((a, i) => a + SERVICES[i][1], 0), mins = pick.reduce((a, i) => a + SERVICES[i][2], 0);
  return (
    <motion.div className="min-h-screen" animate={{ backgroundColor: col }} transition={{ duration: 0.8 }} style={{ fontFamily: '"DM Sans Variable", system-ui, sans-serif' }}>
      <motion.div animate={{ color: fg }} transition={{ duration: 0.8 }}>
        <header className="mx-auto flex max-w-[1300px] items-center justify-between px-5 py-6 sm:px-10"><a href="#top" className="text-[26px] italic" style={serif}>Polished</a><nav className="hidden gap-8 text-[14px] md:flex"><a href="#book">Services</a><a href="#book">Book</a></nav><a href="#book" className="rounded-full px-5 py-2.5 text-[14px]" style={glass(fg !== "#2C2410" && fg !== "#1F271C" && fg !== "#3A2224" && fg !== "#2B1405")}>Book online</a></header>
        <section id="top" className="mx-auto grid max-w-[1300px] items-center gap-8 px-5 pb-16 sm:px-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-[13px] uppercase tracking-[0.3em] opacity-70">Queen West, Toronto · non-toxic, 10-free polish</p>
            <AnimatePresence mode="wait"><motion.h1 key={name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease }} className="mt-5 text-[17vw] leading-[0.88] tracking-[-0.02em] sm:text-[110px] lg:text-[128px]" style={serif}>{name.split(" ")[0]}<br /><em>{name.split(" ")[1] || "season"}</em></motion.h1></AnimatePresence>
            <p className="mt-6 max-w-md text-[16px] opacity-80">Gel manicures that last three weeks without lifting, done by technicians who file by hand and never use a drill on your natural nail.</p>
            <div className="mt-8 flex flex-wrap gap-3">{SHADES.map(([n, c], i) => <button key={n} type="button" onClick={() => setS(i)} aria-label={n} className="h-12 w-12 rounded-full border-2 p-1 transition" style={{ borderColor: s === i ? fg : "transparent" }}><span className="block h-full w-full rounded-full shadow-inner" style={{ background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,.7), ${c} 40%)` }} /></button>)}</div>
          </div>
          <div className="relative h-[460px] sm:h-[540px]">
            <Float amp={12} dur={7} className="absolute left-[18%] top-0 w-[54%]">
              <svg viewBox="0 0 160 300" className="w-full drop-shadow-[0_40px_40px_rgba(0,0,0,.35)]" aria-label={`${name} polish bottle`}>
                <rect x="58" y="0" width="44" height="110" rx="8" fill="#151515" /><rect x="64" y="8" width="8" height="94" rx="4" fill="#fff" opacity=".18" />
                <motion.path d="M20 120 Q20 104 36 104 H124 Q140 104 140 120 V270 Q140 296 114 296 H46 Q20 296 20 270Z" animate={{ fill: col }} transition={{ duration: 0.8 }} />
                <path d="M30 128 Q34 116 46 116 V284 Q30 280 30 266Z" fill="#fff" opacity=".35" />
                <motion.rect x="20" y="104" width="36" height="192" fill="url(#gl)" animate={{ x: [10, 130, 10] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} opacity=".35" />
                <defs><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
                <text x="80" y="220" textAnchor="middle" fontSize="13" fontStyle="italic" fill={fg} fontFamily="Bodoni Moda">Polished</text>
              </svg>
            </Float>
            <Float d={0.4} amp={8} className="absolute bottom-6 right-0 w-[46%]"><img src={img("1632345031435-8727f6897d53", 700)} alt={`Gel manicure in ${name}`} className="aspect-square w-full rounded-[28px] object-cover shadow-2xl" /></Float>
          </div>
        </section>
        <section id="book" className="mx-auto max-w-[1300px] px-5 pb-20 sm:px-10">
          <div className="grid gap-8 rounded-[28px] p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr]" style={{ background: "rgba(255,255,255,.88)", color: "#1A1A1A" }}>
            <div><In><h2 className="text-[44px] leading-none sm:text-[60px]" style={serif}>Build your visit</h2></In>
              <ul className="mt-8">{SERVICES.map(([n, p, m], i) => { const on = pick.includes(i); return <li key={n}><button type="button" onClick={() => setPick(on ? pick.filter((x) => x !== i) : [...pick, i])} className="flex w-full items-center justify-between border-t py-4 text-left text-[17px]" style={{ borderColor: "rgba(0,0,0,.1)" }}><span className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full border-2 text-[12px]" style={{ borderColor: col, background: on ? col : "transparent", color: fg }}>{on ? "✓" : ""}</span>{n}</span><span className="text-[15px] opacity-60">${p} · {m} min</span></button></li>; })}</ul>
            </div>
            <div className="self-end rounded-[22px] p-6" style={{ background: col, color: fg }}>
              <p className="text-[13px] uppercase tracking-[0.2em] opacity-75">In {name}</p>
              <p className="mt-3 text-[64px] leading-none" style={serif}>${total}</p>
              <p className="mt-1 text-[14px] opacity-80">About {mins} minutes · tip not included</p>
              <button type="button" className="mt-6 w-full rounded-full bg-white py-3.5 text-[15px] font-semibold text-black">See open times</button>
            </div>
          </div>
          <p className="mt-8 flex flex-wrap justify-between gap-3 text-[13px] opacity-70"><span>Polished Nail Studio · 712 Queen St W, Toronto ON M6J 1E8 · (416) 703-2280</span><span>Concept project · Muhammad Bilal</span></p>
        </section>
      </motion.div>
      <BackPill slug={site.slug} />
    </motion.div>
  );
}
