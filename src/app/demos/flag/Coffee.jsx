"use client";
import { useState } from "react";
import "@fontsource/young-serif/400.css";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/600.css";
import { img } from "../../work/data/photos";
import { In, Unmask, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { kraft: "#EADDC7", cream: "#F6EFE2", roast: "#3A2318", mute: "#8A7462", tomato: "#DF5530", line: "rgba(58,35,24,.18)" };
const serif = { fontFamily: '"Young Serif", Georgia, serif' };

const COFFEES = [
  { n: "Kii", o: "Kirinyaga, Kenya", by: "Kii Factory, 650 smallholders", alt: "1,800 m", pr: "Washed", notes: ["blackcurrant", "grapefruit", "brown sugar"], col: "#C9473A", roast: "Light" },
  { n: "La Esperanza", o: "Huila, Colombia", by: "Familia Peña", alt: "1,750 m", pr: "Honey", notes: ["red apple", "caramel", "cacao"], col: "#E09A3B", roast: "Medium" },
  { n: "Night Shift", o: "Brazil & Sumatra blend", by: "Our house espresso", alt: "1,100–1,500 m", pr: "Natural / Wet-hulled", notes: ["dark chocolate", "molasses", "cedar"], col: "#3A2318", roast: "Dark" },
];
const BREW = [["Filter / pour-over", "Medium-fine"], ["Espresso", "Fine"], ["French press", "Coarse"], ["Whole bean", "I grind myself"]];

export default function Coffee({ site }) {
  const [brew, setBrew] = useState(0);
  const [cups, setCups] = useState(2);
  const [pick, setPick] = useState(0);
  const grams = cups * 15 * 14; // two weeks
  const bag = grams <= 340 ? "340 g bag" : grams <= 700 ? "2 × 340 g bags" : "1 kg bag";
  const every = grams <= 340 ? "every 2 weeks" : grams <= 700 ? "every 2 weeks" : "every 2 weeks, plus a top-up";
  const price = grams <= 340 ? 19 : grams <= 700 ? 36 : 48;
  return (
    <div className="min-h-screen" style={{ background: C.kraft, color: C.roast, fontFamily: '"Hanken Grotesk", system-ui, sans-serif' }}>
      <header className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2" aria-label="Ember Roasters">
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><path d="M15 3c4 6-4 8 0 14 2-3 5-3 5 2a6 6 0 1 1-12 0c0-6 5-9 7-16Z" fill={C.tomato} /></svg>
          <span className="text-[22px]" style={serif}>Ember</span>
        </a>
        <nav className="hidden gap-7 text-[14px] font-semibold md:flex"><a href="#coffees">This month</a><a href="#subscribe">Subscribe</a><a href="#brew">Brew guide</a><a href="#cafe">The café</a></nav>
        <a href="#subscribe" className="rounded-full px-5 py-2.5 text-[14px] font-semibold" style={{ background: C.roast, color: C.cream }}>Start a subscription</a>
      </header>

      {/* hero */}
      <section id="top" className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-2">
        <div>
          <In><p className="inline-block -rotate-2 rounded-[4px] px-3 py-1 text-[13px] font-semibold" style={{ background: C.tomato, color: C.cream }}>Roasted Tuesday · shipped Wednesday</p></In>
          <In d={0.06}><h1 className="mt-6 text-[14vw] leading-[0.95] sm:text-[84px] lg:text-[96px]" style={serif}>Coffee from people we&rsquo;ve met, roasted in a garage in Sellwood.</h1></In>
          <In d={0.12}><p className="mt-6 max-w-lg text-[18px] leading-relaxed" style={{ color: C.mute }}>Three coffees a month, bought directly and paid for properly — we published what we paid every farm last year, $5.10 a pound on average. Delivered fresh, the week it was roasted.</p></In>
        </div>
        <div className="relative flex items-end justify-center gap-2 sm:gap-6">
          {COFFEES.map((c, i) => (
            <motion.div key={c.n} initial={{ y: 80, opacity: 0, rotate: 0 }} animate={{ y: 0, opacity: 1, rotate: [-4, 2, 5][i] }} transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 120, damping: 14 }} whileHover={{ y: -12, rotate: 0 }}>
              <Bag c={c} big={i === 1} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* coffees */}
      <section id="coffees" className="py-24" style={{ background: C.cream }}>
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <In><h2 className="text-[48px] leading-none sm:text-[64px]" style={serif}>December&rsquo;s three</h2></In>
          <div className="mt-10 flex flex-wrap gap-2">{COFFEES.map((c, i) => <button key={c.n} type="button" onClick={() => setPick(i)} className="rounded-full border-2 px-5 py-2.5 text-[15px] font-semibold" style={pick === i ? { background: c.col, borderColor: c.col, color: C.cream } : { borderColor: C.roast }}>{c.n}</button>)}</div>
          <AnimatePresence mode="wait">
            <motion.div key={pick} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
              <div className="grid place-items-center rounded-[24px] py-14" style={{ background: COFFEES[pick].col + "22" }}><Bag c={COFFEES[pick]} big /></div>
              <div>
                <p className="text-[56px] leading-none" style={serif}>{COFFEES[pick].n}</p>
                <p className="mt-2 text-[17px]" style={{ color: C.mute }}>{COFFEES[pick].o}</p>
                <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[12px]" style={{ background: C.line }}>
                  {[["Producer", COFFEES[pick].by], ["Altitude", COFFEES[pick].alt], ["Process", COFFEES[pick].pr], ["Roast", COFFEES[pick].roast]].map(([k, v]) => <div key={k} className="p-4" style={{ background: C.cream }}><dt className="text-[12px] uppercase tracking-[0.12em]" style={{ color: C.mute }}>{k}</dt><dd className="mt-1 text-[16px] font-semibold">{v}</dd></div>)}
                </dl>
                <p className="mt-8 text-[13px] uppercase tracking-[0.12em]" style={{ color: C.mute }}>Tastes like</p>
                <div className="mt-3 flex flex-wrap gap-2">{COFFEES[pick].notes.map((n) => <span key={n} className="rounded-full px-4 py-2 text-[15px]" style={{ ...serif, background: C.kraft }}>{n}</span>)}</div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* subscribe — signature */}
      <section id="subscribe" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <In><h2 className="text-[48px] leading-none sm:text-[64px]" style={serif}>Build your subscription</h2></In>
            <p className="mt-10 text-[13px] font-semibold uppercase tracking-[0.12em]">1 · How do you brew?</p>
            <div className="mt-3 grid grid-cols-2 gap-2">{BREW.map(([b, g], i) => <button key={b} type="button" onClick={() => setBrew(i)} className="rounded-[14px] border-2 p-4 text-left" style={brew === i ? { borderColor: C.roast, background: C.roast, color: C.cream } : { borderColor: C.line }}><span className="block text-[16px] font-semibold">{b}</span><span className="text-[13px] opacity-70">Grind: {g}</span></button>)}</div>
            <p className="mt-10 text-[13px] font-semibold uppercase tracking-[0.12em]">2 · Cups a day in your house</p>
            <div className="mt-3 flex items-center gap-5">
              <button type="button" onClick={() => setCups(Math.max(1, cups - 1))} className="h-12 w-12 rounded-full border-2 text-[22px]" style={{ borderColor: C.roast }} aria-label="Fewer cups">−</button>
              <div className="flex gap-1.5">{Array.from({ length: 6 }).map((_, i) => <motion.svg key={i} width="30" height="30" viewBox="0 0 30 30" animate={{ opacity: i < cups ? 1 : 0.2, y: i < cups ? 0 : 4 }}><path d="M5 10h16v8a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7Z M21 12h3a3 3 0 0 1 0 6h-3" fill="none" stroke={C.roast} strokeWidth="2" /></motion.svg>)}</div>
              <button type="button" onClick={() => setCups(Math.min(6, cups + 1))} className="h-12 w-12 rounded-full border-2 text-[22px]" style={{ borderColor: C.roast }} aria-label="More cups">+</button>
            </div>
          </div>
          <div className="self-end rounded-[24px] p-8" style={{ background: C.roast, color: C.cream }}>
            <p className="text-[13px] uppercase tracking-[0.12em] opacity-60">You&rsquo;d get</p>
            <AnimatePresence mode="wait"><motion.p key={bag + brew} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 text-[34px] leading-tight" style={serif}>{bag} {every}, {BREW[brew][1].toLowerCase() === "i grind myself" ? "whole bean" : `ground ${BREW[brew][1].toLowerCase()}`}.</motion.p></AnimatePresence>
            <p className="mt-6 text-[15px] opacity-70">About {Math.round(grams / 14)} g a day. Rotates through all three coffees unless you pin one.</p>
            <div className="mt-8 flex items-end justify-between border-t pt-6" style={{ borderColor: "rgba(246,239,226,.2)" }}>
              <p><span className="text-[56px] leading-none" style={serif}>${price}</span><span className="text-[14px] opacity-70"> / delivery</span></p>
              <button type="button" className="rounded-full px-6 py-3 text-[15px] font-semibold" style={{ background: C.tomato, color: C.cream }}>Subscribe</button>
            </div>
            <p className="mt-4 text-[13px] opacity-60">Free shipping in the US. Skip or pause from the email.</p>
          </div>
        </div>
      </section>

      {/* brew guide */}
      <section id="brew" className="py-24" style={{ background: C.cream }}>
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <In><h2 className="text-[48px] leading-none sm:text-[64px]" style={serif}>The only pour-over recipe you need</h2></In>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {[["15 g", "coffee, medium-fine, about table salt"], ["250 g", "water just off the boil, 94 °C"], ["0:00–0:45", "pour 50 g, wait. Let it bloom."], ["3:00", "finish pouring by 2:00, done by 3:00"]].map(([n, d], i) => (
              <In key={n} d={i * 0.06}><li className="h-full rounded-[18px] border-2 p-6" style={{ borderColor: C.roast }}><p className="text-[40px] leading-none" style={serif}>{n}</p><p className="mt-3 text-[15px]" style={{ color: C.mute }}>{d}</p></li></In>
            ))}
          </ol>
          <p className="mt-6 text-[14px]" style={{ color: C.mute }}>Too sour? Grind finer. Too bitter? Coarser. That&rsquo;s 90% of it.</p>
        </div>
      </section>

      {/* café */}
      <section id="cafe" className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 py-24 sm:px-8 lg:grid-cols-2">
        <Unmask src={img("1511537190424-bbbab87ac5eb", 1400)} alt="The roastery café on SE 13th" className="aspect-[4/3] rounded-[24px]" />
        <div>
          <In><h2 className="text-[48px] leading-none sm:text-[56px]" style={serif}>Come by the roastery</h2></In>
          <p className="mt-6 text-[17px] leading-relaxed">8114 SE 13th Ave, Portland<br />Wed–Sun, 7 am – 2 pm</p>
          <p className="mt-4 text-[15px]" style={{ color: C.mute }}>Free cupping every Saturday at 10. Bring your own beans and we&rsquo;ll tell you how to brew them, even if they&rsquo;re not ours.</p>
        </div>
      </section>

      <footer className="px-5 py-10 sm:px-8" style={{ background: C.roast, color: C.cream }}>
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-6">
          <p className="text-[64px] leading-none sm:text-[120px]" style={serif}>Ember</p>
          <p className="text-[13px] opacity-70">hello@emberroasters.com · @emberroasters<br />Concept project · Muhammad Bilal</p>
        </div>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}

function Bag({ c, big }) {
  return (
    <svg viewBox="0 0 120 174" className={big ? "h-auto w-[30vw] max-w-[170px]" : "h-auto w-[24vw] max-w-[130px]"} aria-label={`${c.n} coffee bag`}>
      <path d="M14 18 L106 18 L112 166 Q60 172 8 166 Z" fill="#F3E9D8" stroke={C.roast} strokeWidth="2" />
      <path d="M14 18 L22 6 L98 6 L106 18" fill="#E5D6BE" stroke={C.roast} strokeWidth="2" />
      <rect x="22" y="48" width="76" height="86" rx="4" fill={c.col} />
      <circle cx="60" cy="74" r="14" fill="none" stroke="#F3E9D8" strokeWidth="2" />
      <path d="M60 62c3 5-3 6 0 11 1.5-2 4-2 4 1.5a4 4 0 1 1-8 0c0-4.5 3-6.5 4-12.5Z" fill="#F3E9D8" />
      <text x="60" y="106" textAnchor="middle" fontSize="13" fill="#F3E9D8" fontFamily="Young Serif">{c.n.length > 9 ? c.n.split(" ").slice(-1)[0] : c.n}</text>
      <text x="60" y="122" textAnchor="middle" fontSize="7" fill="#F3E9D8" letterSpacing="1">{c.roast.toUpperCase()} · 340 G</text>
      <text x="60" y="152" textAnchor="middle" fontSize="7" fill={C.roast} letterSpacing="1.5">EMBER · PORTLAND</text>
    </svg>
  );
}
