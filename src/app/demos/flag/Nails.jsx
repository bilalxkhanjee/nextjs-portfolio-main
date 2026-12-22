"use client";
import { useState } from "react";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource-variable/dm-sans";
import { img } from "../../work/data/photos";
import { In, ease } from "./kit";
import { glass, Float } from "./fx";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Marquee, Sec, Heading, Services, Story, Steps, Team, Plans, Prices, Bento, Cards, Gallery, Reviews, Faq, Contact } from "./pro";

const SHADES = [["Cherry Cola", "#7A1022", "#F3D9DC"], ["Butter", "#F2D27A", "#2C2410"], ["Sage Milk", "#A9B9A0", "#1F271C"], ["Ballet", "#E9C2C4", "#3A2224"], ["Midnight", "#1C2140", "#E3E6F5"], ["Tangerine", "#F07A2E", "#2B1405"]];
const SERVICES = [["Gel manicure", 55, 60], ["Builder gel (BIAB)", 70, 75], ["Classic pedicure", 50, 50], ["Nail art, per nail", 5, 5], ["Gel removal", 15, 15]];
const serif = { fontFamily: '"Bodoni Moda", Didot, serif' };

const T = { r: 22, frame: false, page: "#F6EEE9", paper: "#F6EEE9", ink: "#2A1F1E", mute: "#85706B", soft: "#FFFFFF", line: "rgba(42,31,30,.12)", a: "#7A1022", a2: "#E9C2C4", dark: "#2A1F1E", hf: '"Bodoni Moda", Didot, serif', hw: 400, up: false, ls: "-0.02em", lh: 0.92, bf: '"DM Sans Variable", system-ui, sans-serif', em: true, hl: "#7A1022", panel: "radial-gradient(ellipse at 85% 0%, rgba(233,194,196,.35), transparent 55%), #2A1F1E" };

function Top() {
  const [s, setS] = useState(0);
  const [pick, setPick] = useState([0]);
  const [name, col, fg] = SHADES[s];
  const total = pick.reduce((a, i) => a + SERVICES[i][1], 0), mins = pick.reduce((a, i) => a + SERVICES[i][2], 0);
return (
<> (
    <motion.div className="" animate={{ backgroundColor: col }} transition={{ duration: 0.8 }} style={{ fontFamily: '"DM Sans Variable", system-ui, sans-serif' }}>
      <motion.div animate={{ color: fg }} transition={{ duration: 0.8 }}>
        <header className="mx-auto flex max-w-[1300px] items-center justify-between px-5 py-6 sm:px-10"><a href="#top" className="text-[26px] italic" style={serif}>Polished</a><nav className="hidden gap-8 text-[14px] md:flex"><a href="#book">Services</a><a href="#book">Book</a></nav><a href="#book" className="rounded-full px-5 py-2.5 text-[14px]" style={glass(fg !== "#2C2410" && fg !== "#1F271C" && fg !== "#3A2224" && fg !== "#2B1405")}>Book online</a></header>
        <section id="top" className="mx-auto grid max-w-[1300px] items-center gap-8 px-5 pb-16 sm:px-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-[13px] uppercase tracking-[0.3em] opacity-70">Queen West, Toronto · non-toxic, 10-free polish</p>
            <AnimatePresence mode="wait"><motion.h1 key={name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease }} className="mt-5 text-[17vw] leading-[0.88] tracking-[-0.02em] sm:text-[110px] lg:text-[128px]" style={serif}>{name.split(" ")[0]}<br /><em>{name.split(" ")[1] || "season"}</em></motion.h1></AnimatePresence>
            <p className="mt-6 max-w-md text-[16px] opacity-80">Gel manicures that last three weeks without lifting, done by technicians who file by hand and never use a drill on your natural nail.</p>
            <div className="mt-8 flex flex-wrap gap-3">{SHADES.map(([n, c], i) => <button key={n} type="button" onClick={() => setS(i)} aria-label={n} className="h-12 w-12 rounded-full border-2 p-1 transition" style={{ borderColor: s === i ? fg : "transparent" }}><span className="block h-full w-full rounded-full shadow-inner" style={{ background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,.7), ${c} 40%)` }} /></button>)}</div>
          </div>
          <div className="relative h-[460px] sm:h-[540px]">
            <Float amp={12} dur={7} className="absolute left-[18%] top-0 w-[54%]">
              <svg viewBox="0 0 160 300" className="w-full drop-shadow-[0_40px_40px_rgba(0,0,0,.35)]" aria-label={`${name} polish bottle`}>
                <rect x="58" y="0" width="44" height="110" rx="8" fill="#151515" /><rect x="64" y="8" width="8" height="94" rx="4" fill="#fff" opacity=".18" />
                <motion.path d="M20 120 Q20 104 36 104 H124 Q140 104 140 120 V270 Q140 296 114 296 H46 Q20 296 20 270Z" animate={{ fill: col }} transition={{ duration: 0.8 }} />
                <path d="M30 128 Q34 116 46 116 V284 Q30 280 30 266Z" fill="#fff" opacity=".35" />
                <motion.rect x="20" y="104" width="36" height="192" fill="url(#gl)" animate={{ x: [10, 130, 10] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} opacity=".35" />
                <defs><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
                <text x="80" y="220" textAnchor="middle" fontSize="13" fontStyle="italic" fill={fg} fontFamily="Bodoni Moda">Polished</text>
              </svg>
            </Float>
            <Float d={0.4} amp={8} className="absolute bottom-6 right-0 w-[46%]"><img src={img("1632345031435-8727f6897d53", 700)} alt={`Gel manicure in ${name}`} className="aspect-square w-full rounded-[28px] object-cover shadow-2xl" /></Float>
          </div>
        </section>
        <section id="book" className="mx-auto max-w-[1300px] px-5 pb-20 sm:px-10">
          <div className="grid gap-8 rounded-[28px] p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr]" style={{ background: "rgba(255,255,255,.88)", color: "#1A1A1A" }}>
            <div><In><h2 className="text-[44px] leading-none sm:text-[60px]" style={serif}>Build your visit</h2></In>
              <ul className="mt-8">{SERVICES.map(([n, p, m], i) => { const on = pick.includes(i); return <li key={n}><button type="button" onClick={() => setPick(on ? pick.filter((x) => x !== i) : [...pick, i])} className="flex w-full items-center justify-between border-t py-4 text-left text-[17px]" style={{ borderColor: "rgba(0,0,0,.1)" }}><span className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full border-2 text-[12px]" style={{ borderColor: col, background: on ? col : "transparent", color: fg }}>{on ? "✓" : ""}</span>{n}</span><span className="text-[15px] opacity-60">${p} · {m} min</span></button></li>; })}</ul>
            </div>
            <div className="self-end rounded-[22px] p-6" style={{ background: col, color: fg }}>
              <p className="text-[13px] uppercase tracking-[0.2em] opacity-75">In {name}</p>
              <p className="mt-3 text-[64px] leading-none" style={serif}>${total}</p>
              <p className="mt-1 text-[14px] opacity-80">About {mins} minutes · tip not included</p>
              <button type="button" className="mt-6 w-full rounded-full bg-white py-3.5 text-[15px] font-semibold text-black">See open times</button>
            </div>
          </div>
          <p className="mt-8 flex flex-wrap justify-between gap-3 text-[13px] opacity-70"><span>Polished Nail Studio · 712 Queen St W, Toronto ON M6J 1E8 · (416) 703-2280</span><span>Concept project · Muhammad Bilal</span></p>
        </section>
</motion.div>
</motion.div></>
  );
}

export default function Nails({ site }) {
  return (
    <Pro theme={T} site={site} nav={false}>
      <Top />

      <Marquee items={["Gel manicure", "BIAB", "Nail art", "Pedicure", "Non-toxic polish", "Sterilised tools"]} />
      <Story h={{ a: "Clean tools,", b: "every time", sub: "Hospital-grade autoclave, single-use files and buffers, and a ventilated table at every station." }} img="1632345031435-8727f6897d53" img2="1630843599725-32ead7671867" points={[["Autoclave-sterilised metal tools", "The pouch is opened in front of you."], ["10-free polishes", "No formaldehyde, toluene or DBP."], ["Ventilated tables", "You won't smell acetone from the sidewalk."]]} stats={[["2019", "opened"], [{ to: 6 }, "technicians"], ["4.9", "Google"]]} />
      <Team h={{ a: "Technicians,", b: "by speciality", cta: "Book with" }} items={[
        { n: "Mina Cho", r: "Founder · nail art", y: "12 years", k: "Hand-painted art and chrome. Instagram famous for tiny cherries.", id: "1609436132311-e4b0c9370469", x: ["Next free", "Sat 11:30 am"] },
        { n: "Grace Liu", r: "BIAB specialist", y: "8 years", k: "Builder gel that grows out with your natural nail.", id: "1659481993364-4512775ed911", x: ["Next free", "Tomorrow 3 pm"] },
        { n: "Ana Silva", r: "Pedicures", y: "9 years", k: "Medical-grade pedicures. Gentle with tricky feet.", id: "1609371497456-3a55a205d5eb", x: ["Next free", "Thu 6 pm"] },
      ]} />
      <Gallery h={{ a: "Sets from", b: "this week" }} handle="@polished.to" ids={["1632345031435-8727f6897d53", "1630843599725-32ead7671867", "1604654894611-6973b376cbde", "1632345031435-8727f6897d53", "1630843599725-32ead7671867", "1604654894611-6973b376cbde", "1563170446-9c3c0622d8a9", "1494790108377-be9c29b29330"]} />
      <Reviews h={{ a: "Clients", b: "on Queen West" }} items={[
        ["Gel that actually lasts three weeks. Not one chip.", "Sarah P.", "Queen West"],
        ["Mina painted tiny cherries on every nail. People stop me.", "Leah K.", "Trinity Bellwoods"],
        ["They opened the sterilised pouch in front of me. That's all I need.", "Hana M.", "Liberty Village"],
        ["BIAB grew out beautifully. My nails are finally long.", "Jess T.", "Leslieville"],
      ]} />
      <Faq h={{ a: "Before", b: "your set" }} items={[
        ["How long does gel last?", "Two to three weeks. BIAB three to four, with an infill."],
        ["Do you take walk-ins?", "Weekdays before 2 pm, usually. Weekends are booked."],
        ["Can you remove another salon's gel?", "Yes, $15, gently, with no drilling into your nail."],
        ["What's your cancellation policy?", "Free up to 24 hours before. After that, 50%."],
      ]} />
      <Contact title={["Book your", "next set"]} places={[["Studio", "788 Queen St W\nToronto, ON M6J 1E9"], ["Open", "Tue–Sun 10–8"]]} fields={[["Name"], ["Phone", "tel"]]} select={["Gel manicure", "BIAB", "Pedicure", "Nail art"]} button="Request a time" done="We'll text to confirm." legal="Polished Nail Studio Inc." socials={["IG", "TT", "G"]} />
    </Pro>
  );
}
