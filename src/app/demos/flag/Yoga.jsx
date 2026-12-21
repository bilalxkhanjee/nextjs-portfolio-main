"use client";
import { useEffect, useState } from "react";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/400-italic.css";
import "@fontsource-variable/dm-sans";
import { img } from "../../work/data/photos";
import { In, Unmask, BackPill, ease } from "./kit";
import { Scene3D } from "../three";
import { motion, AnimatePresence } from "framer-motion";

const C = { dusk: "#2A2440", sand: "#F3ECE3", ink: "#2A2440", mute: "#7C748C", peach: "#F2B69B", line: "rgba(42,36,64,.12)" };
const serif = { fontFamily: '"Libre Baskerville", Georgia, serif' };

const PHASES = [["Breathe in", 1.25], ["Hold", 1.25], ["Breathe out", 0.8], ["Hold", 0.8]];
const CLASSES = [
  ["Mon", "07:00", "Slow flow", 1, "Maya"], ["Mon", "18:30", "Vinyasa", 2, "Theo"], ["Tue", "12:15", "Lunch reset", 1, "Maya"], ["Tue", "19:00", "Power", 3, "Jun"],
  ["Wed", "07:00", "Ashtanga led", 3, "Jun"], ["Wed", "20:00", "Yin & sound", 1, "Ana"], ["Thu", "18:30", "Vinyasa", 2, "Theo"], ["Sat", "09:00", "Community class · $10", 1, "Ana"],
];

export default function Yoga({ site }) {
  const [on, setOn] = useState(false);
  const [ph, setPh] = useState(0);
  const [lv, setLv] = useState(0);
  useEffect(() => { if (!on) return; const t = setInterval(() => setPh((p) => (p + 1) % 4), 4000); return () => clearInterval(t); }, [on]);
  return (
    <div className="min-h-screen" style={{ background: C.sand, color: C.ink, fontFamily: '"DM Sans Variable", system-ui, sans-serif' }}>
      <section id="top" className="relative min-h-[100svh] overflow-hidden text-white" style={{ background: "linear-gradient(180deg,#2A2440 0%,#5B4767 45%,#E39A86 85%,#F3C7A2 100%)" }}>
        <header className="relative z-10 mx-auto flex max-w-[1300px] items-center justify-between px-5 py-6 sm:px-10">
          <a href="#top" className="text-[24px] italic" style={serif}>sola</a>
          <nav className="hidden gap-8 text-[14px] opacity-85 md:flex"><a href="#breathe">Breathe</a><a href="#week">Timetable</a><a href="#new">New here</a></nav>
          <a href="#new" className="rounded-full border border-white/50 px-5 py-2 text-[14px]">First week $25</a>
        </header>
        <div id="breathe" className="relative mx-auto flex max-w-[1300px] flex-col items-center px-5 pt-6 text-center sm:px-10">
          <motion.div className="relative h-[46vh] w-[46vh] max-h-[420px] max-w-[420px]" animate={{ scale: on ? PHASES[ph][1] * 0.8 + 0.2 : [0.92, 1, 0.92] }} transition={on ? { duration: 4, ease: "easeInOut" } : { duration: 8, repeat: Infinity, ease: "easeInOut" }}>
            <Scene3D kind="blob" colors={["#F6B7A0", "#9C86C9"]} intensity={0.5} className="absolute -inset-[15%]" />
          </motion.div>
          <AnimatePresence mode="wait"><motion.p key={on ? ph : "idle"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 text-[22px] italic" style={serif}>{on ? PHASES[ph][0] : "Take one minute before you scroll."}</motion.p></AnimatePresence>
          <button type="button" onClick={() => { setOn(!on); setPh(0); }} className="mt-5 rounded-full bg-white/15 px-6 py-3 text-[14px] backdrop-blur">{on ? "Stop" : "Breathe with us · 4-4-4-4"}</button>
          <In d={0.2}><h1 className="mt-14 max-w-[900px] pb-20 text-[11vw] leading-[1.05] sm:text-[64px] lg:text-[76px]" style={serif}>A yoga house in the Mission, <em>open before sunrise.</em></h1></In>
        </div>
      </section>

      <section id="week" className="mx-auto max-w-[1300px] px-5 py-24 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <In><h2 className="text-[44px] leading-none sm:text-[60px]" style={serif}>This week</h2></In>
          <div className="flex gap-2">{["All", "Gentle", "Moderate", "Strong"].map((x, i) => <button key={x} type="button" onClick={() => setLv(i)} className="rounded-full border px-4 py-2 text-[14px]" style={lv === i ? { background: C.ink, color: C.sand, borderColor: C.ink } : { borderColor: C.line }}>{x}</button>)}</div>
        </div>
        <ul className="mt-10">
          <AnimatePresence initial={false}>
            {CLASSES.filter((c) => !lv || c[3] === lv).map(([d, t, n, i, who]) => (
              <motion.li key={d + t} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="grid grid-cols-[60px_70px_1fr_auto] items-center gap-3 overflow-hidden border-t py-5 sm:grid-cols-[80px_90px_1fr_140px_auto]" style={{ borderColor: C.line }}>
                <span className="text-[14px]" style={{ color: C.mute }}>{d}</span><span className="text-[15px]">{t}</span><span className="text-[22px]" style={serif}>{n}</span>
                <span className="hidden text-[14px] sm:block" style={{ color: C.mute }}>with {who}</span>
                <span className="flex gap-1">{[1, 2, 3].map((k) => <span key={k} className="h-2 w-2 rounded-full" style={{ background: k <= i ? C.peach : C.line }} />)}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </section>

      <section id="new" className="mx-auto grid max-w-[1300px] items-center gap-12 px-5 pb-24 sm:px-10 lg:grid-cols-2">
        <Unmask src={img("1599901860904-17e6ed7083a0", 1400)} alt="The main studio at sunrise" className="aspect-[4/5] rounded-[200px_200px_24px_24px]" />
        <div>
          <In><h2 className="text-[44px] leading-[1.1] sm:text-[56px]" style={serif}>New here? <em>Start slowly.</em></h2></In>
          <ul className="mt-8">{[["First week, unlimited", "$25"], ["Drop-in", "$28"], ["10-class pack", "$230"], ["Monthly, unlimited", "$165"], ["Saturday community class", "$10"]].map(([t, p]) => <li key={t} className="flex justify-between border-t py-4 text-[17px]" style={{ borderColor: C.line }}><span>{t}</span><span style={serif}>{p}</span></li>)}</ul>
          <p className="mt-6 text-[15px]" style={{ color: C.mute }}>Mats, towels and tea are free. 3150 18th St, San Francisco. Two blocks from 16th St BART.</p>
        </div>
      </section>
      <footer className="border-t" style={{ borderColor: C.line }}><div className="mx-auto flex max-w-[1300px] flex-wrap justify-between gap-3 px-5 py-8 text-[13px] sm:px-10" style={{ color: C.mute }}><span>Sola Yoga House · hello@solayoga.house · (415) 285-1170</span><span>Concept project · Muhammad Bilal</span></div></footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
