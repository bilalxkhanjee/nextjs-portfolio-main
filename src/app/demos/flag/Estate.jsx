"use client";
import { useState } from "react";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/work-sans/400.css";
import "@fontsource/work-sans/500.css";
import { img } from "../../work/data/photos";
import { In, Unmask, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { ivory: "#F4F1EA", ink: "#141311", mute: "#7C776D", line: "rgba(20,19,17,.15)", bronze: "#8B6B43" };
const serif = { fontFamily: '"Bodoni Moda", Didot, serif' };

const HOMES = [
  { a: "1247 Stradella Road", n: "Bel Air", p: "$14,950,000", s: "Just listed", d: "6 bd · 8 ba · 9,400 sq ft", arch: "Paul R. Williams, 1952 · restored 2023", img: "1613490493576-7fde63acd811" },
  { a: "2818 Westridge Road", n: "Brentwood", p: "$8,250,000", s: "Open Sun 2–5", d: "5 bd · 6 ba · 6,100 sq ft", arch: "Mid-century post-and-beam, 1961", img: "1505843513577-22bb7d21e455" },
  { a: "440 Adelaide Drive", n: "Santa Monica", p: "$11,400,000", s: "In escrow", d: "5 bd · 5 ba · 5,800 sq ft", arch: "Spanish Colonial Revival, 1928", img: "1706808849780-7a04fbac83ef" },
  { a: "7944 Mulholland Terrace", n: "Hollywood Hills", p: "$6,795,000", s: "Price improved", d: "4 bd · 5 ba · 4,300 sq ft", arch: "Glass and steel, 2019, city views", img: "1724582586529-62622e50c0b3" },
];
const MARKET = {
  "Bel Air": { med: "$9.8M", dom: "64", chg: "+4.1%", pts: [52, 55, 54, 58, 61, 60, 63, 66, 64, 68, 71, 72] },
  Brentwood: { med: "$5.2M", dom: "38", chg: "+2.6%", pts: [40, 42, 41, 44, 43, 46, 47, 46, 49, 50, 49, 52] },
  "Santa Monica": { med: "$4.1M", dom: "45", chg: "−1.2%", pts: [60, 59, 61, 58, 57, 58, 56, 55, 57, 55, 54, 54] },
  "Hollywood Hills": { med: "$3.6M", dom: "52", chg: "+0.8%", pts: [44, 43, 45, 46, 44, 45, 47, 46, 45, 47, 46, 47] },
};

export default function Estate({ site }) {
  const [hood, setHood] = useState("Bel Air");
  const m = MARKET[hood];
  const max = Math.max(...m.pts), min = Math.min(...m.pts);
  const path = m.pts.map((v, i) => `${i ? "L" : "M"}${(i / 11) * 600} ${150 - ((v - min) / (max - min || 1)) * 120}`).join(" ");
  return (
    <div className="min-h-screen" style={{ background: C.ivory, color: C.ink, fontFamily: '"Work Sans", system-ui, sans-serif' }}>
      <header className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-6 sm:px-10">
        <a href="#top" className="text-[22px] tracking-[0.18em]" style={serif}>HAVEN</a>
        <nav className="hidden gap-8 text-[13px] uppercase tracking-[0.15em] md:flex"><a href="#homes">Homes</a><a href="#market">Market</a><a href="#agents">Agents</a></nav>
        <a href="#contact" className="text-[13px] uppercase tracking-[0.15em]">(310) 278-4100</a>
      </header>

      <section id="top" className="mx-auto max-w-[1360px] px-5 pb-20 sm:px-10">
        <div className="grid items-end gap-6 border-t pt-8 lg:grid-cols-12" style={{ borderColor: C.ink }}>
          <p className="text-[12px] uppercase tracking-[0.2em] lg:col-span-2" style={{ color: C.mute }}>Issue 14<br />Winter 2026</p>
          <In className="lg:col-span-10"><h1 className="text-[14vw] leading-[0.88] tracking-[-0.02em] sm:text-[112px] lg:text-[148px]" style={serif}>Houses with <em>a past,</em> on the Westside.</h1></In>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="relative lg:col-span-8">
            <Unmask src={img(HOMES[0].img, 2000)} alt={HOMES[0].a} className="aspect-[16/10]" />
            <p className="mt-3 text-[13px]" style={{ color: C.mute }}>{HOMES[0].a}, {HOMES[0].n}. {HOMES[0].arch}.</p>
          </div>
          <div className="flex flex-col justify-between lg:col-span-4">
            <In d={0.2}><p className="text-[17px] leading-relaxed">We are a small brokerage of seven agents. We sell around thirty houses a year, most of them older than we are, and we write about every one as if it were the only one.</p></In>
            <In d={0.3} className="mt-8 border-t pt-6" ><div className="border-t-0" style={{ borderColor: C.line }}><p className="text-[12px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>This season</p><p className="mt-2 text-[44px] leading-none" style={serif}>$186M</p><p className="mt-1 text-[13px]" style={{ color: C.mute }}>sold in 2026, 31 homes, average 41 days on market</p></div></In>
          </div>
        </div>
      </section>

      {/* listings */}
      <section id="homes" className="border-t" style={{ borderColor: C.ink }}>
        <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-10">
          <div className="flex items-end justify-between"><In><h2 className="text-[56px] leading-none sm:text-[80px]" style={serif}>On the market</h2></In><p className="hidden text-[13px] sm:block" style={{ color: C.mute }}>4 homes · updated today</p></div>
          <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {HOMES.map((h, i) => (
              <In key={h.a} d={(i % 2) * 0.1} className={i % 2 ? "md:mt-24" : ""}>
                <a href="#contact" className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden"><img src={img(h.img, 1200)} alt={h.a} className="h-full w-full object-cover transition duration-[1.4s] group-hover:scale-[1.04]" /><span className="absolute left-4 top-4 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em]" style={{ background: C.ivory }}>{h.s}</span></div>
                  <div className="mt-5 grid grid-cols-[1fr_auto] gap-4 border-b pb-5" style={{ borderColor: C.line }}>
                    <div><p className="text-[12px] uppercase tracking-[0.2em]" style={{ color: C.bronze }}>{h.n}</p><p className="mt-2 text-[30px] leading-tight" style={serif}>{h.a}</p><p className="mt-2 text-[14px]" style={{ color: C.mute }}>{h.d}</p><p className="mt-1 text-[14px] italic" style={{ ...serif, color: C.mute }}>{h.arch}</p></div>
                    <p className="text-[18px]" style={serif}>{h.p}</p>
                  </div>
                </a>
              </In>
            ))}
          </div>
        </div>
      </section>

      {/* market — signature */}
      <section id="market" className="py-24" style={{ background: C.ink, color: C.ivory }}>
        <div className="mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[12px] uppercase tracking-[0.2em] opacity-60">Market index · Dec 2026</p>
            <h2 className="mt-4 text-[48px] leading-none sm:text-[64px]" style={serif}>What houses are really selling for</h2>
            <div className="mt-8 flex flex-wrap gap-2">{Object.keys(MARKET).map((k) => <button key={k} type="button" onClick={() => setHood(k)} className="border px-4 py-2 text-[13px] transition" style={hood === k ? { background: C.ivory, color: C.ink, borderColor: C.ivory } : { borderColor: "rgba(244,241,234,.25)" }}>{k}</button>)}</div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="grid grid-cols-3 gap-6 border-b pb-8" style={{ borderColor: "rgba(244,241,234,.2)" }}>
              {[["Median sale", m.med], ["Days on market", m.dom], ["12 months", m.chg]].map(([l, v]) => <div key={l}><p className="text-[12px] opacity-60">{l}</p><AnimatePresence mode="wait"><motion.p key={hood + l} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 text-[36px] leading-none sm:text-[48px]" style={serif}>{v}</motion.p></AnimatePresence></div>)}
            </div>
            <svg viewBox="0 0 600 160" className="mt-8 w-full" aria-label={`Price trend in ${hood}`}>
              {[30, 70, 110, 150].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="rgba(244,241,234,.1)" />)}
              <motion.path key={hood} d={path} fill="none" stroke={C.bronze} strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease }} />
            </svg>
            <div className="mt-2 flex justify-between text-[11px] opacity-50"><span>Jan</span><span>Jun</span><span>Dec</span></div>
            <p className="mt-6 text-[13px] opacity-60">Single-family sales over $2M, from MLS closed data. We send the full report to anyone who asks, buying or not.</p>
          </div>
        </div>
      </section>

      {/* agents */}
      <section id="agents" className="mx-auto max-w-[1360px] px-5 py-24 sm:px-10">
        <In><h2 className="text-[56px] leading-none sm:text-[80px]" style={serif}>Agents</h2></In>
        <div className="mt-12 grid gap-px sm:grid-cols-2 lg:grid-cols-4" style={{ background: C.line }}>
          {[["Claire Duval", "Founder", "01893422", "Bel Air, Holmby Hills"], ["Marcus Bell", "Partner", "01977563", "Brentwood, Pacific Palisades"], ["Yuki Tanaka", "Agent", "02104118", "Santa Monica, Venice"], ["Daniel Ochoa", "Agent", "02231905", "Hollywood Hills, Los Feliz"]].map(([n, r, dre, area]) => (
            <div key={n} className="p-6" style={{ background: C.ivory }}>
              <p className="text-[26px]" style={serif}>{n}</p>
              <p className="mt-1 text-[13px]" style={{ color: C.bronze }}>{r}</p>
              <p className="mt-6 text-[14px]" style={{ color: C.mute }}>{area}</p>
              <p className="mt-1 text-[12px]" style={{ color: C.mute }}>DRE #{dre}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="border-t" style={{ borderColor: C.ink }}>
        <div className="mx-auto grid max-w-[1360px] gap-12 px-5 py-20 sm:px-10 lg:grid-cols-2">
          <In><h2 className="text-[48px] leading-[0.95] sm:text-[72px]" style={serif}>Thinking of <em>selling?</em> We&rsquo;ll tell you what it&rsquo;s worth, honestly.</h2></In>
          <form onSubmit={(e) => e.preventDefault()} className="grid content-end gap-6">
            {["Your name", "Address of the property", "Email or phone"].map((l) => <label key={l} className="text-[12px] uppercase tracking-[0.18em]" style={{ color: C.mute }}>{l}<input className="mt-2 w-full border-b bg-transparent py-2 text-[18px] normal-case tracking-normal outline-none" style={{ borderColor: C.ink, color: C.ink }} /></label>)}
            <button className="mt-2 justify-self-start px-8 py-4 text-[13px] uppercase tracking-[0.18em]" style={{ background: C.ink, color: C.ivory }}>Request a valuation</button>
          </form>
        </div>
        <div className="mx-auto flex max-w-[1360px] flex-wrap justify-between gap-4 px-5 pb-10 text-[12px] sm:px-10" style={{ color: C.mute }}>
          <span>Haven Estates · 9440 Santa Monica Blvd, Beverly Hills CA 90210 · DRE #02018834 · Equal housing opportunity</span>
          <span>Concept project · Muhammad Bilal</span>
        </div>
      </section>
      <BackPill slug={site.slug} />
    </div>
  );
}
