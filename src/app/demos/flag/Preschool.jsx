"use client";
import { useState } from "react";
import "@fontsource/baloo-2/500.css";
import "@fontsource/baloo-2/700.css";
import "@fontsource/caveat/600.css";
import "@fontsource-variable/nunito";
import { img } from "../../work/data/photos";
import { In, Unmask, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { cream: "#FFF7EA", paper: "#FFFDF8", ink: "#2B3A2F", mute: "#6E7A6F", gum: "#4F7A5A", sun: "#F2B33D", coral: "#E86F52", sky: "#BFDCE6", line: "rgba(43,58,47,.15)" };
const head = { fontFamily: '"Baloo 2", system-ui, sans-serif' };
const hand = { fontFamily: '"Caveat", cursive' };

const DAY = [
  [7.5, "Doors open", "Breakfast for early arrivals — porridge, fruit, toast.", C.sun],
  [9, "Morning circle", "Songs, the weather, and who has a loose tooth.", C.coral],
  [9.5, "Outside", "The veggie patch, the mud kitchen and the big climbing tree.", C.gum],
  [11.5, "Lunch", "Cooked here by Sandra. The menu goes home every Friday.", C.sun],
  [12.5, "Rest", "Sleep or quiet books. Nobody has to sleep.", C.sky],
  [14, "Projects", "This term: building a bug hotel and a cardboard tram.", C.coral],
  [16, "Afternoon tea & home time", "Pick up any time until 6. We'll tell you how their day went.", C.gum],
];
const fmt = (h) => `${Math.floor(h) > 12 ? Math.floor(h) - 12 : Math.floor(h)}:${h % 1 ? "30" : "00"} ${h >= 12 ? "pm" : "am"}`;

export default function Preschool({ site }) {
  const [t, setT] = useState(9.5);
  const cur = [...DAY].reverse().find((d) => t >= d[0]) || DAY[0];
  const [income, setIncome] = useState(120000);
  const [days, setDays] = useState(3);
  const fee = 142;
  const ccs = Math.max(0, Math.min(90, 90 - Math.max(0, Math.ceil((income - 83280) / 5000)))); // CCS estimate
  const hourlyCap = 14.29 * 10; // subsidy capped by hourly rate cap
  const subsidy = Math.min(fee, hourlyCap) * (ccs / 100);
  const gap = fee - subsidy;

  return (
    <div className="min-h-screen" style={{ background: C.cream, color: C.ink, fontFamily: '"Nunito Variable", system-ui, sans-serif' }}>
      <header className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2" aria-label="Little Oaks">
          <Leaf className="h-10 w-10" />
          <span className="text-[26px] font-bold leading-none" style={head}>Little Oaks<span className="block text-[13px] font-medium" style={{ color: C.mute }}>Early learning · Brunswick</span></span>
        </a>
        <nav className="hidden gap-7 text-[16px] font-medium md:flex" style={head}><a href="#day">Our day</a><a href="#fees">Fees</a><a href="#educators">Educators</a><a href="#visit">Visit</a></nav>
        <a href="#visit" className="rounded-full px-5 py-2.5 text-[16px] font-bold" style={{ ...head, background: C.gum, color: C.paper }}>Book a tour</a>
      </header>

      {/* hero */}
      <section id="top" className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 pb-16 pt-6 sm:px-8 lg:grid-cols-2">
        <div>
          <In><p className="text-[28px] -rotate-2" style={{ ...hand, color: C.coral }}>for children 6 weeks to 5 years</p></In>
          <In d={0.06}><h1 className="mt-2 text-[15vw] font-bold leading-[0.95] tracking-[-0.01em] sm:text-[78px] lg:text-[88px]" style={head}>
            A big backyard, <span className="relative inline-block">muddy boots<svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><motion.path d="M3 9 C 40 2, 80 13, 120 6 S 180 4, 197 8" fill="none" stroke={C.sun} strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 0.9 }} /></svg></span> and teachers who stay.
          </h1></In>
          <In d={0.12}><p className="mt-6 max-w-lg text-[18px] leading-relaxed" style={{ color: C.mute }}>58 children, 14 educators, one old oak tree. Our average educator has been here six years — longer than any child. Rated Exceeding the National Quality Standard, 2025.</p></In>
          <In d={0.18} className="mt-8 flex flex-wrap items-center gap-4"><a href="#visit" className="rounded-full px-7 py-4 text-[18px] font-bold" style={{ ...head, background: C.gum, color: C.paper }}>Come for a play</a><span className="text-[22px]" style={{ ...hand, color: C.mute }}>tours Tue & Thu, 9:30 →</span></In>
        </div>
        <div className="relative">
          <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9, ease }} className="overflow-hidden" style={{ borderRadius: "48% 52% 44% 56% / 56% 44% 56% 44%" }}>
            <img src={img("1509062522246-3755977927d7", 1200)} alt="Children painting outside" className="aspect-square w-full object-cover" />
          </motion.div>
          <Sticker className="absolute -left-2 top-6 -rotate-6" bg={C.sun}>Free Kinder<br />for 3 & 4 year olds</Sticker>
          <Sticker className="absolute -right-2 bottom-10 rotate-6" bg={C.coral} light>Places for<br />Feb 2027</Sticker>
        </div>
      </section>

      {/* day slider — signature */}
      <section id="day" className="py-20" style={{ background: C.paper }}>
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <In><h2 className="text-[48px] font-bold leading-none sm:text-[60px]" style={head}>Slide through a day</h2></In>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <div className="relative h-40">
                <svg viewBox="0 0 600 160" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true"><path d="M10 150 Q 300 -40 590 150" fill="none" stroke={C.line} strokeWidth="2" strokeDasharray="6 8" /></svg>
                {(() => { const p = (t - 7.5) / 9; const x = 10 + p * 580; const y = 150 - Math.sin(p * Math.PI) * 140; return (
                  <motion.div className="absolute" animate={{ left: `${(x / 600) * 100}%`, top: `${(y / 160) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 18 }} style={{ x: "-50%", y: "-50%" }}>
                    <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">{Array.from({ length: 8 }).map((_, i) => <line key={i} x1="26" y1="26" x2={26 + 24 * Math.cos((i * Math.PI) / 4)} y2={26 + 24 * Math.sin((i * Math.PI) / 4)} stroke={C.sun} strokeWidth="3" strokeLinecap="round" />)}<circle cx="26" cy="26" r="13" fill={C.sun} /></svg>
                  </motion.div>); })()}
              </div>
              <input type="range" min={7.5} max={16.5} step={0.5} value={t} onChange={(e) => setT(+e.target.value)} className="mt-2 w-full accent-[#4F7A5A]" aria-label="Time of day" />
              <div className="mt-2 flex justify-between text-[14px]" style={{ color: C.mute }}><span>7:30 am</span><span>12 pm</span><span>4:30 pm</span></div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={cur[1]} initial={{ opacity: 0, y: 14, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="rounded-[28px] p-8" style={{ background: cur[3] + "33" }}>
                <p className="text-[28px]" style={{ ...hand, color: C.mute }}>{fmt(t)}</p>
                <p className="mt-1 text-[38px] font-bold leading-none" style={head}>{cur[1]}</p>
                <p className="mt-3 text-[17px] leading-relaxed">{cur[2]}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* fees — CCS estimator */}
      <section id="fees" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <In><h2 className="text-[48px] font-bold leading-none sm:text-[60px]" style={head}>What would it actually cost?</h2></In>
            <p className="mt-4 text-[17px]" style={{ color: C.mute }}>Our daily fee is ${fee}, including meals, nappies and sunscreen. Most families pay much less after the Child Care Subsidy.</p>
            <label className="mt-10 block text-[16px] font-bold" style={head}>Combined family income: ${income.toLocaleString()}<input type="range" min={40000} max={400000} step={5000} value={income} onChange={(e) => setIncome(+e.target.value)} className="mt-3 w-full accent-[#4F7A5A]" /></label>
            <p className="mt-8 text-[16px] font-bold" style={head}>Days a week</p>
            <div className="mt-3 flex gap-2">{[1, 2, 3, 4, 5].map((d) => <button key={d} type="button" onClick={() => setDays(d)} className="h-12 w-12 rounded-full text-[18px] font-bold" style={{ ...head, ...(days === d ? { background: C.gum, color: C.paper } : { background: C.paper }) }}>{d}</button>)}</div>
          </div>
          <div className="self-end rounded-[32px] p-8 sm:p-10" style={{ background: C.gum, color: C.paper }}>
            <p className="text-[24px]" style={hand}>your estimate</p>
            <div className="mt-4 grid grid-cols-2 gap-6">
              <div><p className="text-[14px] opacity-75">Subsidy</p><p className="text-[44px] font-bold leading-none" style={head}>{ccs}%</p></div>
              <div><p className="text-[14px] opacity-75">You pay per day</p><motion.p key={Math.round(gap)} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} className="text-[44px] font-bold leading-none" style={head}>${gap.toFixed(2)}</motion.p></div>
            </div>
            <div className="mt-8 border-t pt-6" style={{ borderColor: "rgba(255,253,248,.25)" }}><p className="text-[14px] opacity-75">Per fortnight, {days} {days === 1 ? "day" : "days"} a week</p><p className="text-[64px] font-bold leading-none" style={head}>${(gap * days * 2).toFixed(0)}</p></div>
            <p className="mt-6 text-[13px] opacity-75">An estimate only, using 2026 subsidy rates. Your real rate comes from Centrelink. We&rsquo;ll help you apply.</p>
          </div>
        </div>
      </section>

      {/* educators */}
      <section id="educators" className="py-24" style={{ background: C.paper }}>
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <In><h2 className="text-[48px] font-bold leading-none sm:text-[60px]" style={head}>The grown-ups</h2></In>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[["Mel", "Centre director · 11 years here", "Knows every child's name and their dog's name", "1577896851231-70ef18881754"], ["Arjun", "Kinder teacher · 7 years", "Brings his guitar on Fridays", "1780844824566-2fb198a6b93c"], ["Sandra", "Cook · 9 years", "Famous for her lentil bolognese", "1509062522246-3755977927d7"], ["Lily", "Nursery lead · 5 years", "Babies' room, and very good at peekaboo", "1577896851231-70ef18881754"]].map(([n, r, f, p], i) => (
              <In key={n} d={i * 0.06}><div className="rounded-[28px] p-3" style={{ background: [C.sun, C.coral, C.sky, C.gum][i] + "40" }}>
                <div className="aspect-square overflow-hidden rounded-[22px]"><img src={img(p, 700)} alt={n} className="h-full w-full object-cover" /></div>
                <p className="mt-4 px-2 text-[28px] font-bold leading-none" style={head}>{n}</p>
                <p className="px-2 text-[14px]" style={{ color: C.mute }}>{r}</p>
                <p className="px-2 pb-3 pt-2 text-[22px] leading-tight" style={hand}>{f}</p>
              </div></In>
            ))}
          </div>
        </div>
      </section>

      {/* parents */}
      <section className="mx-auto grid max-w-[1240px] gap-6 px-5 py-20 sm:px-8 md:grid-cols-2">
        {[["Our daughter cried every morning at her last centre. Here she runs in and forgets to say goodbye.", "Hannah, mum of Isla (3)"], ["The daily photos and notes on the app are lovely, but what we really value is that the same faces are still here two years later.", "Tom & Priya, parents of Dev (4)"]].map(([q, n], i) => (
          <In key={n}><figure className={`rounded-[32px] border-2 border-dashed p-8 ${i ? "md:rotate-1" : "md:-rotate-1"}`} style={{ borderColor: C.gum }}><blockquote className="text-[22px] leading-relaxed">&ldquo;{q}&rdquo;</blockquote><figcaption className="mt-4 text-[24px]" style={{ ...hand, color: C.gum }}>{n}</figcaption></figure></In>
        ))}
      </section>

      {/* visit */}
      <section id="visit" className="py-20" style={{ background: C.sun }}>
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <div><h2 className="text-[48px] font-bold leading-none sm:text-[64px]" style={head}>Come for a play</h2><p className="mt-4 text-[18px]">Tours are Tuesday and Thursday at 9:30. Bring your little one — they&rsquo;ll be in the sandpit before we&rsquo;ve finished talking.</p><p className="mt-6 text-[16px]">42 Albert Street, Brunswick VIC 3056 · (03) 9387 6620</p></div>
          <form onSubmit={(e) => e.preventDefault()} className="grid gap-3 rounded-[28px] p-6 sm:p-8" style={{ background: C.paper }}>
            {["Your name", "Child's name & age", "Phone or email"].map((l) => <input key={l} placeholder={l} className="rounded-[14px] border-2 px-4 py-3.5 text-[16px] outline-none focus:border-[#4F7A5A]" style={{ borderColor: C.line }} />)}
            <div className="flex gap-2">{["Tue", "Thu"].map((d) => <label key={d} className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[14px] border-2 py-3 font-bold" style={{ ...head, borderColor: C.line }}><input type="radio" name="d" defaultChecked={d === "Tue"} /> {d} 9:30</label>)}</div>
            <button className="mt-2 rounded-full py-4 text-[18px] font-bold" style={{ ...head, background: C.gum, color: C.paper }}>Book our tour</button>
          </form>
        </div>
      </section>
      <footer className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4 px-5 py-8 text-[14px] sm:px-8" style={{ color: C.mute }}>
        <span>Little Oaks Early Learning · Approved provider PR-40021184 · We acknowledge the Wurundjeri people, the Traditional Owners of this land.</span><span>Concept project · Muhammad Bilal</span>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}

function Leaf({ className }) {
  return <svg viewBox="0 0 40 40" className={className} aria-hidden="true"><path d="M20 36V18" stroke="#2B3A2F" strokeWidth="2" strokeLinecap="round" /><path d="M20 20c-9 0-13-6-12-14 7 0 12 4 12 14Zm0-2c8-1 12-7 11-14-7 1-11 6-11 14Z" fill="#4F7A5A" /><circle cx="20" cy="34" r="4" fill="#F2B33D" /></svg>;
}
function Sticker({ children, className, bg, light }) {
  return <motion.div drag dragElastic={0.4} dragSnapToOrigin whileHover={{ scale: 1.06 }} className={`cursor-grab rounded-[20px] px-5 py-3 text-center text-[18px] font-bold leading-tight shadow-lg ${className}`} style={{ ...head, background: bg, color: light ? "#FFFDF8" : "#2B3A2F" }}>{children}</motion.div>;
}
