"use client";
import { useState } from "react";
import "@fontsource/anton/400.css";
import "@fontsource-variable/inter-tight";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { glass, Spotlight } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { bg: "#08090B", ink: "#F2F3F5", mute: "rgba(242,243,245,.55)", line: "rgba(242,243,245,.12)", cyan: "#5CE1E6" };
const display = { fontFamily: '"Anton", Impact, sans-serif' };

const SIZES = [["Coupe / sedan", 1], ["SUV / crossover", 1.25], ["Truck / 3-row", 1.45]];
const PKGS = [
  { k: "wash", t: "Hand wash & seal", p: 89, h: "2 h", d: "Two-bucket wash, clay bar, 6-month sealant." },
  { k: "correct", t: "Paint correction", p: 420, h: "1 day", d: "Two-stage machine polish. Removes ~85% of swirls." },
  { k: "ceramic", t: "Ceramic coating, 5-year", p: 1150, h: "2 days", d: "Gtechniq Crystal Serum Ultra, after correction." },
];
const ADD = [["Interior deep clean", 160], ["Wheels off, coated", 220], ["Glass coating", 90], ["Headlight restore", 80]];

export default function Detailing({ site }) {
  const [size, setSize] = useState(0);
  const [pkg, setPkg] = useState(1);
  const [add, setAdd] = useState([]);
  const total = Math.round(PKGS[pkg].p * SIZES[size][1] + add.reduce((s, i) => s + ADD[i][1], 0));
  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.ink, fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}>
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-10">
          <a href="#top" className="text-[22px] tracking-[0.12em]" style={display}>GLOSSWORKS</a>
          <nav className="hidden gap-8 text-[13px] uppercase tracking-[0.18em] md:flex" style={{ color: C.mute }}><a href="#build">Build a detail</a><a href="#work">Work</a><a href="#studio">Studio</a></nav>
          <a href="#build" className="rounded-full px-5 py-2.5 text-[13px] uppercase tracking-[0.15em]" style={glass(true)}>Book</a>
        </div>
      </header>

      <section id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden">
        <motion.img initial={{ scale: 1.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2, ease }} src={img("1508974239320-0a029497e820", 2400)} alt="Freshly coated black sports car in the GlossWorks studio" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,9,11,.6), rgba(8,9,11,.15) 40%, rgba(8,9,11,.95))" }} />
        <Spotlight color="rgba(92,225,230,.10)" size={600} />
        <div className="absolute inset-x-0 bottom-0 px-4 pb-8 sm:px-10">
          <h1 className="relative select-none text-[26vw] uppercase leading-[0.8] sm:text-[22vw]" style={{ ...display, color: "transparent", backgroundImage: "linear-gradient(180deg,#fff 10%,#9AA3AD 55%,#3B4148 100%)", WebkitBackgroundClip: "text", backgroundClip: "text" }}>
            Mirror
            <motion.span aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: "linear-gradient(100deg, transparent 40%, rgba(255,255,255,.9) 50%, transparent 60%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", backgroundSize: "250% 100%" }} animate={{ backgroundPosition: ["150% 0", "-50% 0"] }} transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}>Mirror</motion.span>
          </h1>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-md text-[16px]" style={{ color: C.mute }}>Paint correction and ceramic coating in a climate-controlled studio off the Strip. Two cars a day, never more. IDA-certified detailers.</p>
            <div className="flex gap-3">{[["IDA", "certified"], ["5 yr", "coating warranty"], ["2", "cars a day"]].map(([n, l]) => <div key={l} className="rounded-[16px] px-4 py-3" style={glass(true)}><p className="text-[26px] leading-none" style={display}>{n}</p><p className="mt-1 text-[11px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>{l}</p></div>)}</div>
          </div>
        </div>
      </section>

      {/* builder — signature */}
      <section id="build" className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-10">
        <In><h2 className="text-[64px] uppercase leading-[0.9] sm:text-[110px]" style={display}>Build your detail</h2></In>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-10">
            <div><p className="text-[12px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>01 · Vehicle</p><div className="mt-3 grid gap-2 sm:grid-cols-3">{SIZES.map(([t], i) => <button key={t} type="button" onClick={() => setSize(i)} className="rounded-[14px] border px-4 py-4 text-left text-[15px] transition" style={size === i ? { borderColor: C.cyan, background: "rgba(92,225,230,.08)" } : { borderColor: C.line }}>{t}</button>)}</div></div>
            <div><p className="text-[12px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>02 · Service</p><div className="mt-3 grid gap-2">{PKGS.map((x, i) => <button key={x.k} type="button" onClick={() => setPkg(i)} className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-[14px] border px-5 py-4 text-left transition" style={pkg === i ? { borderColor: C.cyan, background: "rgba(92,225,230,.08)" } : { borderColor: C.line }}><span><span className="block text-[18px] font-semibold">{x.t}</span><span className="text-[14px]" style={{ color: C.mute }}>{x.d} · {x.h}</span></span><span className="text-[22px]" style={display}>${Math.round(x.p * SIZES[size][1])}</span></button>)}</div></div>
            <div><p className="text-[12px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>03 · Extras</p><div className="mt-3 flex flex-wrap gap-2">{ADD.map(([t, p], i) => { const on = add.includes(i); return <button key={t} type="button" onClick={() => setAdd(on ? add.filter((x) => x !== i) : [...add, i])} className="rounded-full border px-4 py-2.5 text-[14px]" style={on ? { background: C.ink, color: C.bg, borderColor: C.ink } : { borderColor: C.line }}>{t} +${p}</button>; })}</div></div>
          </div>
          <div className="self-start rounded-[24px] p-8 lg:sticky lg:top-8" style={glass(true)}>
            <p className="text-[12px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>Your detail</p>
            <p className="mt-3 text-[20px] font-semibold">{PKGS[pkg].t}</p>
            <p className="text-[14px]" style={{ color: C.mute }}>{SIZES[size][0]}{add.length ? ` · ${add.map((i) => ADD[i][0]).join(", ")}` : ""}</p>
            <AnimatePresence mode="wait"><motion.p key={total} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-8 text-[88px] leading-none" style={display}>${total.toLocaleString()}</motion.p></AnimatePresence>
            <p className="mt-2 text-[13px]" style={{ color: C.mute }}>Includes tax. 25% deposit to book, rest on collection.</p>
            <button type="button" className="mt-8 w-full rounded-full py-4 text-[14px] font-semibold uppercase tracking-[0.15em]" style={{ background: C.cyan, color: C.bg }}>Pick a drop-off day</button>
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto grid max-w-[1400px] gap-4 px-5 pb-24 sm:px-10 md:grid-cols-3">
        {[["1485291571150-772bcfc10da5", "Porsche 911 · correction + ceramic"], ["1780558852670-3f49298ecc1f", "Range Rover · interior + coating"], ["1508974239320-0a029497e820", "Model S · paint protection"]].map(([p, t], i) => <In key={t} d={i * 0.08}><figure className="group relative overflow-hidden rounded-[22px]"><img src={img(p, 1000)} alt={t} className="aspect-[4/5] w-full object-cover transition duration-1000 group-hover:scale-105" /><figcaption className="absolute inset-x-3 bottom-3 rounded-[16px] px-4 py-3 text-[14px]" style={glass(true)}>{t}</figcaption></figure></In>)}
      </section>

      <section id="studio" className="border-t" style={{ borderColor: C.line }}>
        <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-6 px-5 py-10 text-[14px] sm:px-10" style={{ color: C.mute }}>
          <span>GlossWorks · 4235 W Sunset Rd, Las Vegas NV 89118 · Mon–Sat 8–6 · (702) 553-0198</span><span>Concept project · Muhammad Bilal</span>
        </div>
      </section>
      <BackPill slug={site.slug} dark />
    </div>
  );
}
