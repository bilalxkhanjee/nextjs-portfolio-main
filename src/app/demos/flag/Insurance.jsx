"use client";
import { useState } from "react";
import "@fontsource-variable/inter-tight";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { glass } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { navy: "#060B1E", blue: "#2346D8", ink: "#0F1222", mute: "#6A6F82", paper: "#EEEFF2", line: "rgba(15,18,34,.1)" };

export default function Insurance({ site }) {
  const [home, setHome] = useState(380000);
  const [roof, setRoof] = useState(1);
  const [flood, setFlood] = useState(true);
  const [ded, setDed] = useState(1);
  const base = home * 0.0068 * [1.25, 1, 0.82][roof] * [1.12, 1, 0.9][ded];
  const flo = flood ? 690 : 0;
  const yr = Math.round(base + flo);
  return (
    <div className="min-h-screen" style={{ background: C.navy, fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}>
      <div className="mx-auto max-w-[1300px] px-3 pt-4 sm:px-6">
        <section id="top" className="relative overflow-hidden rounded-t-[28px] text-white" style={{ minHeight: 600 }}>
          <img src={img("1497366754035-f200968a6e72", 2200)} alt="ShieldWise claims team in the Tampa office" className="absolute inset-0 h-full w-full object-cover" style={{ filter: "brightness(.5) saturate(.8) hue-rotate(10deg)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(6,11,30,.5), rgba(6,11,30,.2) 40%, rgba(6,11,30,.85))" }} />
          <header className="relative z-10 flex items-center justify-between px-5 py-5 text-[13px] sm:px-8"><a href="#top" className="flex items-center gap-2 text-[18px] font-semibold"><span className="grid h-7 w-7 place-items-center rounded-[8px]" style={{ background: C.blue }}>⬢</span>SHIELDWISE</a><nav className="hidden gap-8 md:flex"><a href="#quote">Home</a><a href="#quote">Flood</a><a href="#claims">Claims</a></nav><div className="flex gap-2"><a href="tel:+18135507720" className="grid h-9 w-9 place-items-center rounded-full border border-white/40">☏</a><a href="#quote" className="grid h-9 w-9 place-items-center rounded-full border border-white/40">≡</a></div></header>
          <div className="relative z-10 grid gap-10 px-5 pb-10 pt-10 sm:px-8 md:grid-cols-2">
            <div><In><h1 className="text-[34px] font-medium uppercase leading-[1.05] tracking-[-0.01em] sm:text-[44px]">Florida homes.<br />Florida storms.<br />Real people.</h1></In><div className="mt-5 h-0.5 w-12" style={{ background: C.blue }} /></div>
            <div className="text-right"><In><p className="text-[44px] font-semibold uppercase leading-[0.95] tracking-[-0.03em] sm:text-[64px]">Insurance<br />that picks up</p></In><a href="#quote" className="ml-auto mt-5 grid h-12 w-12 place-items-center rounded-full border border-white/60">↗</a></div>
          </div>
          <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 px-5 pb-6 sm:px-8">
            <div className="flex gap-3"><div className="w-[150px] rounded-[16px] bg-white p-4 text-black"><p className="text-[12px] opacity-60">Claims paid in 2024 storms</p><p className="mt-4 text-[38px] font-semibold leading-none">97%</p></div><div className="w-[150px] rounded-[16px] p-4" style={{ background: C.blue }}><p className="text-[12px] opacity-80">Average payout time</p><p className="mt-4 text-[38px] font-semibold leading-none">11 days</p></div></div>
            <div className="flex flex-wrap gap-2 text-[12px] uppercase">{["Home", "Flood", "Wind"].map((x) => <span key={x} className="rounded-full px-4 py-2" style={glass(true)}>{x}</span>)}</div>
          </div>
        </section>

        {/* quote — signature */}
        <section id="quote" className="rounded-b-[28px] px-5 py-20 sm:px-10" style={{ background: C.paper, color: C.ink }}>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-[40px]" style={{ color: C.blue }}>✳</p>
              <In><h2 className="mt-2 text-[40px] font-medium uppercase leading-[1] tracking-[-0.02em] sm:text-[56px]">Price your <span style={{ color: "#9AA0B4" }}>hurricane season</span></h2></In>
              <label className="mt-10 block text-[14px] font-medium">Rebuild value: ${home.toLocaleString()}<input type="range" min={150000} max={1500000} step={10000} value={home} onChange={(e) => setHome(+e.target.value)} className="mt-3 w-full accent-[#2346D8]" /></label>
              <p className="mt-8 text-[14px] font-medium">Roof age</p><div className="mt-2 flex flex-wrap gap-2">{["15+ years", "5–15 years", "Under 5"].map((x, i) => <button key={x} type="button" onClick={() => setRoof(i)} className="rounded-full border px-4 py-2 text-[14px]" style={roof === i ? { background: C.ink, color: "#fff", borderColor: C.ink } : { borderColor: C.line }}>{x}</button>)}</div>
              <p className="mt-6 text-[14px] font-medium">Hurricane deductible</p><div className="mt-2 flex flex-wrap gap-2">{["1%", "2%", "5%"].map((x, i) => <button key={x} type="button" onClick={() => setDed(i)} className="rounded-full border px-4 py-2 text-[14px]" style={ded === i ? { background: C.ink, color: "#fff", borderColor: C.ink } : { borderColor: C.line }}>{x} of value</button>)}</div>
              <label className="mt-6 flex items-center gap-3 text-[15px]"><input type="checkbox" checked={flood} onChange={(e) => setFlood(e.target.checked)} className="h-5 w-5 accent-[#2346D8]" />Add flood cover (not included in standard home policies)</label>
            </div>
            <div className="self-end rounded-[22px] p-8 text-white" style={{ background: `linear-gradient(160deg, #13204F, ${C.navy})` }}>
              <p className="text-[13px] opacity-70">Estimated yearly premium</p>
              <AnimatePresence mode="wait"><motion.p key={yr} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 text-[72px] font-semibold leading-none tracking-[-0.04em]">${yr.toLocaleString()}</motion.p></AnimatePresence>
              <p className="mt-2 text-[14px] opacity-70">${Math.round(yr / 12)} a month · wind mitigation discounts applied after inspection</p>
              <p className="mt-6 text-[13px] opacity-60">Hurricane deductible: ${Math.round(home * [0.01, 0.02, 0.05][ded]).toLocaleString()}</p>
              <button type="button" className="mt-8 w-full rounded-full bg-white py-4 text-[15px] font-medium text-black">Get my real quote · 4 minutes</button>
            </div>
          </div>
          <div id="claims" className="mt-20 grid gap-4 md:grid-cols-3">{[["24/7 claims line", "A licensed adjuster answers. (813) 550-7720"], ["Storm crew", "Tarps and water extraction within 48 hours of landfall"], ["Licensed in Florida", "Agency licence L088214 · rated A by Demotech"]].map(([t, d]) => <div key={t} className="rounded-[20px] p-6 text-white" style={{ background: C.navy }}><p className="text-[19px] font-medium">{t}</p><p className="mt-2 text-[14px] opacity-70">{d}</p></div>)}</div>
          <p className="mt-10 flex flex-wrap justify-between gap-3 text-[12px]" style={{ color: C.mute }}><span>ShieldWise Insurance Agency · 400 N Ashley Dr, Tampa FL 33602</span><span>Concept project · Muhammad Bilal</span></p>
        </section>
      </div>
      <div className="h-6" />
      <BackPill slug={site.slug} />
    </div>
  );
}
