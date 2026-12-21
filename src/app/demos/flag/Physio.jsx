"use client";
import { useState } from "react";
import "@fontsource-variable/inter-tight";
import "@fontsource/instrument-serif/400-italic.css";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { Halftone } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { bg: "#0D1512", ink: "#EEF3EF", mute: "rgba(238,243,239,.55)", lime: "#C6F432", line: "rgba(238,243,239,.12)", paper: "#F2F4F0" };
const ital = { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: "italic" };

const SPOTS = {
  neck: { x: 100, y: 52, t: "Neck", c: "Desk posture, whiplash, tension headaches", v: "3–5 visits", r: "Numbness down both arms or after a fall: see a doctor first." },
  shoulder: { x: 72, y: 72, t: "Shoulder", c: "Rotator cuff, frozen shoulder, swimmer's shoulder", v: "6–10 visits", r: "Can't lift your arm at all after an injury: get an X-ray." },
  back: { x: 100, y: 118, t: "Lower back", c: "Disc irritation, lifting strain, sciatica", v: "4–8 visits", r: "Numbness in the groin or bladder changes: emergency room today." },
  hip: { x: 82, y: 142, t: "Hip", c: "Bursitis, labral irritation, runners' hip", v: "5–8 visits", r: "Hip pain with fever: see a doctor." },
  knee: { x: 86, y: 200, t: "Knee", c: "Runner's knee, ACL rehab, meniscus", v: "6–12 visits", r: "Knee locks or won't straighten: book an assessment this week." },
  ankle: { x: 114, y: 256, t: "Ankle", c: "Sprains, Achilles, plantar fasciitis", v: "4–6 visits", r: "Can't put weight on it after a fall: X-ray first." },
};

export default function Physio({ site }) {
  const [k, setK] = useState("knee");
  const s = SPOTS[k];
  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.ink, fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}>
      <header className="absolute inset-x-0 top-0 z-30"><div className="mx-auto flex h-16 max-w-[1300px] items-center justify-between px-5 text-[14px] sm:px-10"><a href="#top" className="font-semibold tracking-tight">Motion Lab<span style={{ color: C.lime }}>.</span></a><span className="hidden md:inline" style={{ color: C.mute }}>Denver, CO · Mon–Sat 6 am – 8 pm</span><a href="#book" className="rounded-full px-4 py-2 font-medium" style={{ background: C.lime, color: C.bg }}>Book an assessment</a></div></header>
      <section id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden">
        <Halftone src={img("1649751361457-01d3a696c7e6", 1400)} cols={130} color="#C6F432" className="absolute inset-0 h-full w-full opacity-80" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 60%, transparent 30%, #0D1512 80%)" }} />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1300px] px-5 pb-14 sm:px-10">
          <In><h1 className="max-w-[900px] text-[12vw] font-medium leading-[0.95] tracking-[-0.04em] sm:text-[80px] lg:text-[96px]">Back to running. <span style={ital}>Not just</span> out of pain.</h1></In>
          <div className="mt-10 grid gap-6 border-t pt-6 text-[14px] sm:grid-cols-3" style={{ borderColor: C.line, color: C.mute }}><p>Sports physiotherapy with 60-minute one-on-one sessions. No aides, no three patients at once.</p><p>Gait lab with force plates and video. We show you the numbers.</p><p>In network with Aetna, Cigna, UHC. $165 self-pay.</p></div>
        </div>
      </section>

      {/* body map — signature */}
      <section className="py-24" style={{ background: C.paper, color: C.bg }}>
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative mx-auto w-full max-w-[320px]">
            <svg viewBox="0 0 200 290" className="w-full" aria-label="Body map">
              <g fill="#DDE3DC" stroke="#0D1512" strokeOpacity=".2"><circle cx="100" cy="28" r="18" /><path d="M78 50 h44 l14 24 -8 70 -10 0 -2 -48 -6 0 4 90 -4 92 -14 0 -4-88 -4 88 -14 0 -4 -92 4 -90 -6 0 -2 48 -10 0 -8 -70Z" /></g>
              {Object.entries(SPOTS).map(([key, p]) => (
                <g key={key} onClick={() => setK(key)} className="cursor-pointer">
                  {k === key && <motion.circle cx={p.x} cy={p.y} r="14" fill={C.lime} initial={{ scale: 0 }} animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0.2, 0.6] }} transition={{ repeat: Infinity, duration: 1.8 }} style={{ originX: `${p.x}px`, originY: `${p.y}px` }} />}
                  <circle cx={p.x} cy={p.y} r="7" fill={k === key ? "#0D1512" : "#fff"} stroke="#0D1512" strokeWidth="1.5" />
                </g>
              ))}
            </svg>
          </div>
          <div>
            <In><h2 className="text-[44px] font-medium leading-none tracking-[-0.03em] sm:text-[60px]">Where does it hurt?</h2></In>
            <div className="mt-6 flex flex-wrap gap-2">{Object.entries(SPOTS).map(([key, p]) => <button key={key} type="button" onClick={() => setK(key)} className="rounded-full border px-4 py-2 text-[14px]" style={k === key ? { background: C.bg, color: C.paper, borderColor: C.bg } : { borderColor: "rgba(13,21,18,.15)" }}>{p.t}</button>)}</div>
            <AnimatePresence mode="wait">
              <motion.dl key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className="mt-8 space-y-5">
                <div><dt className="text-[13px] opacity-60">What we usually see</dt><dd className="mt-1 text-[22px] font-medium">{s.c}</dd></div>
                <div><dt className="text-[13px] opacity-60">Typical plan</dt><dd className="mt-1 text-[22px] font-medium">{s.v}, plus a home program</dd></div>
                <div className="rounded-[14px] p-4 text-[15px]" style={{ background: "#E4EBD0" }}><span className="font-semibold">When it&rsquo;s not for us: </span>{s.r}</div>
              </motion.dl>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section id="book" className="mx-auto grid max-w-[1300px] gap-10 px-5 py-24 sm:px-10 lg:grid-cols-2">
        <In><h2 className="text-[44px] font-medium leading-[1] tracking-[-0.03em] sm:text-[64px]">First visit: <span style={ital}>60 minutes,</span> and you leave with a plan.</h2></In>
        <form onSubmit={(e) => e.preventDefault()} className="grid content-end gap-3">
          {["Name", "Phone", "What's going on, in a sentence"].map((l) => <input key={l} placeholder={l} className="rounded-[12px] border bg-transparent px-4 py-3.5 text-[16px] outline-none focus:border-[#C6F432]" style={{ borderColor: C.line }} />)}
          <button className="rounded-full py-4 text-[15px] font-semibold" style={{ background: C.lime, color: C.bg }}>Request a time</button>
          <p className="text-[13px]" style={{ color: C.mute }}>3000 Lawrence St, RiNo, Denver CO 80205 · (720) 446-2210</p>
        </form>
      </section>
      <footer className="border-t px-5 py-6 text-[13px] sm:px-10" style={{ borderColor: C.line, color: C.mute }}><div className="mx-auto flex max-w-[1300px] flex-wrap justify-between gap-3"><span>Motion Lab Physical Therapy PLLC</span><span>Concept project · Muhammad Bilal</span></div></footer>
      <BackPill slug={site.slug} dark />
    </div>
  );
}
