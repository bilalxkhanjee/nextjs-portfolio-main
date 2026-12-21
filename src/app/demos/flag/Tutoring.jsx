"use client";
import { useState } from "react";
import "@fontsource-variable/inter-tight";
import { In, BackPill, ease } from "./kit";
import { Scene3D } from "../three";
import { glass } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { bg: "#0A0B12", ink: "#F2F1F6", mute: "rgba(242,241,246,.58)", line: "rgba(242,241,246,.12)" };
const grain = { backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")" };

const SUBJ = { Maths: ["Ayesha K.", "Cambridge maths, 9 years teaching GCSE & A-level"], English: ["Tom R.", "Former head of English, Moseley School"], Science: ["Dr. Ravi P.", "PhD chemistry, examiner for AQA"], "11+": ["Grace O.", "Got 140 pupils into King Edward's grammar schools"] };
const LEVELS = ["Year 5–6 / 11+", "GCSE", "A-level"];

export default function Tutoring({ site }) {
  const [s, setS] = useState("Maths");
  const [lv, setLv] = useState(1);
  const [mode, setMode] = useState("Online");
  const price = [32, 38, 46][lv] + (mode === "In person" ? 8 : 0);
  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.ink, fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}>
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-x-[-20%] top-[-30%] h-[90%] rounded-[50%] blur-[60px]" style={{ background: "conic-gradient(from 200deg at 50% 60%, #F4A07A, #7A3FA0, #1B2A6E, #0E7C86, #F4A07A)" }} />
        <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={grain} />
        <div className="absolute inset-x-0 bottom-0 h-[55%]" style={{ background: `linear-gradient(transparent, ${C.bg})` }} />
        <header className="relative z-10 mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 sm:px-8"><a href="#top" className="text-[22px] font-semibold tracking-tight">BrightMinds.</a><nav className="hidden gap-8 text-[14px] md:flex" style={{ color: C.mute }}><a href="#match">Find a tutor</a><a href="#why">Why us</a><a href="#price">Prices</a></nav><a href="#match" className="rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-black">Free trial lesson</a></header>
        <div className="relative z-10 mx-auto max-w-[900px] px-5 pb-32 pt-24 text-center">
          <p className="text-[13px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>Tutoring in Birmingham & online</p>
          <In><h1 className="mt-6 text-[17vw] font-semibold leading-[0.88] tracking-[-0.05em] sm:text-[120px]" style={{ backgroundImage: "linear-gradient(180deg,#fff 30%,#8A8796)", WebkitBackgroundClip: "text", color: "transparent" }}>Bright<br />Minds</h1></In>
          <a href="#match" className="mt-10 inline-block rounded-full border px-6 py-3 text-[14px]" style={{ borderColor: "rgba(255,255,255,.4)" }}>Match me with a tutor</a>
        </div>
      </section>
      <div className="relative z-10 mx-auto grid max-w-[1240px] grid-cols-2 border-y md:grid-cols-4" style={{ borderColor: C.line, background: "#11121A" }}>{[["Location", "Birmingham / online"], ["Lesson", "60 minutes"], ["Tutors", "38, all DBS-checked"], ["Grades", "79% up one grade or more"]].map(([k, v], i) => <div key={k} className={`px-6 py-6 ${i ? "border-l" : ""}`} style={{ borderColor: C.line }}><p className="text-[11px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>{k}</p><p className="mt-1 text-[16px]">{v}</p></div>)}</div>

      <section id="why" className="relative overflow-hidden py-28">
        <div className="text-center"><p className="text-[22px]">✦</p><In><h2 className="mt-4 text-[44px] font-medium tracking-[-0.03em] sm:text-[60px]">What&rsquo;s in it for your child?</h2></In></div>
        <div className="relative mx-auto mt-16 max-w-[1240px] px-5 sm:px-8">
          <div className="pointer-events-none absolute inset-x-[-10%] bottom-[-30%] h-[70%] rounded-[50%] blur-[70px]" style={{ background: "linear-gradient(90deg,#0E7C86,#7A3FA0,#F4A07A)" }} />
          <Scene3D kind="glass" colors={["#CFD6E6", "#9AA8C9"]} className="pointer-events-none absolute -inset-x-10 bottom-[-20%] z-20 h-[70%]" />
          <div className="relative z-10 grid gap-4 md:grid-cols-4">{[["One tutor, all year", "The same person every week, who knows how your child thinks."], ["Mock-exam marking", "Real past papers marked to the board's scheme, every half term."], ["A note after every lesson", "What we covered, what clicked, what to practise. Two minutes to read."], ["No contract", "Pay lesson by lesson. Stop when you like."]].map(([t, d], i) => <In key={t} d={i * 0.06}><div className="flex h-[320px] flex-col justify-between rounded-[22px] p-6" style={{ ...glass(true), background: "rgba(20,20,30,.55)" }}><div><p className="text-[22px] font-medium">{t}</p><p className="mt-3 text-[15px]" style={{ color: C.mute }}>{d}</p></div><p className="text-right text-[34px]" style={{ color: "rgba(255,255,255,.35)" }}>0{i + 1}</p></div></In>)}</div>
        </div>
      </section>

      {/* match — signature */}
      <section id="match" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8">
        <In><h2 className="text-[44px] font-medium tracking-[-0.03em] sm:text-[60px]">Find the right tutor</h2></In>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-8">
            {[["Subject", Object.keys(SUBJ), s, setS], ["Level", LEVELS, LEVELS[lv], (x) => setLv(LEVELS.indexOf(x))], ["Where", ["Online", "In person"], mode, setMode]].map(([l, opts, val, set]) => (
              <div key={l}><p className="text-[12px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>{l}</p><div className="mt-3 flex flex-wrap gap-2">{opts.map((o) => <button key={o} type="button" onClick={() => set(o)} className="rounded-full border px-5 py-2.5 text-[15px]" style={val === o ? { background: C.ink, color: C.bg, borderColor: C.ink } : { borderColor: C.line }}>{o}</button>)}</div></div>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={s + lv + mode} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} className="rounded-[24px] p-8" style={{ background: "linear-gradient(135deg,#1B1D2B,#101118)", border: `1px solid ${C.line}` }}>
              <p className="text-[12px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>Your match</p>
              <p className="mt-3 text-[34px] font-medium tracking-tight">{SUBJ[s][0]}</p>
              <p className="mt-1 text-[15px]" style={{ color: C.mute }}>{SUBJ[s][1]}</p>
              <p className="mt-8 text-[64px] font-semibold leading-none tracking-[-0.04em]">£{price}<span className="text-[16px] font-normal" style={{ color: C.mute }}> / hour</span></p>
              <p className="mt-2 text-[14px]" style={{ color: C.mute }}>{LEVELS[lv]} · {mode}{mode === "In person" ? " in Edgbaston, Moseley or Harborne" : " on our whiteboard, recorded for revision"}</p>
              <button type="button" className="mt-8 w-full rounded-full bg-white py-4 text-[15px] font-medium text-black">Book a free 30-minute trial</button>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <footer id="price" className="border-t px-5 py-8 text-[13px] sm:px-8" style={{ borderColor: C.line, color: C.mute }}><div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3"><span>BrightMinds Tutoring Ltd · 0121 456 7720 · Ofsted-registered for under-8s</span><span>Concept project · Muhammad Bilal</span></div></footer>
      <BackPill slug={site.slug} dark />
    </div>
  );
}
