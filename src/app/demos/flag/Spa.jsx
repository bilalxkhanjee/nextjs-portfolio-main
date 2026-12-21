"use client";
import { useState } from "react";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/karla/400.css";
import "@fontsource/karla/500.css";
import { img } from "../../work/data/photos";
import { In, Unmask, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { sand: "#EDE3D4", shell: "#F7F1E8", ink: "#2E2620", mute: "#857668", clay: "#A8624A", sage: "#8D9A82", line: "rgba(46,38,32,.15)" };
const serif = { fontFamily: '"Instrument Serif", Georgia, serif' };

const MENU = [
  { k: "soak", t: "Mineral soak", m: 30, p: 45, d: "Magnesium pool at 102 °F, then the cold plunge if you dare." },
  { k: "sauna", t: "Cedar sauna & steam", m: 30, p: 35, d: "Eucalyptus steam room and a dry cedar sauna, towels warmed." },
  { k: "massage", t: "Desert stone massage", m: 75, p: 165, d: "Warm basalt stones and a jojoba oil we press locally." },
  { k: "facial", t: "Sun-repair facial", m: 50, p: 140, d: "For Arizona skin. Vitamin C, a cooling mask, no extractions unless you ask." },
  { k: "wrap", t: "Prickly pear body wrap", m: 45, p: 120, d: "Exfoliate, wrap, rinse in the outdoor shower under the palo verde." },
  { k: "tea", t: "Tea on the terrace", m: 20, p: 0, d: "Included with everything. Sit as long as you like." },
];

export default function Spa({ site }) {
  const [pick, setPick] = useState(["soak", "massage", "tea"]);
  const chosen = MENU.filter((x) => pick.includes(x.k));
  const mins = chosen.reduce((s, x) => s + x.m, 0);
  const price = chosen.reduce((s, x) => s + x.p, 0);
  const start = 13; // 1 pm
  const toggle = (k) => setPick(pick.includes(k) ? pick.filter((x) => x !== k) : [...pick, k]);
  let t = start * 60;
  const clock = (m) => { const h = Math.floor(m / 60), mm = m % 60; return `${h > 12 ? h - 12 : h}:${String(mm).padStart(2, "0")}`; };
  return (
    <div className="min-h-screen" style={{ background: C.sand, color: C.ink, fontFamily: '"Karla", system-ui, sans-serif' }}>
      <header className="mx-auto flex max-w-[1300px] items-center justify-between px-5 py-6 sm:px-10">
        <a href="#top" className="text-[28px] italic" style={serif}>Stillwater</a>
        <nav className="hidden gap-8 text-[14px] md:flex"><a href="#afternoon">Plan an afternoon</a><a href="#rituals">Treatments</a><a href="#house">The house</a></nav>
        <a href="#afternoon" className="rounded-full px-5 py-2.5 text-[14px]" style={{ background: C.ink, color: C.shell }}>Book</a>
      </header>

      <section id="top" className="relative mx-auto max-w-[1300px] overflow-hidden px-5 pb-24 sm:px-10">
        <div className="relative overflow-hidden rounded-t-[999px]" style={{ background: "linear-gradient(180deg,#E9B48C 0%,#E7C7A6 45%,#EDE3D4 100%)" }}>
          <motion.div initial={{ y: 80 }} animate={{ y: 0 }} transition={{ duration: 2, ease }} className="absolute left-1/2 top-[36%] h-40 w-40 -translate-x-1/2 rounded-full sm:h-56 sm:w-56" style={{ background: "#F6D9A8" }} />
          <svg viewBox="0 0 1200 300" className="relative mt-[30vh] block w-full sm:mt-[36vh]" preserveAspectRatio="none" aria-hidden="true"><path d="M0 220 L180 140 L300 190 L460 90 L640 200 L800 120 L980 210 L1200 130 L1200 300 L0 300Z" fill="#C98B67" opacity=".55" /><path d="M0 260 L220 200 L420 250 L620 180 L860 250 L1060 200 L1200 240 L1200 300 L0 300Z" fill="#A8624A" opacity=".7" /></svg>
        </div>
        <div className="mt-[-120px] grid gap-8 px-2 sm:mt-[-160px] lg:grid-cols-12">
          <In className="relative lg:col-span-8"><h1 className="text-[16vw] leading-[0.9] tracking-[-0.02em] sm:text-[110px] lg:text-[136px]" style={serif}>An afternoon <em>with nowhere</em> to be.</h1></In>
          <In d={0.1} className="relative self-end lg:col-span-4"><p className="text-[17px] leading-relaxed" style={{ color: C.mute }}>A day spa in the McDowell foothills. Twelve treatment rooms, a mineral pool, no phones past the front desk. Open daily 9 am – 8 pm.</p></In>
        </div>
      </section>

      {/* planner — signature */}
      <section id="afternoon" className="py-24" style={{ background: C.shell }}>
        <div className="mx-auto max-w-[1300px] px-5 sm:px-10">
          <In><h2 className="text-[56px] leading-none sm:text-[76px]" style={serif}>Plan your afternoon</h2></In>
          <p className="mt-4 max-w-lg text-[16px]" style={{ color: C.mute }}>Pick what you&rsquo;d like. We&rsquo;ll put it in the right order and give you the time it takes.</p>
          <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
            <ul className="grid gap-2 sm:grid-cols-2">
              {MENU.map((x) => {
                const on = pick.includes(x.k);
                return (
                  <li key={x.k}><button type="button" onClick={() => toggle(x.k)} className="h-full w-full rounded-[18px] border p-5 text-left transition" style={on ? { background: C.ink, color: C.shell, borderColor: C.ink } : { borderColor: C.line }}>
                    <span className="flex items-baseline justify-between"><span className="text-[24px]" style={serif}>{x.t}</span><span className="text-[13px] opacity-70">{x.m} min</span></span>
                    <span className="mt-2 block text-[14px] opacity-75">{x.d}</span>
                    <span className="mt-3 block text-[14px]">{x.p ? `$${x.p}` : "Included"}</span>
                  </button></li>
                );
              })}
            </ul>
            <div className="self-start rounded-[24px] p-8 lg:sticky lg:top-8" style={{ background: C.sand }}>
              <p className="text-[13px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>Your afternoon, from 1:00 pm</p>
              <ol className="mt-6">
                <AnimatePresence initial={false}>
                  {chosen.map((x) => { const s = t; t += x.m; return (
                    <motion.li key={x.k} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid grid-cols-[64px_1fr] gap-3 border-t py-3" style={{ borderColor: C.line }}>
                      <span className="text-[14px]" style={{ color: C.clay }}>{clock(s)}</span><span className="text-[20px]" style={serif}>{x.t}</span>
                    </motion.li>); })}
                </AnimatePresence>
              </ol>
              <div className="mt-6 h-2 overflow-hidden rounded-full" style={{ background: C.line }}><motion.div className="h-full rounded-full" style={{ background: C.clay }} animate={{ width: `${Math.min(100, (mins / 240) * 100)}%` }} /></div>
              <div className="mt-6 flex items-end justify-between"><p><span className="text-[48px] leading-none" style={serif}>{Math.floor(mins / 60)}h {mins % 60}m</span><span className="block text-[13px]" style={{ color: C.mute }}>finishing around {clock(start * 60 + mins)} pm</span></p><p className="text-right"><span className="text-[40px] leading-none" style={serif}>${price}</span><span className="block text-[13px]" style={{ color: C.mute }}>gratuity not included</span></p></div>
              <button type="button" disabled={!chosen.length} className="mt-8 w-full rounded-full py-4 text-[15px] disabled:opacity-40" style={{ background: C.ink, color: C.shell }}>Request this afternoon</button>
            </div>
          </div>
        </div>
      </section>

      <section id="house" className="mx-auto grid max-w-[1300px] gap-6 px-5 py-24 sm:px-10 md:grid-cols-12">
        <Unmask src={img("1544367567-0f2fcb009e0b", 1400)} alt="The mineral pool at dusk" className="aspect-[4/3] rounded-[24px] md:col-span-7" />
        <div className="flex flex-col justify-end md:col-span-5">
          <In><p className="text-[36px] leading-[1.15] sm:text-[44px]" style={serif}>&ldquo;We built it around the light. Every room faces east, so the afternoons stay cool and the stone stays warm.&rdquo;</p></In>
          <p className="mt-6 text-[14px]" style={{ color: C.mute }}>— Lena Ortiz, founder, licensed massage therapist since 2004</p>
        </div>
        <div className="grid grid-cols-3 gap-4 md:col-span-12">
          {[["12", "treatment rooms"], ["102 °F", "mineral pool"], ["No phones", "past the front desk"]].map(([n, l]) => <div key={l} className="border-t pt-4" style={{ borderColor: C.ink }}><p className="text-[34px] leading-none sm:text-[44px]" style={serif}>{n}</p><p className="mt-1 text-[14px]" style={{ color: C.mute }}>{l}</p></div>)}
        </div>
      </section>

      <section id="rituals" className="py-20" style={{ background: C.ink, color: C.shell }}>
        <div className="mx-auto grid max-w-[1300px] gap-10 px-5 sm:px-10 md:grid-cols-3">
          {[["Before you come", "Arrive 20 minutes early and use the pool first. Bring nothing — robes, sandals and lockers are here."], ["Gift cards", "Any amount, or a whole afternoon. Sent by email, never expire."], ["Find us", "10200 N Scottsdale Rd, Scottsdale AZ 85253 · (480) 948-3301 · free valet"]].map(([t, d]) => <div key={t}><p className="text-[28px]" style={serif}>{t}</p><p className="mt-3 text-[15px] leading-relaxed opacity-75">{d}</p></div>)}
        </div>
        <div className="mx-auto mt-16 flex max-w-[1300px] flex-wrap justify-between gap-4 px-5 text-[12px] opacity-60 sm:px-10"><span>© 2026 Stillwater Day Spa · Massage licence MT-22841</span><span>Concept project · Muhammad Bilal</span></div>
      </section>
      <BackPill slug={site.slug} />
    </div>
  );
}
