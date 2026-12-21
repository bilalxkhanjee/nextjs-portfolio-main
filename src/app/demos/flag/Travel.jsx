"use client";
import { useState } from "react";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import { img } from "../../work/data/photos";
import { In, BackPill, ease } from "./kit";
import { DepthHero, glass, Float } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { blush: "#EADCD6", mist: "#F4EEEA", ink: "#1E2226", mute: "#6D6A6A", line: "rgba(30,34,38,.14)" };
const serif = { fontFamily: '"Cormorant Garamond", Georgia, serif' };

const REGIONS = ["Europe", "Asia", "Africa", "South America", "Oceania"];
const TRIPS = {
  Europe: [["Dolomites hut to hut", "Italy · 8 days", "$3,480", "1774192894413-9e16a8a84434", "Walk", 4.9], ["Lofoten by boat", "Norway · 6 days", "$4,120", "1590501006616-38ffdd0713ac", "Sail", 4.8], ["Slovenian lakes", "Slovenia · 5 days", "$2,260", "1634139104613-56ee22e1c0a8", "Walk", 4.9]],
  Asia: [["Hội An to Huế, slowly", "Vietnam · 9 days", "$2,980", "1559310589-2673bfe16970", "Food", 4.9], ["Kumano Kodo", "Japan · 7 days", "$4,650", "1583244685026-d8519b5e3d21", "Walk", 5.0], ["Komodo liveaboard", "Indonesia · 6 days", "$3,900", "1571502297375-0fe3ea2d1d48", "Sail", 4.7]],
  Africa: [["Atlas & desert", "Morocco · 8 days", "$2,640", "1559310589-2673bfe16970", "Walk", 4.8], ["Okavango by mokoro", "Botswana · 7 days", "$7,200", "1571502297375-0fe3ea2d1d48", "Wildlife", 4.9], ["Cape winelands", "South Africa · 6 days", "$3,100", "1583244685026-d8519b5e3d21", "Food", 4.8]],
  "South America": [["Torres del Paine W", "Chile · 7 days", "$4,380", "1774192894413-9e16a8a84434", "Walk", 4.9], ["Sacred Valley", "Peru · 8 days", "$3,560", "1590501006616-38ffdd0713ac", "Walk", 4.8], ["Galápagos small ship", "Ecuador · 8 days", "$6,900", "1571502297375-0fe3ea2d1d48", "Sail", 4.9]],
  Oceania: [["Milford & Routeburn", "New Zealand · 9 days", "$5,240", "1634139104613-56ee22e1c0a8", "Walk", 5.0], ["Tasmania east coast", "Australia · 6 days", "$3,380", "1590501006616-38ffdd0713ac", "Walk", 4.8], ["Fiji outer islands", "Fiji · 7 days", "$4,100", "1571502297375-0fe3ea2d1d48", "Sail", 4.7]],
};

export default function Travel({ site }) {
  const [region, setRegion] = useState("Europe");
  const [style, setStyle] = useState("Walk");
  const [who, setWho] = useState(2);
  return (
    <div className="min-h-screen" style={{ background: C.mist, color: C.ink, fontFamily: '"Jost", system-ui, sans-serif' }}>
      <header className="absolute inset-x-0 top-0 z-30 text-white">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-6 sm:px-10">
          <a href="#top" className="text-[22px] tracking-[0.25em]" style={serif}>WANDERLY</a>
          <nav className="hidden gap-8 text-[12px] uppercase tracking-[0.2em] md:flex"><a href="#trips">Small-group trips</a><a href="#how">How we travel</a><a href="#guides">Guides</a></nav>
          <a href="#plan" className="rounded-full border border-white/60 px-5 py-2 text-[12px] uppercase tracking-[0.2em] backdrop-blur">Call me back</a>
        </div>
      </header>

      {/* layered hero */}
      <DepthHero id="top" src={img("1774192894413-9e16a8a84434", 2400)} cut={54} className="h-[100svh] min-h-[680px]" textClass="top-[15%] text-center text-white" overlay="linear-gradient(180deg, rgba(20,24,30,.35), transparent 40%)">
        <motion.p initial={{ opacity: 0, letterSpacing: "0.8em" }} animate={{ opacity: 1, letterSpacing: "0.4em" }} transition={{ duration: 1.4, ease }} className="text-[12px] uppercase sm:text-[14px]">The world&rsquo;s most</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 60, scale: 1.05 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.6, ease, delay: 0.15 }} className="mt-3 text-[19vw] font-light uppercase leading-[0.82] tracking-[0.02em] sm:text-[17vw]" style={serif}>
          Extra<br />ordinary
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 1 }} className="mt-3 text-[9vw] font-light uppercase leading-none tracking-[0.18em] sm:text-[6vw]" style={serif}>places</motion.p>
      </DepthHero>

      {/* glass search */}
      <div className="relative z-20 mx-auto -mt-28 max-w-[1100px] px-5 sm:-mt-24 sm:px-10">
        <Float amp={4} dur={7}>
          <form id="plan" onSubmit={(e) => e.preventDefault()} className="grid items-center gap-2 rounded-[22px] p-3 text-[14px] sm:grid-cols-[1.3fr_1fr_1fr_1fr_auto]" style={glass(false)}>
            <label className="rounded-[16px] px-4 py-2"><span className="block text-[11px] uppercase tracking-[0.18em]" style={{ color: C.mute }}>Destination</span><input placeholder="Where would you like to go?" className="w-full bg-transparent outline-none placeholder:text-[#1E2226]/60" /></label>
            <label className="rounded-[16px] px-4 py-2"><span className="block text-[11px] uppercase tracking-[0.18em]" style={{ color: C.mute }}>Travel style</span><select value={style} onChange={(e) => setStyle(e.target.value)} className="w-full bg-transparent outline-none">{["Walk", "Sail", "Food", "Wildlife"].map((x) => <option key={x}>{x}</option>)}</select></label>
            <label className="rounded-[16px] px-4 py-2"><span className="block text-[11px] uppercase tracking-[0.18em]" style={{ color: C.mute }}>When</span><select className="w-full bg-transparent outline-none">{["Spring 2027", "Summer 2027", "Autumn 2027", "I'm flexible"].map((x) => <option key={x}>{x}</option>)}</select></label>
            <div className="flex items-center justify-between rounded-[16px] px-4 py-2"><span><span className="block text-[11px] uppercase tracking-[0.18em]" style={{ color: C.mute }}>Travellers</span>{who} {who === 1 ? "person" : "people"}</span><span className="flex gap-1"><button type="button" onClick={() => setWho(Math.max(1, who - 1))} className="h-7 w-7 rounded-full bg-white/70">−</button><button type="button" onClick={() => setWho(Math.min(12, who + 1))} className="h-7 w-7 rounded-full bg-white/70">+</button></span></div>
            <button className="rounded-full px-7 py-4 text-[13px] uppercase tracking-[0.2em] text-white" style={{ background: C.ink }}>Find trips</button>
          </form>
        </Float>
      </div>

      {/* top rated */}
      <section id="trips" className="mx-auto max-w-[1360px] px-5 pb-24 pt-24 sm:px-10">
        <div className="text-center">
          <svg width="34" height="34" viewBox="0 0 34 34" className="mx-auto" aria-hidden="true"><path d="M17 2 L32 17 L17 32 L2 17Z" fill="none" stroke={C.ink} strokeWidth="1" /></svg>
          <In><h2 className="mt-4 text-[48px] font-light leading-none sm:text-[64px]" style={serif}>Top rated journeys</h2></In>
          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[14px]">
            {REGIONS.map((r) => (
              <button key={r} type="button" onClick={() => setRegion(r)} className="relative pb-2" style={{ color: region === r ? C.ink : C.mute }}>{r}{region === r && <motion.span layoutId="rg" className="absolute inset-x-0 -bottom-0.5 mx-auto h-[2px] w-6 rounded-full" style={{ background: C.ink }} />}</button>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {TRIPS[region].map(([t, where, price, p, kind, rate], i) => (
              <motion.a key={region + t} href="#plan" layout initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.6, ease, delay: i * 0.08 }} className="group relative block aspect-[3/4] overflow-hidden rounded-[26px]">
                <img src={img(p, 1000)} alt={t} className="absolute inset-0 h-full w-full object-cover transition duration-[1.4s] group-hover:scale-110" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 45%, rgba(0,0,0,.6))" }} />
                <span className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-[12px] text-white" style={glass(true)}>★ {rate.toFixed(1)} · {kind}</span>
                <div className="absolute inset-x-3 bottom-3 rounded-[20px] p-4 text-white transition duration-500 group-hover:-translate-y-1" style={glass(true)}>
                  <p className="text-[26px] leading-tight" style={serif}>{t}</p>
                  <p className="mt-1 flex justify-between text-[13px] opacity-85"><span>{where}</span><span>from {price}</span></p>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      </section>

      <section id="how" className="relative overflow-hidden py-28" style={{ background: C.ink, color: C.mist }}>
        <div className="mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-10 lg:grid-cols-[1fr_1.2fr]">
          <In><h2 className="text-[48px] font-light leading-[1] sm:text-[72px]" style={serif}>Twelve people, <em>one local guide,</em> no buses.</h2></In>
          <div className="grid gap-px overflow-hidden rounded-[20px] sm:grid-cols-2" style={{ background: "rgba(244,238,234,.12)" }}>
            {[["12 max", "Every group. Usually 8."], ["86%", "of trip spend stays in the country you visit"], ["Carbon", "We fund rewilding at $40 a traveller, and say so on your invoice"], ["Guides", "Born where you're going. We pay them 30% over local rates"]].map(([n, d]) => (
              <div key={n} className="p-7" style={{ background: C.ink }}><p className="text-[40px] font-light leading-none" style={serif}>{n}</p><p className="mt-3 text-[14px] opacity-70">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="guides" className="mx-auto grid max-w-[1360px] gap-10 px-5 py-24 sm:px-10 md:grid-cols-3">
        {[["Chiara", "Dolomites", "Mountain guide, grew up in a hut her grandfather built", "1590501006616-38ffdd0713ac"], ["Kenji", "Kumano Kodo", "Former temple cook. Knows every onsen on the route", "1583244685026-d8519b5e3d21"], ["Lindiwe", "Okavango", "Polers' cooperative member, 14 years on the delta", "1571502297375-0fe3ea2d1d48"]].map(([n, r, d, p], i) => (
          <In key={n} d={i * 0.08}><div className="relative overflow-hidden rounded-[26px]"><img src={img(p, 900)} alt={`${n}, guide in ${r}`} className="aspect-[4/5] w-full object-cover" /><div className="absolute inset-x-3 bottom-3 rounded-[18px] p-4 text-white" style={glass(true)}><p className="text-[26px]" style={serif}>{n} · {r}</p><p className="text-[13px] opacity-80">{d}</p></div></div></In>
        ))}
      </section>

      <footer className="border-t" style={{ borderColor: C.line }}>
        <div className="mx-auto flex max-w-[1360px] flex-wrap justify-between gap-4 px-5 py-8 text-[13px] sm:px-10" style={{ color: C.mute }}>
          <span>Wanderly Travel Ltd · ATOL 11842 · hello@wanderly.travel · +44 20 3807 1150</span><span>Concept project · Muhammad Bilal</span>
        </div>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
