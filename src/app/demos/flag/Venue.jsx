"use client";
import { useEffect, useState } from "react";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/karla/400.css";
import { img } from "../../work/data/photos";
import { In, Unmask, BackPill, ease } from "./kit";
import { DepthHero, glass } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { cream: "#F5F0E6", ink: "#2C2A22", mute: "#7D7766", sage: "#7C8A6A", gold: "#B48A4E", line: "rgba(44,42,34,.14)" };
const serif = { fontFamily: '"Cormorant Garamond", Georgia, serif' };

export default function Venue({ site }) {
  const [months, setMonths] = useState([]);
  const [m, setM] = useState(0);
  const [pick, setPick] = useState(null);
  const [guests, setGuests] = useState(120);
  useEffect(() => {
    const out = []; const d = new Date(); d.setDate(1);
    for (let i = 0; i < 12; i++) { const x = new Date(d.getFullYear(), d.getMonth() + 4 + i, 1); out.push(x); }
    setMonths(out);
  }, []);
  const month = months[m];
  const sats = month ? Array.from({ length: 31 }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)).filter((x) => x.getMonth() === month.getMonth() && [5, 6, 0].includes(x.getDay())) : [];
  const booked = (x) => (x.getDate() * 7 + x.getMonth() * 3) % 5 < 3;
  const peak = month && [4, 5, 8, 9].includes(month.getMonth());
  const fee = (pick && pick.getDay() === 6 ? (peak ? 18500 : 14500) : peak ? 12500 : 9800) + Math.max(0, guests - 100) * 42;
  return (
    <div className="min-h-screen" style={{ background: C.cream, color: C.ink, fontFamily: '"Karla", system-ui, sans-serif' }}>
      <header className="absolute inset-x-0 top-0 z-30 text-white"><div className="mx-auto flex max-w-[1340px] items-center justify-between px-5 py-6 sm:px-10"><nav className="hidden gap-7 text-[13px] uppercase tracking-[0.2em] md:flex"><a href="#dates">Dates</a><a href="#grounds">Grounds</a></nav><a href="#top" className="text-[26px] italic" style={serif}>The Orchard</a><a href="#dates" className="rounded-full px-5 py-2 text-[13px] uppercase tracking-[0.15em]" style={glass(true)}>Check a date</a></div></header>
      <DepthHero id="top" src={img("1510076857177-7470076d4098", 2400)} cut={60} className="h-[100svh] min-h-[640px]" textClass="top-[18%] text-center text-white" overlay="linear-gradient(180deg, rgba(30,26,18,.4), transparent 50%)">
        <p className="text-[13px] uppercase tracking-[0.4em]">Napa Valley · est. 1911</p>
        <h1 className="mt-4 text-[22vw] font-light uppercase leading-[0.8] tracking-[0.02em] sm:text-[18vw]" style={serif}>Orchard</h1>
        <p className="mt-4 text-[22px] italic sm:text-[28px]" style={serif}>one wedding a weekend, under 300 apple trees</p>
      </DepthHero>

      <section id="dates" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-10">
        <In><h2 className="text-[52px] font-light leading-none sm:text-[72px]" style={serif}>Is your date free?</h2></In>
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">{months.map((x, i) => <button key={i} type="button" onClick={() => { setM(i); setPick(null); }} className="shrink-0 rounded-full border px-4 py-2 text-[14px]" style={m === i ? { background: C.ink, color: C.cream, borderColor: C.ink } : { borderColor: C.line }}>{x.toLocaleDateString("en-US", { month: "short", year: "2-digit" })}</button>)}</div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {sats.map((x) => { const b = booked(x); const on = pick && +pick === +x; return (
              <button key={+x} type="button" disabled={b} onClick={() => setPick(x)} className="rounded-[14px] border p-4 text-left transition disabled:cursor-not-allowed" style={on ? { background: C.sage, color: "#fff", borderColor: C.sage } : b ? { borderColor: C.line, opacity: 0.35, textDecoration: "line-through" } : { borderColor: C.line, background: "#fff" }}>
                <span className="block text-[12px] uppercase tracking-[0.15em]">{x.toLocaleDateString("en-US", { weekday: "short" })}</span><span className="text-[34px] font-light leading-none" style={serif}>{x.getDate()}</span><span className="block text-[12px]">{b ? "Booked" : "Available"}</span>
              </button>); })}
          </div>
          <div className="self-start rounded-[24px] p-8" style={{ background: C.ink, color: C.cream }}>
            <p className="text-[12px] uppercase tracking-[0.2em] opacity-60">{pick ? pick.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "Pick a date"}</p>
            <label className="mt-6 block text-[14px]">Guests: {guests}<input type="range" min={40} max={220} step={10} value={guests} onChange={(e) => setGuests(+e.target.value)} className="mt-3 w-full accent-[#B48A4E]" /></label>
            <AnimatePresence mode="wait"><motion.p key={fee} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 text-[56px] font-light leading-none" style={serif}>${fee.toLocaleString()}</motion.p></AnimatePresence>
            <p className="mt-2 text-[14px] opacity-70">Venue for the weekend: Friday rehearsal, Saturday wedding, Sunday brunch. {peak ? "Peak season." : "Off-peak."} Catering separate, from $95 a head.</p>
            <button type="button" disabled={!pick} className="mt-8 w-full rounded-full py-4 text-[14px] uppercase tracking-[0.15em] disabled:opacity-40" style={{ background: C.gold, color: "#fff" }}>Hold this date for 7 days</button>
          </div>
        </div>
      </section>

      <section id="grounds" className="mx-auto grid max-w-[1340px] gap-5 px-5 pb-24 sm:px-10 md:grid-cols-12">
        <Unmask src={img("1712314947761-a8d718bd8c32", 1400)} alt="Ceremony in the orchard rows" className="aspect-[4/3] rounded-[20px] md:col-span-7" />
        <div className="flex flex-col justify-end md:col-span-5"><In><p className="text-[34px] font-light italic leading-snug sm:text-[42px]" style={serif}>&ldquo;Ceremony between the Gravensteins, dinner in the 1911 packing barn, dancing until 11, then the bonfire.&rdquo;</p></In><p className="mt-5 text-[14px]" style={{ color: C.mute }}>— Hattie Lund, fourth-generation owner</p></div>
        <div className="grid grid-cols-3 gap-4 md:col-span-12">{[["300", "apple trees, planted 1911–1958"], ["220", "guests in the barn"], ["14", "beds in the farmhouse"]].map(([n, l]) => <div key={l} className="border-t pt-4" style={{ borderColor: C.ink }}><p className="text-[44px] font-light leading-none" style={serif}>{n}</p><p className="text-[14px]" style={{ color: C.mute }}>{l}</p></div>)}</div>
      </section>
      <footer className="border-t" style={{ borderColor: C.line }}><div className="mx-auto flex max-w-[1340px] flex-wrap justify-between gap-3 px-5 py-8 text-[13px] sm:px-10" style={{ color: C.mute }}><span>The Orchard · 2240 Dry Creek Rd, Napa CA 94558 · (707) 226-1911</span><span>Concept project · Muhammad Bilal</span></div></footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
