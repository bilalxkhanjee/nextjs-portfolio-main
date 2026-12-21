"use client";
import { useState } from "react";
import "@fontsource-variable/inter-tight";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { DepthHero, glass, Float } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { blue: "#1F5FD6", ink: "#111318", mute: "#6B7080", bg: "#F4F5F7", white: "#FFFFFF", line: "rgba(17,19,24,.1)" };

const GOALS = {
  "Lose fat": { w: "12 weeks", s: "3 strength + 2 zone-2 runs", p: "AED 1,450 / month", d: "Strength keeps your muscle while you diet; the runs are slow on purpose. Macros, not meal plans." },
  "Get strong": { w: "16 weeks", s: "4 barbell sessions", p: "AED 1,650 / month", d: "Squat, bench, deadlift and press, built up in 4-week blocks with a test week at the end of each." },
  "Run a 10K": { w: "10 weeks", s: "3 runs + 2 strength", p: "AED 1,200 / month", d: "From your first steady 5K to a 10K race. Early mornings on the Kite Beach track before the heat." },
  "Move without pain": { w: "8 weeks", s: "2 mobility + 2 strength", p: "AED 1,350 / month", d: "For desk backs and old knees. We work with your physio if you have one." },
};

export default function Coach({ site }) {
  const [g, setG] = useState("Get strong");
  const G = GOALS[g];
  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.ink, fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}>
      <section className="p-3 sm:p-5">
        <div className="relative overflow-hidden rounded-[26px]">
          <DepthHero id="top" src={img("1605296867304-46d5465a13f1", 2200)} mask="radial-gradient(ellipse 22% 55% at 55% 55%, black 60%, transparent 72%)" className="h-[88svh] min-h-[600px]" textClass="top-[12%] px-4" overlay="linear-gradient(180deg, rgba(31,95,214,.45), rgba(31,95,214,.15) 50%, rgba(17,19,24,.5))">
            <h1 className="whitespace-nowrap text-[15.5vw] font-medium uppercase leading-[0.85] tracking-[-0.05em] text-white">Move faster</h1>
          </DepthHero>
          <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 text-[13px] text-white sm:px-8"><span className="hidden sm:inline">Coach & schedule</span><a href="#top" className="text-[18px] font-semibold tracking-tight">✣ COACH RIO</a><a href="#plans" className="underline underline-offset-4">Let&rsquo;s talk</a></header>
          <p className="absolute bottom-8 left-5 z-20 text-[40px] font-medium uppercase leading-[0.9] tracking-[-0.03em] text-white/80 sm:left-8 sm:text-[64px]">Train hard,<br />recover harder</p>
          <Float d={0.6} amp={8} className="absolute bottom-8 right-5 z-20 hidden w-[230px] sm:block"><div className="rounded-[20px] p-4 text-white" style={glass(true)}><p className="text-[40px] font-semibold leading-none">1,240</p><p className="mt-1 text-[13px] opacity-85">clients coached since 2017</p><div className="mt-3 flex -space-x-2">{[1, 2, 3, 4].map((i) => <span key={i} className="h-7 w-7 rounded-full border-2 border-white" style={{ background: ["#F2B69B", "#9AB8F2", "#C6F432", "#F2D27A"][i - 1] }} />)}</div></div></Float>
          <Float d={0.8} amp={6} className="absolute right-[26%] top-[46%] z-20 hidden w-[220px] lg:block"><div className="rounded-[18px] p-3 text-[12px] text-white" style={glass(true)}><p className="font-semibold">This week: deload</p><p className="opacity-80">Sets −30%, sleep +1 h. Trust it.</p></div></Float>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-24 sm:px-8 md:grid-cols-[auto_1fr]">
        <div className="grid h-40 w-40 place-items-center rounded-full text-center" style={{ background: C.white }}><p><span className="block text-[34px] font-semibold">100%</span><span className="text-[12px]" style={{ color: C.mute }}>programs written<br />for one person</span></p></div>
        <In><p className="text-[30px] font-medium leading-tight tracking-[-0.03em] sm:text-[44px]"><span style={{ color: "#B5B8C2" }}>Rio Mendes. Former Brazilian 400 m sprinter,</span> NSCA strength coach, ten years in Dubai coaching people who have <span style={{ color: "#B5B8C2" }}>busy jobs and bad shoulders.</span></p></In>
      </section>

      {/* goal picker — signature */}
      <section id="plans" className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8">
        <div className="rounded-[28px] p-6 sm:p-10" style={{ background: C.white }}>
          <In><h2 className="text-[40px] font-medium tracking-[-0.03em] sm:text-[56px]">What&rsquo;s the goal?</h2></In>
          <div className="mt-8 flex flex-wrap gap-2">{Object.keys(GOALS).map((k) => <button key={k} type="button" onClick={() => setG(k)} className="rounded-full px-5 py-3 text-[15px] font-medium transition" style={g === k ? { background: C.blue, color: C.white } : { background: C.bg }}>{k}</button>)}</div>
          <AnimatePresence mode="wait">
            <motion.div key={g} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} className="mt-10 grid gap-8 md:grid-cols-[1fr_1.2fr]">
              <div className="grid grid-cols-2 gap-3">{[["Length", G.w], ["Each week", G.s]].map(([l, v]) => <div key={l} className="rounded-[18px] p-5" style={{ background: C.bg }}><p className="text-[13px]" style={{ color: C.mute }}>{l}</p><p className="mt-2 text-[22px] font-semibold leading-tight">{v}</p></div>)}<div className="col-span-2 rounded-[18px] p-5 text-white" style={{ background: C.blue }}><p className="text-[13px] opacity-80">Coaching</p><p className="mt-2 text-[30px] font-semibold">{G.p}</p><p className="text-[13px] opacity-80">In person at Al Quoz or online with weekly video check-ins</p></div></div>
              <div><p className="text-[22px] leading-relaxed">{G.d}</p><button type="button" className="mt-8 rounded-full px-7 py-4 text-[15px] font-medium text-white" style={{ background: C.ink }}>Book a free assessment</button></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <footer className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-5 pb-10 text-[13px] sm:px-8" style={{ color: C.mute }}><span>Coach Rio Fitness · Warehouse 14, Al Quoz 1, Dubai · +971 50 418 2290</span><span>Concept project · Muhammad Bilal</span></footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
