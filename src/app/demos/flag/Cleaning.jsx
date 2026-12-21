"use client";
import { useState } from "react";
import "@fontsource/anton/400.css";
import "@fontsource-variable/dm-sans";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { Scene3D } from "../three";
import { glass, Float } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { bg: "#F1F3F6", ink: "#14171C", mute: "#6C7380", ghost: "#DDE1E7", teal: "#2BB5A6" };
const display = { fontFamily: '"Anton", Impact, sans-serif', textTransform: "uppercase" };

export default function Cleaning({ site }) {
  const [bed, setBed] = useState(2);
  const [bath, setBath] = useState(2);
  const [type, setType] = useState(0);
  const [often, setOften] = useState(1);
  const base = 89 + bed * 28 + bath * 22;
  const price = Math.round(base * [1, 1.7, 2.1][type] * [1, 0.85, 0.8][often]);
  const hours = (base / 46 * [1, 1.7, 2.1][type]).toFixed(1);
  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.ink, fontFamily: '"DM Sans Variable", system-ui, sans-serif' }}>
      <header className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-5 text-[12px] font-medium uppercase tracking-[0.12em] sm:px-8"><nav className="hidden gap-6 md:flex"><a href="#top">Home</a><a href="#quote">Prices</a><a href="#how">How it works</a></nav><a href="#top" className="text-[24px] italic tracking-[0.05em]" style={display}>Sparkle</a><a href="#quote" className="rounded-full px-5 py-2.5 text-white" style={{ background: C.ink }}>Get a price</a></header>
      <section id="top" className="relative mx-auto max-w-[1240px] overflow-hidden px-5 sm:px-8" style={{ minHeight: 640 }}>
        <p className="pointer-events-none absolute inset-x-0 top-4 select-none text-center text-[30vw] leading-[0.82] lg:text-[340px]" style={{ ...display, color: C.ghost }}>Squeaky<br />clean</p>
        <Scene3D kind="blob" colors={["#BFEDE7", "#FFFFFF"]} intensity={0.35} className="pointer-events-none absolute right-[-10%] top-[8%] h-[520px] w-[520px] sm:right-[6%]" />
        <div className="relative z-10 grid min-h-[560px] items-center lg:grid-cols-2">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.4em]" style={{ color: C.mute }}>Home cleaning · Seattle</p>
            <In><h1 className="mt-4 text-[60px] leading-[0.92] sm:text-[88px]" style={display}>Your<br /><span style={{ color: "#9AA2AE" }}>Saturday</span><br />back.</h1></In>
            <p className="mt-5 max-w-sm text-[16px]" style={{ color: C.mute }}>Same two cleaners every visit, paid $28 an hour with benefits. Eco products, your keys in a lockbox, and a photo checklist when they leave.</p>
            <a href="#quote" className="mt-7 inline-block rounded-full px-7 py-3.5 text-[14px] font-medium uppercase tracking-[0.1em] text-white" style={{ background: C.ink }}>Price my home</a>
          </div>
          <Float d={0.5} amp={8} className="hidden justify-self-end lg:block"><div className="flex items-center gap-3 rounded-full py-2 pl-2 pr-5" style={glass(false)}><img src={img("1686178827149-6d55c72d81df", 200)} alt="" className="h-11 w-11 rounded-full object-cover" /><div><p className="text-[14px] font-semibold">Rosa & Mei</p><p className="text-[12px]" style={{ color: C.mute }}>Your team · 6 years together</p></div></div></Float>
        </div>
      </section>

      {/* quote — signature */}
      <section id="quote" className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8">
        <div className="grid items-center gap-3 rounded-[24px] bg-white p-3 shadow-[0_30px_60px_-40px_rgba(0,0,0,.4)] md:grid-cols-[1fr_1fr_1.2fr_1.2fr_auto]">
          {[["Bedrooms", bed, setBed, 0, 6], ["Bathrooms", bath, setBath, 1, 5]].map(([l, v, set, mn, mx]) => <div key={l} className="flex items-center justify-between rounded-[16px] px-4 py-3" style={{ background: C.bg }}><span><span className="block text-[11px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>{l}</span><span className="text-[18px] font-semibold">{v}</span></span><span className="flex gap-1"><button type="button" onClick={() => set(Math.max(mn, v - 1))} className="h-8 w-8 rounded-full bg-white">−</button><button type="button" onClick={() => set(Math.min(mx, v + 1))} className="h-8 w-8 rounded-full bg-white">+</button></span></div>)}
          <div className="rounded-[16px] px-4 py-3" style={{ background: C.bg }}><span className="block text-[11px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>Clean</span><div className="mt-1 flex gap-1 text-[13px]">{["Regular", "Deep", "Move-out"].map((x, i) => <button key={x} type="button" onClick={() => setType(i)} className="rounded-full px-2.5 py-1" style={type === i ? { background: C.ink, color: "#fff" } : {}}>{x}</button>)}</div></div>
          <div className="rounded-[16px] px-4 py-3" style={{ background: C.bg }}><span className="block text-[11px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>How often</span><div className="mt-1 flex gap-1 text-[13px]">{["Once", "Fortnightly", "Weekly"].map((x, i) => <button key={x} type="button" onClick={() => setOften(i)} className="rounded-full px-2.5 py-1" style={often === i ? { background: C.ink, color: "#fff" } : {}}>{x}</button>)}</div></div>
          <div className="rounded-[16px] px-5 py-3 text-white" style={{ background: C.teal }}><AnimatePresence mode="wait"><motion.p key={price} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[30px] leading-none" style={display}>${price}</motion.p></AnimatePresence><p className="text-[11px] opacity-90">~{hours} h for two</p></div>
        </div>
        <p className="mt-3 text-[13px]" style={{ color: C.mute }}>Flat price, tax included. Oven and fridge interiors included in deep and move-out cleans. Not happy? We come back free within 24 hours.</p>
      </section>

      <section id="how" className="relative overflow-hidden bg-white py-24">
        <p className="pointer-events-none absolute inset-x-0 bottom-[-0.1em] select-none text-center text-[24vw] leading-none" style={{ ...display, color: C.bg }}>How it works</p>
        <div className="relative mx-auto grid max-w-[1240px] gap-6 px-5 sm:px-8 md:grid-cols-3">{[["Book in a minute", "Pick a time; we text the names and photos of your two cleaners."], ["Same team, every time", "They learn where things go. You never explain twice."], ["Checklist & photos", "A 42-point list, ticked with photos, before they lock up."]].map(([t, d], i) => <In key={t} d={i * 0.06}><div className="rounded-[22px] p-6" style={{ background: C.bg }}><p className="grid h-9 w-9 place-items-center rounded-full bg-white text-[14px] font-semibold">{i + 1}</p><p className="mt-6 text-[22px] font-semibold">{t}</p><p className="mt-2 text-[15px]" style={{ color: C.mute }}>{d}</p></div></In>)}</div>
      </section>
      <footer className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-5 py-8 text-[13px] sm:px-8" style={{ color: C.mute }}><span>Sparkle Home Cleaning LLC · bonded & insured · (206) 448-1190</span><span>Concept project · Muhammad Bilal</span></footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
