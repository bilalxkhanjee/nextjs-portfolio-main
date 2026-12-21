"use client";
import { useState } from "react";
import "@fontsource-variable/archivo";
import "@fontsource/geist-mono/400.css";
import { In, BackPill, ease } from "./kit";
import { Scene3D } from "../three";
import { motion, AnimatePresence } from "framer-motion";

const C = { bg: "#F3F3F5", ink: "#121214", mute: "#6E6E76", orange: "#FF4D1A", line: "rgba(18,18,20,.12)" };
const mono = { fontFamily: '"Geist Mono", ui-monospace, monospace' };

const CASES = [
  { c: "Regional grocery chain, 41 stores", p: "Ops", r: "−18%", m: "food waste in 9 months", d: "Rebuilt ordering around store-level sales data instead of a central forecast. Store managers got their own dashboard and the authority to change orders." },
  { c: "Specialty manufacturer, $220M", p: "Pricing", r: "+3.4 pts", m: "gross margin in one year", d: "Found 1,900 SKUs sold below cost to their ten biggest customers. Repriced half, retired the rest, lost one account." },
  { c: "Home-care provider, 2,600 staff", p: "People", r: "−31%", m: "caregiver turnover", d: "Scheduling was the problem, not pay. We moved to fixed routes and a two-week rota published in advance." },
];

export default function Consulting({ site }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.ink, fontFamily: '"Archivo Variable", system-ui, sans-serif' }}>
      <header className="fixed inset-x-0 top-0 z-40 backdrop-blur-md" style={{ background: "rgba(243,243,245,.7)" }}>
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-10">
          <a href="#top" className="flex items-center gap-2 text-[17px] font-bold tracking-[0.12em]"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8Z" fill={C.ink} /></svg>NORTHSTAR</a>
          <nav className="hidden items-center gap-8 text-[14px] md:flex"><a href="#work">Work <span className="ml-1 rounded-full px-1.5 py-0.5 text-[10px] text-white" style={{ background: C.orange }}>03</span></a><a href="#how">How we work</a><a href="#team">Partners</a></nav>
          <a href="#talk" className="flex items-center gap-2 border px-4 py-2 text-[13px] font-semibold uppercase tracking-[0.1em]" style={{ borderColor: C.ink }}>Talk to us ✦</a>
        </div>
      </header>

      <section id="top" className="relative h-[100svh] min-h-[700px] overflow-hidden">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`, backgroundSize: "calc(100%/6) calc(100%/5)" }} />
        <div className="absolute right-0 top-0 h-full w-1/2" style={{ background: "linear-gradient(90deg, transparent, #E9E6F7)" }} />
        <Scene3D kind="wire" colors={["#FF4D1A", "#FF8A3D"]} intensity={1.1} className="absolute -left-[10%] top-[2%] h-[78%] w-[70%] sm:-left-[4%] sm:w-[55%]" />
        <div className="relative mx-auto grid h-full max-w-[1400px] px-5 pt-24 sm:px-10 lg:grid-cols-2">
          <div />
          <div className="self-center pb-40">
            <In><h1 className="text-[34px] font-medium uppercase leading-[1.05] tracking-[0.04em] sm:text-[48px]">Operators who <br />fix the boring parts</h1></In>
            <In d={0.1}><p className="mt-5 max-w-md text-[16px] leading-relaxed" style={{ color: C.mute }}>A consulting firm of 22 former COOs, plant managers and CFOs. We work inside mid-sized companies for 3 to 9 months and leave when the numbers have moved.</p></In>
            <div className="mt-8 grid max-w-md grid-cols-2 border-l" style={{ borderColor: C.ink }}>
              {[["2026 Field notes", "#work"], ["Our fee model", "#how"]].map(([t, h]) => <a key={t} href={h} className="flex items-center justify-between border-r px-4 py-3 text-[15px] transition hover:bg-black hover:text-white" style={{ borderColor: C.ink }}>{t}<span>›</span></a>)}
            </div>
          </div>
        </div>
        <motion.p initial={{ y: "40%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} transition={{ duration: 1.2, ease, delay: 0.2 }} className="pointer-events-none absolute inset-x-0 bottom-[-0.12em] px-3 text-[17.5vw] font-black uppercase leading-[0.8] tracking-[-0.04em] sm:px-8">Northstar<span className="align-top text-[2vw]">™</span></motion.p>
      </section>

      <section id="work" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10">
        <div className="flex items-end justify-between"><In><h2 className="text-[40px] font-medium uppercase leading-none tracking-[0.02em] sm:text-[64px]">Recent work</h2></In><p className="text-[12px]" style={{ ...mono, color: C.mute }}>CLIENTS NAMED WITH PERMISSION ONLY</p></div>
        <div className="mt-12 border-t" style={{ borderColor: C.ink }}>
          {CASES.map((x, i) => (
            <div key={x.c} className="border-b" style={{ borderColor: C.ink }}>
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="grid w-full grid-cols-[60px_1fr_auto] items-center gap-4 py-6 text-left sm:grid-cols-[80px_1fr_200px_auto]">
                <span className="text-[13px]" style={{ ...mono, color: C.mute }}>0{i + 1}</span>
                <span className="text-[22px] font-medium sm:text-[30px]">{x.c}</span>
                <span className="hidden text-[13px] sm:block" style={mono}>{x.p}</span>
                <span className="text-[34px] font-black tracking-tight sm:text-[52px]" style={{ color: open === i ? C.orange : C.ink }}>{x.r}</span>
              </button>
              <AnimatePresence initial={false}>{open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <div className="grid gap-4 pb-8 sm:grid-cols-[80px_1fr_1fr]"><span /><p className="max-w-lg text-[17px] leading-relaxed">{x.d}</p><p className="text-[15px]" style={{ color: C.mute }}>Result: {x.r} {x.m}.</p></div>
                </motion.div>
              )}</AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="relative overflow-hidden py-24" style={{ background: C.ink, color: C.bg }}>
        <Scene3D kind="wire" colors={["#3A3A44", "#55555F"]} intensity={0.7} className="pointer-events-none absolute -right-[15%] top-[-10%] h-[130%] w-[60%] opacity-70" />
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
          <In><h2 className="max-w-3xl text-[40px] font-medium uppercase leading-[1.02] tracking-[0.02em] sm:text-[60px]">Half our fee depends on the result</h2></In>
          <div className="mt-14 grid gap-px md:grid-cols-3" style={{ background: "rgba(243,243,245,.15)" }}>
            {[["Diagnose", "4 weeks · fixed fee", "We spend the first month on the floor, not in the boardroom. You get a written diagnosis and a number we'll be judged on."], ["Fix", "3–9 months", "A partner and two operators work inside your team, three days a week. Monthly fee, capped."], ["Leave", "the day it sticks", "The second half of the fee is paid only if the agreed number has moved six months after we go."]].map(([t, m, d]) => (
              <div key={t} className="p-8" style={{ background: C.ink }}><p className="text-[12px]" style={{ ...mono, color: C.orange }}>{m}</p><p className="mt-4 text-[34px] font-black uppercase tracking-tight">{t}</p><p className="mt-3 text-[15px] leading-relaxed opacity-70">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10">
        <div className="grid gap-px md:grid-cols-4" style={{ background: C.line }}>
          {[["Grace Liu", "Managing partner", "COO, Pinnacle Foods 2014–2021"], ["Owen Brady", "Partner, operations", "Ran three plants for Rexnord"], ["Amara Nwosu", "Partner, pricing", "CFO at two PE-backed manufacturers"], ["Felix Moreau", "Partner, people", "Head of workforce, Kindred Health"]].map(([n, r, b]) => (
            <In key={n}><div className="h-full p-6" style={{ background: C.bg }}><p className="text-[24px] font-semibold">{n}</p><p className="mt-1 text-[13px]" style={{ ...mono, color: C.orange }}>{r}</p><p className="mt-6 text-[14px]" style={{ color: C.mute }}>{b}</p></div></In>
          ))}
        </div>
      </section>

      <section id="talk" className="border-t" style={{ borderColor: C.ink }}>
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 sm:px-10 lg:grid-cols-2">
          <h2 className="text-[40px] font-medium uppercase leading-[1.02] tracking-[0.02em] sm:text-[60px]">Tell us the number that keeps you up</h2>
          <form onSubmit={(e) => e.preventDefault()} className="grid content-end gap-5">
            {["Name & company", "Email", "The number (and why)"].map((l) => <label key={l} className="text-[12px] uppercase tracking-[0.12em]" style={{ ...mono, color: C.mute }}>{l}<input className="mt-2 w-full border-b bg-transparent py-2 text-[18px] normal-case outline-none" style={{ borderColor: C.ink, color: C.ink, fontFamily: "Archivo Variable" }} /></label>)}
            <button className="justify-self-start px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white" style={{ background: C.orange }}>Book a 30-minute call</button>
          </form>
        </div>
        <p className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-3 px-5 pb-8 text-[12px] sm:px-10" style={{ ...mono, color: C.mute }}><span>NORTHSTAR PARTNERS LLC · 350 PARK AVE S, NEW YORK NY 10010</span><span>CONCEPT PROJECT · MUHAMMAD BILAL</span></p>
      </section>
      <BackPill slug={site.slug} />
    </div>
  );
}
