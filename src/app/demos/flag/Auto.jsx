"use client";
import { useState } from "react";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { LightBeam, glass } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { bg: "#0C0C0D", ink: "#F1F1EE", mute: "rgba(241,241,238,.55)", amber: "#FFB21A", red: "#FF4B3A", line: "rgba(241,241,238,.12)" };
const cond = { fontFamily: '"Barlow Condensed", Impact, sans-serif', textTransform: "uppercase", fontWeight: 700 };

const LIGHTS = [
  { k: "engine", n: "Check engine", c: C.amber, u: "Soon", d: "Usually a sensor, loose fuel cap or misfire. If it's flashing, pull over — that's a misfire that can wreck the catalytic converter.", p: "$49 diagnostic, credited to the repair", path: "M6 10h4V7h6v3h3l2 3v5h-2v2h-4v-2H10v2H6v-2H4v-6Z" },
  { k: "oil", n: "Oil pressure", c: C.red, u: "Stop now", d: "Turn the engine off. Low oil pressure can destroy an engine in minutes. Check the level; if it's fine, tow it in.", p: "Tow within 10 miles free for customers", path: "M3 12l4-2h6l3-3 5 4-6 5H7Z" },
  { k: "battery", n: "Battery / charging", c: C.red, u: "Today", d: "The alternator likely isn't charging. You have maybe 30–60 minutes of driving. Turn off the AC and radio and come straight here.", p: "Alternator from $380 fitted", path: "M4 8h16v10H4Z M7 6h3v2H7Z M14 6h3v2h-3Z" },
  { k: "tpms", n: "Tyre pressure", c: C.amber, u: "This week", d: "One tyre is 25% under. Check all four, including for nails. Cold mornings in Michigan set this off a lot.", p: "Free pressure check, no appointment", path: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4v5m0 2v1" },
  { k: "abs", n: "ABS", c: C.amber, u: "Soon", d: "Your normal brakes still work, but anti-lock is off. Usually a wheel speed sensor. Don't put it off before winter.", p: "Sensor from $165 fitted", path: "M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z M4 12a8 8 0 0 1 2-5 M20 12a8 8 0 0 0-2-5" },
];

export default function Auto({ site }) {
  const [k, setK] = useState(0);
  const L = LIGHTS[k];
  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.ink, fontFamily: '"Barlow", system-ui, sans-serif' }}>
      <header className="relative z-20 mx-auto flex h-20 max-w-[1300px] items-center justify-between px-5 sm:px-10">
        <a href="#top" className="text-[30px] leading-none" style={cond}>Torque<span style={{ color: C.amber }}>.</span></a>
        <nav className="hidden gap-8 text-[15px] md:flex" style={{ color: C.mute }}><a href="#lights">Warning lights</a><a href="#prices">Prices</a><a href="#shop">The shop</a></nav>
        <a href="tel:+13138229410" className="rounded-full px-5 py-2.5 text-[15px] font-medium" style={glass(true)}>(313) 822-9410</a>
      </header>
      <section id="top" className="relative -mt-20 overflow-hidden pb-24 pt-40 text-center">
        <LightBeam color="#FF9A1A" />
        <div className="relative mx-auto max-w-[1000px] px-5">
          <In><p className="text-[14px] uppercase tracking-[0.3em]" style={{ color: C.amber }}>Independent garage · Corktown, Detroit · since 1987</p></In>
          <In d={0.08}><h1 className="mt-5 text-[18vw] leading-[0.82] sm:text-[120px] lg:text-[150px]" style={cond}>We show you<br />the old part.</h1></In>
          <In d={0.14}><p className="mx-auto mt-6 max-w-[540px] text-[18px]" style={{ color: C.mute }}>ASE-certified mechanics, every make. Photos of everything we find, sent to your phone, and a price you approve before we touch a bolt.</p></In>
        </div>
      </section>

      {/* warning lights — signature */}
      <section id="lights" className="mx-auto max-w-[1300px] px-5 pb-24 sm:px-10">
        <div className="rounded-[28px] border p-6 sm:p-10" style={{ borderColor: C.line, background: "radial-gradient(ellipse at 50% 0%, #1A1A1C, #0C0C0D 70%)" }}>
          <In><h2 className="text-[48px] leading-none sm:text-[72px]" style={cond}>Which light is on?</h2></In>
          <div className="mt-8 flex flex-wrap gap-3">
            {LIGHTS.map((x, i) => (
              <button key={x.k} type="button" onClick={() => setK(i)} aria-label={x.n} className="grid h-20 w-20 place-items-center rounded-[18px] border transition" style={k === i ? { borderColor: x.c, background: x.c + "1F", boxShadow: `0 0 30px ${x.c}55` } : { borderColor: C.line }}>
                <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke={k === i ? x.c : "rgba(241,241,238,.4)"} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d={x.path} /></svg>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className="mt-10 grid gap-8 md:grid-cols-[1fr_1.4fr]">
              <div><p className="text-[40px] leading-none sm:text-[56px]" style={cond}>{L.n}</p><span className="mt-4 inline-block rounded-full px-4 py-1.5 text-[14px] font-medium" style={{ background: L.c, color: C.bg }}>{L.u}</span></div>
              <div><p className="text-[18px] leading-relaxed">{L.d}</p><p className="mt-4 text-[15px]" style={{ color: C.amber }}>{L.p}</p><a href="#shop" className="mt-6 inline-block rounded-full px-6 py-3 text-[15px] font-medium" style={{ background: C.ink, color: C.bg }}>Book a check</a></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section id="prices" className="mx-auto grid max-w-[1300px] gap-10 px-5 pb-24 sm:px-10 lg:grid-cols-2">
        <In><h2 className="text-[48px] leading-none sm:text-[72px]" style={cond}>Prices, before you ask</h2></In>
        <ul>{[["Oil change, full synthetic", "$69"], ["Front brake pads & rotors", "from $289"], ["Winter tyre swap & balance", "$80"], ["State-ready inspection", "$45"], ["Labour rate", "$118 / hr"]].map(([t, p]) => <li key={t} className="flex justify-between border-t py-4 text-[18px]" style={{ borderColor: C.line }}><span>{t}</span><span style={{ ...cond, fontSize: 24 }}>{p}</span></li>)}</ul>
      </section>

      <section id="shop" className="relative overflow-hidden">
        <img src={img("1485291571150-772bcfc10da5", 2000)} alt="Inside the Torque workshop" className="h-[60vh] w-full object-cover opacity-50" />
        <div className="absolute inset-x-5 bottom-6 mx-auto flex max-w-[1300px] flex-wrap justify-between gap-4 rounded-[22px] p-6 sm:inset-x-10" style={glass(true)}>
          <p className="text-[18px]">2051 Michigan Ave, Detroit MI 48216<br /><span style={{ color: C.mute }}>Mon–Fri 7:30–6 · Sat 8–1 · free loaner bikes</span></p>
          <p className="text-[14px]" style={{ color: C.mute }}>Torque Auto LLC · ASE Blue Seal shop<br />Concept project · Muhammad Bilal</p>
        </div>
      </section>
      <BackPill slug={site.slug} dark />
    </div>
  );
}
