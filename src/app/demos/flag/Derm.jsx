"use client";
import { useState } from "react";
import "@fontsource-variable/syne";
import "@fontsource-variable/dm-sans";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { Scene3D } from "../three";
import { glass, Float } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { lav: "#CFC6EE", lav2: "#E9E4FA", ink: "#211C33", mute: "#6E6788", white: "#FFFFFF", violet: "#7A5CF0", line: "rgba(33,28,51,.12)" };
const head = { fontFamily: '"Syne Variable", system-ui, sans-serif' };

const CONCERNS = {
  "Acne scars": { t: "Microneedling with RF", s: "3 sessions, 4 weeks apart", down: "1–2 days of redness", p: "$450 / session" },
  "Sun spots": { t: "IPL photofacial", s: "2–3 sessions", down: "Spots darken, then flake off in a week", p: "$350 / session" },
  "Fine lines": { t: "Neuromodulator (Botox / Dysport)", s: "1 visit, lasts 3–4 months", down: "None", p: "from $13 / unit" },
  Redness: { t: "Vascular laser (Vbeam)", s: "2–4 sessions", down: "Mild swelling for a day", p: "$400 / session" },
  "Dull skin": { t: "HydraFacial + LED", s: "Monthly", down: "None — make-up the same day", p: "$195" },
};

export default function Derm({ site }) {
  const [k, setK] = useState("Acne scars");
  const r = CONCERNS[k];
  return (
    <div className="min-h-screen" style={{ background: "#F6F4FC", color: C.ink, fontFamily: '"DM Sans Variable", system-ui, sans-serif' }}>
      <section id="top" className="p-3 sm:p-6">
        <div className="relative h-[92svh] min-h-[640px] overflow-hidden rounded-[32px]" style={{ background: `radial-gradient(ellipse at 60% 40%, ${C.lav2}, ${C.lav} 70%)` }}>
          <Scene3D kind="glass" colors={["#B9A7F5", "#F2C9E8"]} className="pointer-events-none absolute inset-0" />
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none" aria-hidden="true"><motion.path d="M1250 60 C 900 120, 980 380, 720 420 S 380 300, 520 600 S 900 760, 760 860" fill="none" stroke="#B48CF2" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, ease }} opacity=".7" /></svg>
          <header className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-8">
            <a href="#top" className="flex items-center gap-2 text-[18px] font-bold" style={head}>✧ Lumière</a>
            <nav className="hidden gap-1 rounded-full bg-white/80 px-2 py-1.5 text-[14px] font-medium md:flex">{[["Treatments", "#finder"], ["Doctors", "#doctors"], ["Prices", "#finder"], ["Visit", "#visit"]].map(([t, h]) => <a key={t} href={h} className="rounded-full px-4 py-1.5 hover:bg-[#F1EDFB]">{t}</a>)}</nav>
            <a href="#visit" className="rounded-full px-5 py-2.5 text-[14px] font-medium" style={glass(false)}>+ Book a consult</a>
          </header>
          <div className="absolute bottom-0 left-0 z-10 p-5 sm:p-10">
            <In><h1 className="text-[15vw] font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-white sm:text-[110px] lg:text-[128px]" style={head}>Skin, <br /><span className="inline-flex items-center gap-4"><span className="hidden h-[0.8em] w-[0.8em] place-items-center rounded-full bg-white text-[0.35em] text-[#211C33] sm:grid">↓</span><em className="not-italic">seen to</em></span></h1></In>
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/50 pt-4 text-[14px] text-white">
              <span className="flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[13px] font-semibold" style={{ color: C.ink }}>★★★★★ 4.9</span>
              <span>Board-certified dermatologists · Brickell, Miami</span>
            </div>
          </div>
          <nav className="absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 space-y-2 text-right text-[15px] lg:block" style={{ color: C.ink }}>{["Medical", "Cosmetic", "Laser", "Skin checks", "Results", "Contact"].map((x, i) => <p key={x} style={{ opacity: i ? 0.85 : 0.5 }}>{x}</p>)}</nav>
          <Float d={0.8} amp={6} className="absolute bottom-6 right-6 z-10 hidden w-[260px] md:block"><div className="overflow-hidden rounded-[22px] p-2" style={glass(false)}><div className="relative aspect-[16/10] overflow-hidden rounded-[16px]"><img src={img("1608068811588-3a67006b7489", 700)} alt="Dr. Reyes during a skin check" className="h-full w-full object-cover" /><span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-black">▶</span></div><p className="px-2 py-2 text-[13px]">What happens in a first consult · 1:40</p></div></Float>
        </div>
      </section>

      {/* finder — signature */}
      <section id="finder" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8">
        <In><h2 className="text-[44px] font-bold uppercase leading-none tracking-[-0.02em] sm:text-[64px]" style={head}>What would you like to change?</h2></In>
        <div className="mt-10 flex flex-wrap gap-2">{Object.keys(CONCERNS).map((x) => <button key={x} type="button" onClick={() => setK(x)} className="rounded-full px-5 py-2.5 text-[15px] font-medium transition" style={k === x ? { background: C.violet, color: C.white } : { background: C.white }}>{x}</button>)}</div>
        <AnimatePresence mode="wait">
          <motion.div key={k} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} className="mt-8 grid gap-px overflow-hidden rounded-[24px] md:grid-cols-4" style={{ background: C.line }}>
            {[["We'd usually suggest", r.t], ["How many", r.s], ["Downtime", r.down], ["Price", r.p]].map(([l, v], i) => <div key={l} className="p-6" style={{ background: i ? C.white : C.lav2 }}><p className="text-[13px]" style={{ color: C.mute }}>{l}</p><p className="mt-2 text-[22px] font-bold leading-tight" style={head}>{v}</p></div>)}
          </motion.div>
        </AnimatePresence>
        <p className="mt-4 text-[14px]" style={{ color: C.mute }}>A starting point, not a diagnosis. Every plan begins with a $150 consult with a dermatologist, credited to your first treatment.</p>
      </section>

      <section id="doctors" className="py-20" style={{ background: C.ink, color: C.white }}>
        <div className="mx-auto grid max-w-[1240px] gap-6 px-5 sm:px-8 md:grid-cols-3">
          {[["Dr. Camila Reyes, MD", "Founder · FAAD", "Medical & cosmetic dermatology, 16 years"], ["Dr. Jonah Weiss, MD", "Mohs surgeon", "Skin cancer surgery and scar revision"], ["Nadia Haddad, PA-C", "Laser lead", "IPL, Vbeam and resurfacing"]].map(([n, r2, d], i) => <In key={n} d={i * 0.06}><div className="rounded-[24px] p-6" style={{ background: "rgba(255,255,255,.06)" }}><p className="text-[24px] font-bold" style={head}>{n}</p><p className="mt-1 text-[14px]" style={{ color: "#B9A7F5" }}>{r2}</p><p className="mt-5 text-[15px] opacity-75">{d}</p></div></In>)}
        </div>
      </section>

      <section id="visit" className="mx-auto grid max-w-[1240px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-2">
        <div><h2 className="text-[44px] font-bold uppercase leading-none sm:text-[60px]" style={head}>Book a consult</h2><p className="mt-5 text-[17px]">1200 Brickell Ave, Suite 310, Miami FL 33131<br />Mon–Fri 8–6 · Sat 9–1 · (305) 372-4410</p><p className="mt-3 text-[15px]" style={{ color: C.mute }}>Annual skin checks are billed to insurance. Cosmetic treatments are self-pay, with 0% plans over 6 months.</p></div>
        <form onSubmit={(e) => e.preventDefault()} className="grid gap-3 rounded-[24px] p-6 sm:p-8" style={{ background: C.white }}>
          {["Name", "Phone", "What brings you in?"].map((l) => <input key={l} placeholder={l} className="rounded-[14px] border px-4 py-3.5 text-[16px] outline-none focus:border-[#7A5CF0]" style={{ borderColor: C.line }} />)}
          <button className="mt-2 rounded-full py-4 text-[15px] font-semibold text-white" style={{ background: C.violet }}>Request a time</button>
        </form>
      </section>
      <footer className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-5 pb-10 text-[13px] sm:px-8" style={{ color: C.mute }}><span>Lumière Dermatology PA · HIPAA privacy notice</span><span>Concept project · Muhammad Bilal</span></footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
