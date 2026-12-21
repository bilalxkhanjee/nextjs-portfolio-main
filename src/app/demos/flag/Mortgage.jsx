"use client";
import { useState } from "react";
import "@fontsource/bebas-neue/400.css";
import "@fontsource-variable/inter-tight";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { bg: "#111214", ink: "#EDEDEA", mute: "rgba(237,237,234,.55)", line: "rgba(237,237,234,.14)", gold: "#C9A46A" };
const tall = { fontFamily: '"Bebas Neue", Impact, sans-serif', letterSpacing: "0.02em" };

export default function Mortgage({ site }) {
  const [price, setPrice] = useState(420000);
  const [down, setDown] = useState(10);
  const [score, setScore] = useState(1);
  const [term, setTerm] = useState(30);
  const rate = [7.35, 6.62, 6.18][score] - (term === 15 ? 0.6 : 0);
  const loan = price * (1 - down / 100), r = rate / 1200, n = term * 12;
  const pi = (loan * r) / (1 - Math.pow(1 + r, -n));
  const tax = (price * 0.0105) / 12, ins = 140, pmi = down < 20 ? (loan * 0.006) / 12 : 0;
  const total = Math.round(pi + tax + ins + pmi);
  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.ink, fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}>
      <section id="top" className="relative min-h-[100svh] overflow-hidden">
        <motion.img initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }} src={img("1613490493576-7fde63acd811", 2400)} alt="A new home in Myers Park at dusk" className="absolute inset-0 h-full w-full object-cover" style={{ filter: "brightness(.55) contrast(1.1) saturate(.8)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(17,18,20,.85) 20%, transparent 70%)" }} />
        <header className="relative z-10 mx-auto flex max-w-[1340px] items-center justify-between px-5 py-6 text-[12px] uppercase tracking-[0.2em] sm:px-10"><a href="#top" className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center border" style={{ borderColor: C.ink }}>◫</span>ClearPath<span className="hidden opacity-60 sm:inline">Mortgage</span></a><nav className="hidden gap-8 md:flex"><a href="#calc">Rates</a><a href="#steps">Process</a><a href="#team">Loan officers</a></nav><a href="#calc">Get pre-approved</a></header>
        <div className="relative z-10 mx-auto max-w-[1340px] px-5 pb-20 pt-[16vh] sm:px-10">
          <p className="text-[12px] uppercase tracking-[0.25em]" style={{ color: C.mute }}>Independent mortgage broker · Charlotte, NC</p>
          <In><h1 className="mt-5 text-[22vw] uppercase leading-[0.85] sm:text-[140px]" style={tall}>Keys,<br />not jargon.</h1></In>
          <div className="mt-6 h-px w-16" style={{ background: C.ink }} />
          <p className="mt-6 max-w-md text-[16px]" style={{ color: C.mute }}>We shop 40 lenders for your rate, and we explain every line of the Loan Estimate on a call before you sign anything.</p>
          <a href="#calc" className="mt-8 inline-flex items-center gap-4 border px-6 py-3.5 text-[12px] uppercase tracking-[0.2em]" style={{ borderColor: C.ink }}>See what you&rsquo;d pay <span>→</span></a>
        </div>
      </section>

      {/* calculator — signature */}
      <section id="calc" className="mx-auto max-w-[1340px] px-5 py-24 sm:px-10">
        <div className="flex items-center gap-4 text-[12px] uppercase tracking-[0.2em]" style={{ color: C.mute }}><span>Your monthly payment</span><span className="h-px flex-1" style={{ background: C.line }} /><span>Rates as of this week</span></div>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-8 text-[14px]">
            <label className="block">Home price: ${price.toLocaleString()}<input type="range" min={180000} max={1200000} step={5000} value={price} onChange={(e) => setPrice(+e.target.value)} className="mt-3 w-full accent-[#C9A46A]" /></label>
            <label className="block">Down payment: {down}% · ${Math.round(price * down / 100).toLocaleString()}<input type="range" min={3} max={30} value={down} onChange={(e) => setDown(+e.target.value)} className="mt-3 w-full accent-[#C9A46A]" /></label>
            <div><p>Credit score</p><div className="mt-3 grid grid-cols-3 border" style={{ borderColor: C.line }}>{["620–679", "680–739", "740+"].map((x, i) => <button key={x} type="button" onClick={() => setScore(i)} className="border-r py-3 last:border-r-0" style={{ borderColor: C.line, ...(score === i ? { background: C.ink, color: C.bg } : {}) }}>{x}</button>)}</div></div>
            <div><p>Term</p><div className="mt-3 grid grid-cols-2 border" style={{ borderColor: C.line }}>{[30, 15].map((t) => <button key={t} type="button" onClick={() => setTerm(t)} className="border-r py-3 last:border-r-0" style={{ borderColor: C.line, ...(term === t ? { background: C.ink, color: C.bg } : {}) }}>{t}-year fixed</button>)}</div></div>
          </div>
          <div className="border p-8" style={{ borderColor: C.line }}>
            <AnimatePresence mode="wait"><motion.p key={total} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[110px] leading-none" style={tall}>${total.toLocaleString()}</motion.p></AnimatePresence>
            <p className="text-[13px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>per month · {rate.toFixed(2)}% rate</p>
            <ul className="mt-8 text-[15px]">{[["Principal & interest", pi], ["Property tax (Mecklenburg)", tax], ["Home insurance", ins], ["Mortgage insurance", pmi]].map(([l, v]) => <li key={l} className="flex justify-between border-t py-3" style={{ borderColor: C.line }}><span style={{ color: C.mute }}>{l}</span><span>${Math.round(v).toLocaleString()}</span></li>)}</ul>
            {pmi > 0 && <p className="mt-4 text-[13px]" style={{ color: C.gold }}>Put 20% down and mortgage insurance disappears.</p>}
            <p className="mt-6 text-[12px]" style={{ color: C.mute }}>Example only, not an offer of credit. Your rate depends on your full application. NMLS #1984220.</p>
          </div>
        </div>
      </section>

      <section id="steps" className="mx-auto grid max-w-[1340px] gap-px px-5 pb-24 sm:px-10 md:grid-cols-3" style={{ background: C.line }}>
        {[["01", "Pre-approval", "24 hours, soft credit check. A letter you can hand to a seller."], ["02", "Rate shopping", "We compare 40 lenders and show you the top three, side by side."], ["03", "Closing", "28 days on average. We're on the phone the morning you sign."]].map(([n, t, d]) => <div key={n} className="p-8" style={{ background: C.bg }}><p className="text-[13px]" style={{ color: C.gold }}>{n}</p><p className="mt-4 text-[44px] uppercase leading-none" style={tall}>{t}</p><p className="mt-3 text-[15px]" style={{ color: C.mute }}>{d}</p></div>)}
      </section>
      <footer id="team" className="border-t" style={{ borderColor: C.line }}><div className="mx-auto flex max-w-[1340px] flex-wrap justify-between gap-4 px-5 py-8 text-[12px] uppercase tracking-[0.15em] sm:px-10" style={{ color: C.mute }}><span>ClearPath Mortgage LLC · 101 N Tryon St, Charlotte NC · NMLS #1984220 · Equal Housing Lender</span><span>Concept project · Muhammad Bilal</span></div></footer>
      <BackPill slug={site.slug} dark />
    </div>
  );
}
