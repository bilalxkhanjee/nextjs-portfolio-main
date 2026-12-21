"use client";
import { useState } from "react";
import "@fontsource-variable/archivo";
import "@fontsource/libre-baskerville/400-italic.css";
import { img } from "../../work/data/photos";
import { In, Unmask, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { sky: "#E4EBF0", white: "#FFFFFF", slate: "#25303B", mute: "#66717C", copper: "#B8683A", line: "rgba(37,48,59,.14)" };
const italic = { fontFamily: '"Libre Baskerville", Georgia, serif', fontStyle: "italic" };

const MATS = [
  { k: "arch", t: "Architectural shingle", per: 5.4, life: "25–30 yrs", col: "#4A4F55", stripe: "#3C4046", warranty: "GAF System Plus, 50-yr material" },
  { k: "metal", t: "Standing-seam metal", per: 11.8, life: "40–60 yrs", col: "#5D6E78", stripe: "#7F919B", warranty: "Kynar finish, 35-yr paint" },
  { k: "tile", t: "Concrete tile", per: 9.6, life: "50+ yrs", col: "#9A5A3A", stripe: "#7E4529", warranty: "Lifetime material" },
];

export default function Roofing({ site }) {
  const [mat, setMat] = useState(0);
  const [sq, setSq] = useState(2200);
  const [storm, setStorm] = useState(false);
  const m = MATS[mat];
  const roofArea = Math.round(sq * 1.25);
  const low = Math.round((roofArea * m.per * 0.92) / 100) * 100, high = Math.round((roofArea * m.per * 1.12) / 100) * 100;
  return (
    <div className="min-h-screen" style={{ background: C.white, color: C.slate, fontFamily: '"Archivo Variable", system-ui, sans-serif' }}>
      <header className="border-b" style={{ borderColor: C.line }}>
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2 text-[20px] font-extrabold tracking-tight"><svg width="28" height="22" viewBox="0 0 28 22" aria-hidden="true"><path d="M2 20 L14 4 L26 20" fill="none" stroke={C.copper} strokeWidth="3.5" strokeLinejoin="round" /></svg>Summit Roofing</a>
          <nav className="hidden gap-7 text-[14px] font-medium md:flex"><a href="#estimate">Estimate</a><a href="#storm">Storm damage</a><a href="#process">How it goes</a></nav>
          <a href="tel:+16153823100" className="text-[14px] font-bold">(615) 382-3100</a>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden" style={{ background: C.sky }}>
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div>
            <In><p className="text-[14px] font-semibold" style={{ color: C.copper }}>Nashville roofers since 1998 · family owned</p></In>
            <In d={0.06}><h1 className="mt-4 text-[13vw] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-[76px] lg:text-[88px]">A new roof, <span className="font-normal" style={italic}>without</span> the circus.</h1></In>
            <In d={0.12}><p className="mt-6 max-w-lg text-[18px] leading-relaxed" style={{ color: C.mute }}>Most roofs we replace take one day. We put a magnet sweep over your lawn twice, we photograph every layer, and the person who quotes you is the person who shows up.</p></In>
            <In d={0.18} className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium"><span>TN contractor licence #54871</span><span>GAF Master Elite</span><span>BBB A+</span></In>
          </div>
          <House m={m} />
        </div>
      </section>

      {/* estimator — signature */}
      <section id="estimate" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8">
        <In><h2 className="text-[48px] font-extrabold leading-none tracking-[-0.03em] sm:text-[64px]">Ballpark your roof <span className="font-normal" style={italic}>in 20 seconds</span></h2></In>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-[14px] font-semibold">Material</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">{MATS.map((x, i) => <button key={x.k} type="button" onClick={() => setMat(i)} className="rounded-[10px] border-2 p-4 text-left" style={mat === i ? { borderColor: C.slate, background: C.sky } : { borderColor: C.line }}><span className="mb-3 block h-6 rounded-[4px]" style={{ background: `repeating-linear-gradient(90deg, ${x.col} 0 18px, ${x.stripe} 18px 20px)` }} /><span className="block text-[15px] font-semibold">{x.t}</span><span className="text-[13px]" style={{ color: C.mute }}>lasts {x.life}</span></button>)}</div>
            <label className="mt-8 block text-[14px] font-semibold">Home size: {sq.toLocaleString()} sq ft<input type="range" min={1000} max={5000} step={100} value={sq} onChange={(e) => setSq(+e.target.value)} className="mt-3 w-full accent-[#25303B]" /></label>
            <label className="mt-6 flex cursor-pointer items-center gap-3 text-[15px]"><input type="checkbox" checked={storm} onChange={(e) => setStorm(e.target.checked)} className="h-5 w-5 accent-[#B8683A]" />There was hail or wind damage this year</label>
          </div>
          <div className="rounded-[16px] p-8" style={{ background: C.slate, color: C.white }}>
            <p className="text-[13px] opacity-70">Estimated, installed, tear-off included</p>
            <AnimatePresence mode="wait"><motion.p key={low + "-" + high} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 text-[52px] font-extrabold leading-none tracking-[-0.03em] sm:text-[60px]">${low.toLocaleString()}–${high.toLocaleString()}</motion.p></AnimatePresence>
            <p className="mt-3 text-[14px] opacity-70">About {roofArea.toLocaleString()} sq ft of roof · {m.warranty}</p>
            {storm && <p className="mt-5 rounded-[8px] px-4 py-3 text-[14px]" style={{ background: C.copper }}>Hail damage is often covered by homeowner&rsquo;s insurance. We&rsquo;ll inspect free and meet your adjuster on site.</p>}
            <button type="button" className="mt-8 w-full rounded-[8px] py-4 text-[15px] font-bold" style={{ background: C.white, color: C.slate }}>Book a free inspection</button>
            <p className="mt-3 text-center text-[12px] opacity-60">A real quote needs a ladder. This gets you in the right range.</p>
          </div>
        </div>
      </section>

      <section id="storm" className="py-20" style={{ background: C.sky }}>
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Unmask src={img("1505843513577-22bb7d21e455", 1400)} alt="A Summit roof in Belle Meade" className="aspect-[4/3] rounded-[16px]" />
          <div>
            <In><h2 className="text-[44px] font-extrabold leading-none tracking-[-0.03em] sm:text-[56px]">After a storm, check from the ground</h2></In>
            <ul className="mt-8">{["Shingle granules piling up at the bottom of the downspouts", "Dents on gutters, vents or the AC unit", "Missing or lifted shingles, especially on the ridge", "Water marks on the ceiling of the top floor", "Don't climb up. That's our job, and it's free."].map((x, i) => <li key={x} className="grid grid-cols-[32px_1fr] border-t py-4 text-[16px]" style={{ borderColor: C.line }}><span className="font-bold" style={{ color: C.copper }}>{i + 1}</span>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8">
        <div className="grid gap-px md:grid-cols-4" style={{ background: C.line }}>
          {[["Inspect", "45 minutes on the roof, photos sent to your phone the same day."], ["Quote", "Line by line, in writing, within 48 hours. Valid for 60 days."], ["Install", "Usually one day. Tarps on the landscaping, magnet sweep twice."], ["Check", "We come back after the first big rain. Workmanship warranty: 10 years."]].map(([t, d], i) => <In key={t} d={i * 0.05}><div className="h-full p-6" style={{ background: C.white }}><p className="text-[13px] font-bold" style={{ color: C.copper }}>Step {i + 1}</p><p className="mt-3 text-[28px] font-extrabold tracking-tight">{t}</p><p className="mt-2 text-[15px] leading-relaxed" style={{ color: C.mute }}>{d}</p></div></In>)}
        </div>
        <blockquote className="mt-16 max-w-3xl text-[30px] leading-snug sm:text-[38px]" style={italic}>&ldquo;They found the leak two other roofers missed, fixed it for $380 and told me I had ten more years on the roof.&rdquo;<span className="mt-4 block text-[14px] not-italic" style={{ fontFamily: "Archivo Variable", color: C.mute }}>Denise W., Sylvan Park · Google review</span></blockquote>
      </section>
      <footer className="py-8 text-[13px]" style={{ background: C.slate, color: "rgba(255,255,255,.7)" }}>
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-5 sm:px-8"><span>Summit Roofing Co. · 4100 Charlotte Ave, Nashville TN 37209</span><span>Concept project · Muhammad Bilal</span></div>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}

function House({ m }) {
  return (
    <svg viewBox="0 0 480 360" className="w-full" role="img" aria-label={`House with a ${m.t.toLowerCase()} roof`}>
      <circle cx="400" cy="70" r="34" fill="#F4D58D" />
      <rect x="80" y="170" width="320" height="160" fill="#F7F4EE" stroke={C.slate} strokeWidth="2" />
      <motion.path d="M50 180 L240 50 L430 180 Z" animate={{ fill: m.col }} transition={{ duration: 0.6 }} stroke={C.slate} strokeWidth="2" />
      {Array.from({ length: 8 }).map((_, i) => <motion.line key={i} x1={70 + i * 20} y1={180 - i * 14 + 0} x2={410 - i * 20} y2={180 - i * 14} animate={{ stroke: m.stripe }} strokeWidth={m.k === "metal" ? 0 : 1.5} />)}
      {m.k === "metal" && Array.from({ length: 18 }).map((_, i) => { const x = 70 + i * 20; const top = 180 - Math.max(0, 130 - Math.abs(x - 240) * (130 / 190)); return <line key={i} x1={x} y1="180" x2={x} y2={top} stroke={m.stripe} strokeWidth="2" />; })}
      <rect x="300" y="70" width="32" height="60" fill="#B8683A" stroke={C.slate} strokeWidth="2" />
      <rect x="215" y="250" width="50" height="80" fill={C.slate} />
      {[[120, 210], [330, 210]].map(([x, y]) => <rect key={x} x={x} y={y} width="50" height="44" fill="#CFE0EA" stroke={C.slate} strokeWidth="2" />)}
      <rect x="30" y="330" width="420" height="10" fill="#9DB28A" />
    </svg>
  );
}
