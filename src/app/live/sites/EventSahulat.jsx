"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

// Coded from the "Variant H — Immersive" Figma design (Event Sahulat).
// Every image is taken from the design file. Desktop sizes follow the 1920px
// canvas through --u; the phone layout is my own.
const A = (f) => `/live/event-sahulat/${f}`;
const GOLD = "#b48a3c", INK = "#141210", GREY = "#6f675d", CREAM = "#f7f4ef", SAND = "#efe7dd";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const S = { fontFamily: "'Instrument Serif', Georgia, serif", fontWeight: 400 };
const I = { ...S, fontStyle: "italic", color: GOLD };
const up = { initial: { opacity: 0, y: 34 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } };

const CSS = `
.es{--u:calc(min(100vw,1920px)/1920);font-family:Inter,system-ui,sans-serif;background:${CREAM};color:${INK};overflow-x:hidden}
.es .px{padding-left:20px;padding-right:20px}
@media(min-width:640px){.es .px{padding-left:40px;padding-right:40px}}
@media(min-width:1024px){.es .px{padding-left:calc(133*var(--u));padding-right:calc(133*var(--u))}}
.es .noscroll::-webkit-scrollbar{display:none}.es .noscroll{scrollbar-width:none}
@keyframes esMarq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes esSpin{to{transform:rotate(360deg)}}
`;
const Eyebrow = ({ children, light, className = "" }) => <p className={`font-medium uppercase tracking-[0.02em] ${className}`} style={{ fontSize: fs(17.33, 11), color: light ? "#fff" : INK }}>{children}</p>;
const Arrow = ({ size = 14, rot = 0 }) => <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ transform: `rotate(${rot}deg)` }}><path d="M7 17 17 7M8 7h9v9" /></svg>;

function Loader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => { let v = 0; const t = setInterval(() => { v = Math.min(100, v + 7 + Math.random() * 12); setN(Math.round(v)); if (v >= 100) { clearInterval(t); setTimeout(() => setDone(true), 350); } }, 70); return () => clearInterval(t); }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div exit={{ y: "-100%" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-0 z-[100] grid place-items-center" style={{ background: CREAM }}>
          <div className="text-center">
            <img src={A("logo.png")} alt="Event Sahulat" className="mx-auto w-[150px]" />
            <p className="mt-6 font-medium" style={{ fontSize: 14, color: INK }}>Loading your celebration — {n}%</p>
            <div className="mx-auto mt-3 h-px w-48 bg-black/10"><div className="h-full" style={{ width: `${n}%`, background: GOLD }} /></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const NAV = ["Services", "Occasions", "Vendors", "For business"];
function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 600); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "bg-[#141210]/85 backdrop-blur-md" : ""}`}>
      <div className="px flex items-center justify-between" style={{ height: "max(70px, calc(143 * var(--u)))" }}>
        <a href="#top"><img src={A("logo.png")} alt="Event Sahulat" style={{ width: "max(110px, calc(179 * var(--u)))" }} /></a>
        <nav className="hidden items-center text-white lg:flex" style={{ gap: u(80), marginLeft: u(170) }}>
          {NAV.map((l) => <a key={l} href={`#${l.split(" ")[0].toLowerCase()}`} className="font-medium opacity-90 transition hover:opacity-100" style={{ fontSize: fs(18.67, 14) }}>{l}</a>)}
        </nav>
        <a href="#for" className="group hidden items-center gap-3 rounded-full bg-white font-semibold lg:flex" style={{ fontSize: fs(18.67, 14), padding: `${u(10)} ${u(10)} ${u(10)} ${u(30)}` }}>Book an event<span className="grid place-items-center rounded-full text-white transition group-hover:rotate-45" style={{ background: GOLD, width: u(40), height: u(40) }}><Arrow /></span></a>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#141210] lg:hidden">{open ? "✕" : "☰"}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-4 grid gap-1 rounded-2xl p-3 text-white lg:hidden" style={{ background: "rgba(20,18,16,.95)" }}>
            {NAV.map((l) => <a key={l} onClick={() => setOpen(false)} href={`#${l.split(" ")[0].toLowerCase()}`} className="rounded-lg px-3 py-3 text-[16px]">{l}</a>)}
            <a href="#for" onClick={() => setOpen(false)} className="mt-1 rounded-full bg-white px-3 py-3 text-center font-semibold text-[#141210]">Book an event</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden text-white" style={{ height: "max(640px, calc(1227 * var(--u)))" }}>
      <motion.img initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }} src={A("hero.jpg")} alt="Couple on a decorated wedding stage" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(0,0,0,.45) 0%,rgba(0,0,0,.05) 35%,rgba(0,0,0,.25) 65%,rgba(0,0,0,.55) 100%)" }} />
      <div className="px relative flex justify-between gap-4" style={{ paddingTop: "max(90px, calc(160 * var(--u)))" }}>
        <Eyebrow light>(01) — Event Sahulat · Pakistan’s premium event marketplace</Eyebrow>
        <Eyebrow light className="hidden text-right lg:block">Karachi · Lahore · Islamabad · +5 cities</Eyebrow>
      </div>
      <a href="#for" className="absolute grid place-items-center" style={{ right: "max(20px, calc(133 * var(--u)))", top: "max(150px, calc(430 * var(--u)))", width: "max(96px, calc(160 * var(--u)))", height: "max(96px, calc(160 * var(--u)))" }}>
        <svg viewBox="0 0 100 100" className="absolute inset-0" style={{ animation: "esSpin 18s linear infinite" }}><circle cx="50" cy="50" r="48" fill="none" stroke="#fff" strokeOpacity=".7" strokeDasharray="1 4" /></svg>
        <span className="grid place-items-center rounded-full text-center leading-[0.95] transition hover:scale-105" style={{ ...S, fontStyle: "italic", background: GOLD, width: "78%", height: "78%", fontSize: fs(32, 20) }}>Book<br />now</span>
      </a>
      <div className="px absolute inset-x-0 bottom-0 grid gap-8 pb-10 lg:grid-cols-[1fr_calc(400*var(--u))] lg:items-end" style={{ paddingBottom: "max(32px, calc(97 * var(--u)))" }}>
        <motion.h1 initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1, ease: [0.22, 1, 0.36, 1] }} className="leading-[0.88] tracking-[-0.02em]" style={{ ...S, fontSize: fs(234.67, 70) }}>Shaadi,<br /><em className="italic">made sahulat.</em></motion.h1>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, duration: 0.9 }} className="hidden sm:block" style={{ marginBottom: u(28) }}>
          <p className="leading-[1.45]" style={{ fontSize: fs(20, 15) }}>Venues, caterers, photographers, cars and cards — compared side by side, booked in minutes, confirmed in writing.</p>
          <a href="#about" className="mt-6 inline-flex items-center gap-3 font-medium" style={{ fontSize: fs(17.33, 13) }}><span className="grid h-9 w-9 place-items-center rounded-full border border-white/50"><Arrow rot={135} /></span>Scroll to explore</a>
        </motion.div>
      </div>
    </section>
  );
}

const Pill = ({ src, w }) => <motion.img initial={{ width: 0, opacity: 0 }} whileInView={{ width: `max(${w * 0.42}px, calc(${w} * var(--u)))`, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} src={A(src)} alt="" className="mx-[0.12em] inline-block rounded-full object-cover align-middle" style={{ height: "max(54px, calc(128 * var(--u)))", marginTop: "-0.16em" }} />;
function About() {
  return (
    <section id="about" className="px" style={{ paddingTop: "max(64px, calc(200 * var(--u)))" }}>
      <div className="flex justify-between gap-4"><Eyebrow>(02) — About</Eyebrow><Eyebrow className="text-right">“Sahulat” = ease, in Urdu</Eyebrow></div>
      <motion.p {...up} className="leading-[1.05] tracking-[-0.02em]" style={{ ...S, fontSize: fs(149.33, 44), marginTop: "max(28px, calc(70 * var(--u)))" }}>
        Sahulat means <Pill src="mehndi.jpg" w={253} /> <em style={I}>ease.</em><br className="hidden lg:block" /> One place for the <Pill src="stage.jpg" w={307} /> marquee,<br className="hidden lg:block" /> the menu, <Pill src="buffet.jpg" w={253} /> the camera, <Pill src="photo.jpg" w={200} /><br className="hidden lg:block" /> the car <Pill src="car.jpg" w={253} /> and the cards <Pill src="cards.jpg" w={200} /><br className="hidden lg:block" /> — compared honestly,<br /><em style={I}>confirmed in writing.</em>
      </motion.p>
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4" style={{ marginTop: "max(48px, calc(130 * var(--u)))", paddingBottom: "max(56px, calc(150 * var(--u)))" }}>
        {[["3,200+", "verified businesses"], ["18,500+", "events delivered"], ["8", "cities, one standard"], ["4.9", "average rating"]].map(([n, l]) => (
          <motion.div {...up} key={l} className="border-t border-black/10 pt-5 lg:mr-[calc(30*var(--u))]">
            <p className="leading-none" style={{ ...S, fontSize: fs(85.33, 46) }}>{n}</p>
            <p className="mt-3" style={{ fontSize: fs(18.67, 14), color: GREY }}>{l}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const WORDS = ["Mehndi", "Barat", "Walima", "Nikkah", "Mayoun", "Aqiqah"];
function Marquee() {
  return (
    <div className="overflow-hidden" style={{ background: SAND, padding: "max(14px, calc(28 * var(--u))) 0" }}>
      <div className="flex w-max items-center" style={{ animation: "esMarq 30s linear infinite" }}>
        {[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => (
          <span key={i} className="flex items-center" style={{ fontSize: fs(85.33, 40) }}>
            <span style={i % 2 ? I : S}>{w}</span><span className="mx-[0.45em] text-[0.35em]" style={{ color: GOLD }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const SERVICES = [["Venues & Marquees", "1,200+ listings", "Halls · Marquees · Farmhouses", "stage.jpg"], ["Catering", "800+ listings", "Desi · BBQ · Continental", "buffet.jpg"], ["Photography & Video", "600+ listings", "Cinematic · Candid · Drone", "photo.jpg"], ["Car Rental", "350+ listings", "Luxury · Vintage · Coaster", "car.jpg"], ["Card Printing", "200+ listings", "Foiling · Box cards · Digital", "cards.jpg"]];
function Services() {
  const [act, setAct] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const box = useRef(null);
  useEffect(() => { const r = box.current.getBoundingClientRect(); setPos({ x: r.width * 0.5, y: r.height * 0.36 }); }, []);
  const move = (e) => { const r = box.current.getBoundingClientRect(); setPos({ x: e.clientX - r.left, y: e.clientY - r.top }); };
  return (
    <section id="services" className="px" style={{ paddingTop: "max(64px, calc(185 * var(--u)))", paddingBottom: "max(64px, calc(220 * var(--u)))" }}>
      <Eyebrow>(03) — Services</Eyebrow>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_calc(455*var(--u))] lg:items-end">
        <motion.h2 {...up} className="leading-[0.95] tracking-[-0.02em]" style={{ ...S, fontSize: fs(128, 50) }}>Five ways we<br /><em style={I}>make it easy</em></motion.h2>
        <motion.p {...up} className="leading-[1.5]" style={{ fontSize: fs(21.33, 15), color: GREY }}>From the marquee to the mithai boxes — real per-head pricing and live availability on one platform.</motion.p>
      </div>
      <div ref={box} onMouseMove={move} className="relative" style={{ marginTop: "max(40px, calc(100 * var(--u)))" }}>
        {SERVICES.map(([t, n, d], i) => (
          <a key={t} href="#featured" onMouseEnter={() => setAct(i)} className="grid grid-cols-[34px_1fr] items-center gap-y-2 border-t border-black/15 last:border-b lg:grid-cols-[calc(123*var(--u))_1fr_calc(330*var(--u))_auto]" style={{ padding: "max(16px, calc(26 * var(--u))) 0" }}>
            <span className="font-medium" style={{ fontSize: fs(18.67, 13), color: act === i ? GOLD : GREY }}>0{i + 1}</span>
            <span className="leading-[1.05] transition-colors duration-300" style={{ ...(act === i ? I : S), fontSize: fs(122.67, 40) }}>{t}</span>
            <span className="col-start-2 lg:col-start-auto"><b className="block font-semibold" style={{ fontSize: fs(18.67, 14) }}>{n}</b><span style={{ fontSize: fs(17.33, 13), color: GREY }}>{d}</span></span>
            <span className="hidden place-items-center rounded-full border transition-all duration-300 lg:grid" style={{ width: u(66), height: u(66), background: act === i ? GOLD : "transparent", color: act === i ? "#fff" : INK, borderColor: act === i ? GOLD : "rgba(0,0,0,.2)" }}><Arrow size={16} /></span>
          </a>
        ))}
        <motion.div className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block" animate={{ x: pos.x - 170, y: pos.y - 120 }} transition={{ type: "spring", stiffness: 160, damping: 20 }} style={{ width: u(352), height: u(240) }}>
          <AnimatePresence mode="wait">
            <motion.img key={act} src={A(SERVICES[act][3])} alt="" initial={{ opacity: 0, rotate: -8, scale: 0.9 }} animate={{ opacity: 1, rotate: 6, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35 }} className="h-full w-full rounded-[14px] object-cover shadow-2xl" />
          </AnimatePresence>
          <span className="absolute -bottom-6 right-6 grid place-items-center rounded-full bg-[#141210] font-semibold text-white" style={{ width: u(96), height: u(96), fontSize: fs(18.67, 13) }}>View ↗</span>
        </motion.div>
      </div>
    </section>
  );
}

const OCC = [["Mayoun", "Haldi, ubtan and dholki nights", "mayoun.jpg"], ["Mehndi", "Gota, marigold and stage lighting", "mehndi.jpg"], ["Nikkah", "Intimate courtyards and cards", "nikkah.jpg"], ["Barat", "Marquee, car and catering for all", "barat.jpg"], ["Walima", "Reception halls with degi menus", "walima.jpg"], ["Corporate", "Launches, conferences, dinners", "corporate.jpg"], ["Birthdays", "Theme setups and cake tables", "birthdays.jpg"]];
function Occasions() {
  const ref = useRef(null);
  const [drag, setDrag] = useState(null);
  const [cur, setCur] = useState({ x: 0, y: 0, on: false });
  const go = (d) => ref.current.scrollBy({ left: d * ref.current.firstElementChild.getBoundingClientRect().width * 1.07, behavior: "smooth" });
  return (
    <section id="occasions" style={{ background: SAND, paddingTop: "max(64px, calc(150 * var(--u)))", paddingBottom: "max(64px, calc(200 * var(--u)))" }}>
      <div className="px">
        <Eyebrow>(04) — Occasions</Eyebrow>
        <div className="flex items-end justify-between gap-6">
          <motion.h2 {...up} className="mt-6 leading-[0.95] tracking-[-0.02em]" style={{ ...S, fontSize: fs(170.67, 54) }}>Every function,<br /><em style={I}>every feeling.</em></motion.h2>
          <div className="hidden gap-3 sm:flex">
            <button aria-label="Previous" onClick={() => go(-1)} className="grid place-items-center rounded-full border border-black/25 transition hover:bg-white" style={{ width: "max(48px, calc(56 * var(--u)))", height: "max(48px, calc(56 * var(--u)))" }}>←</button>
            <button aria-label="Next" onClick={() => go(1)} className="grid place-items-center rounded-full bg-[#141210] text-white transition hover:opacity-80" style={{ width: "max(48px, calc(56 * var(--u)))", height: "max(48px, calc(56 * var(--u)))" }}>→</button>
          </div>
        </div>
      </div>
      <div ref={ref} className="noscroll relative mt-12 flex cursor-none select-none overflow-x-auto px-5 sm:px-10 lg:px-[calc(133*var(--u))]" style={{ marginTop: "max(40px, calc(100 * var(--u)))", gap: "max(16px, calc(40 * var(--u)))" }}
        onMouseMove={(e) => { setCur({ x: e.clientX, y: e.clientY, on: true }); if (drag) ref.current.scrollLeft = drag.s - (e.clientX - drag.x); }}
        onMouseLeave={() => { setCur((c) => ({ ...c, on: false })); setDrag(null); }}
        onMouseDown={(e) => setDrag({ x: e.clientX, s: ref.current.scrollLeft })} onMouseUp={() => setDrag(null)}>
        {OCC.map(([t, d, img], i) => (
          <div key={t} className="shrink-0" style={{ width: "max(250px, calc(587 * var(--u)))" }}>
            <div className="overflow-hidden rounded-[18px]" style={{ aspectRatio: "587/747" }}><img draggable={false} src={A(img)} alt={`${t} event setup`} className="h-full w-full object-cover transition duration-700 hover:scale-105" /></div>
            <div className="mt-4 flex items-baseline justify-between"><span style={{ ...(t === "Barat" ? I : S), fontSize: fs(58.67, 30) }}>{t}</span><span className="font-medium" style={{ fontSize: fs(17.33, 12), color: GREY }}>0{i + 1}/07</span></div>
            <p className="mt-1" style={{ fontSize: fs(18.67, 14), color: GREY }}>{d}</p>
          </div>
        ))}
      </div>
      {cur.on && <div className="pointer-events-none fixed z-50 hidden place-items-center rounded-full text-white lg:grid" style={{ left: cur.x - 52, top: cur.y - 52, width: 104, height: 104, background: GOLD, ...S, fontStyle: "italic", fontSize: 30 }}>Drag</div>}
    </section>
  );
}

function Count({ v }) {
  const ref = useRef(null);
  const m = v.match(/^(\D*)([\d,]+)(.*)$/);
  const target = m ? parseInt(m[2].replace(/,/g, ""), 10) : 0;
  const [n, setN] = useState(target);
  useEffect(() => {
    const el = ref.current; if (!el || !m) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now(); const tick = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / 1300)); setN(Math.round(target * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
    }); io.observe(el); return () => io.disconnect();
  }, []); // eslint-disable-line
  return <span ref={ref}>{m ? `${m[1]}${n.toLocaleString("en-US")}${m[3]}` : v}</span>;
}
const NUMS = [["3,200+", "Verified businesses", "Papers, portfolio and pricing checked before going live"], ["18,500+", "Events delivered", "Shaadi to corporate, across the country"], ["8", "Cities, one standard", "Karachi to Peshawar — same rules, same flow"], ["PKR 0", "Agent markup", "You pay the provider’s published price"]];
function Numbers() {
  return (
    <section className="px grid gap-10 lg:grid-cols-[calc(905*var(--u))_1fr] lg:gap-[calc(55*var(--u))]" style={{ paddingTop: "max(64px, calc(240 * var(--u)))", paddingBottom: "max(64px, calc(240 * var(--u)))" }}>
      <div>
        <Eyebrow>(05) — In numbers</Eyebrow>
        <div className="mt-10" style={{ marginTop: "max(30px, calc(70 * var(--u)))" }}>
          {NUMS.map(([n, t, d]) => (
            <motion.div {...up} key={t} className="grid grid-cols-1 items-center gap-2 border-t border-black/10 sm:grid-cols-[calc(512*var(--u))_1fr]" style={{ padding: "max(14px, calc(30 * var(--u))) 0" }}>
              <span className="leading-none" style={{ ...S, fontSize: fs(146.67, 60) }}><Count v={n} /></span>
              <span><b className="block font-semibold" style={{ fontSize: fs(22.67, 16) }}>{t}</b><span style={{ fontSize: fs(18.67, 14), color: GREY }}>{d}</span></span>
            </motion.div>
          ))}
        </div>
      </div>
      <motion.div {...up} className="relative overflow-hidden rounded-[22px]" style={{ aspectRatio: "693/1013" }}>
        <img src={A("stat.jpg")} alt="The Pearl Marquee at night" className="h-full w-full object-cover" />
        <div className="absolute flex items-center gap-3 rounded-[12px] bg-white shadow-lg" style={{ left: "max(14px, calc(22 * var(--u)))", bottom: "max(14px, calc(22 * var(--u)))", padding: "max(10px, calc(14 * var(--u))) max(14px, calc(22 * var(--u)))" }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke={GOLD} strokeWidth="2"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
          <span><b className="block font-semibold" style={{ fontSize: fs(18.67, 13) }}>Shahnawaz Grand Marquee</b><span style={{ fontSize: fs(16, 11), color: GREY }}>Lahore · ★ 4.9 · from PKR 2,450/head</span></span>
        </div>
      </motion.div>
    </section>
  );
}

const FEAT = [["Shahnawaz Grand Marquee", "Venue · Lahore", "from PKR 2,450 / head", "4.9", "stage.jpg"], ["Zaiqa Royal Caterers", "Catering · Karachi", "from PKR 1,850 / head", "4.8", "zaiqa.jpg"], ["Noor Films & Photography", "Photography · Islamabad", "from PKR 145,000 / event", "5.0", "noor.jpg"]];
function Featured() {
  return (
    <section id="vendors" className="px border-t border-black/5" style={{ paddingTop: "max(64px, calc(160 * var(--u)))", paddingBottom: "max(64px, calc(200 * var(--u)))" }}>
      <Eyebrow>(06) — Featured</Eyebrow>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <motion.h2 {...up} className="mt-6 leading-[0.95] tracking-[-0.02em]" style={{ ...S, fontSize: fs(170.67, 54) }}>Names families<br /><em style={I}>come back to.</em></motion.h2>
        <a href="#for" className="group inline-flex w-fit items-center gap-4 rounded-full border border-black/20 font-semibold transition hover:bg-white" style={{ fontSize: fs(18.67, 14), padding: `${u(8)} ${u(8)} ${u(8)} max(20px, ${u(26)})`, paddingTop: 8, paddingBottom: 8 }}>Browse 3,200+ businesses<span className="grid h-9 w-9 place-items-center rounded-full bg-[#141210] text-white transition group-hover:rotate-45"><Arrow /></span></a>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3" style={{ marginTop: "max(40px, calc(90 * var(--u)))", gap: "max(20px, calc(32 * var(--u)))" }}>
        {FEAT.map(([t, c, p, r, img]) => (
          <motion.a {...up} key={t} href="#for" className="group block">
            <div className="relative overflow-hidden rounded-[20px]" style={{ aspectRatio: "530/835" }}>
              <img src={A(img)} alt={t} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 font-semibold" style={{ fontSize: fs(16, 12) }}><span style={{ color: GOLD }}>★</span> {r}</span>
            </div>
            <div className="mt-5 flex items-start justify-between gap-4"><span className="leading-[1.05]" style={{ ...S, fontSize: fs(48, 28) }}>{t}</span><span className="mt-2 transition group-hover:rotate-45"><Arrow size={18} /></span></div>
            <div className="mt-2 flex flex-wrap justify-between gap-2"><span style={{ fontSize: fs(18.67, 13), color: GREY }}>{c}</span><b className="font-semibold" style={{ fontSize: fs(18.67, 13) }}>{p}</b></div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

const STEPS = [["Search your city", "Pick a service, city and date. Only businesses free that day come back."], ["Compare real packages", "Per-head rates, menus and capacity side by side — no hidden markup."], ["Book and confirm", "Reserve the date and get written confirmation by email."], ["Enjoy the function", "Track every booking in one dashboard, then leave a review."]];
function How() {
  return (
    <section className="px" style={{ background: SAND, paddingTop: "max(64px, calc(150 * var(--u)))", paddingBottom: "max(64px, calc(170 * var(--u)))" }}>
      <Eyebrow>(07) — How it works</Eyebrow>
      <motion.h2 {...up} className="mt-6 leading-[0.95] tracking-[-0.02em]" style={{ ...S, fontSize: fs(170.67, 54) }}>Four steps to<br /><em style={I}>“it’s confirmed.”</em></motion.h2>
      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }} className="h-px origin-left" style={{ background: GOLD, marginTop: "max(36px, calc(56 * var(--u)))" }} />
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4" style={{ marginTop: "max(36px, calc(56 * var(--u)))" }}>
        {STEPS.map(([t, d], i) => (
          <motion.div {...up} transition={{ ...up.transition, delay: i * 0.1 }} key={t} className="lg:pr-[calc(40*var(--u))]">
            <p className="leading-none" style={{ ...S, fontStyle: "italic", color: i === 0 ? GOLD : INK, fontSize: fs(160, 70) }}>0{i + 1}</p>
            <p className="mt-4 font-semibold" style={{ fontSize: fs(26.67, 18) }}>{t}</p>
            <p className="mt-2 leading-[1.5]" style={{ fontSize: fs(20, 14), color: GREY }}>{d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="relative overflow-hidden text-white" style={{ minHeight: "max(560px, calc(1147 * var(--u)))" }}>
      <motion.img initial={{ scale: 1.1 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.8 }} src={A("testimonial.jpg")} alt="Bride by a carved window" className="absolute inset-0 h-full w-full object-cover object-[60%_center]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
      <motion.div {...up} className="px relative flex min-h-[inherit] flex-col justify-end" style={{ paddingBottom: "max(40px, calc(100 * var(--u)))" }}>
        <Eyebrow light>(08) — Real bookings, real words</Eyebrow>
        <p className="mt-6 leading-[1.05]" style={{ ...S, fontStyle: "italic", fontSize: fs(96, 34), maxWidth: "max(300px, calc(1420 * var(--u)))" }}>“We booked the marquee, caterer and photographer for our barat in a single evening. No agent, no commission, no running around.”</p>
        <p className="mt-6 font-semibold uppercase tracking-wide" style={{ fontSize: fs(17.33, 12) }}>Ayesha Tariq — Bride, Lahore</p>
      </motion.div>
    </section>
  );
}

function ForBusiness() {
  return (
    <section id="for" className="px text-center" style={{ paddingTop: "max(70px, calc(210 * var(--u)))", paddingBottom: "max(70px, calc(230 * var(--u)))" }}>
      <Eyebrow>(09) — For businesses</Eyebrow>
      <motion.h2 {...up} className="mt-8 leading-[0.92] tracking-[-0.03em]" style={{ ...S, fontSize: fs(224, 58) }}>List your business —<br /><em style={I}>it’s free.</em></motion.h2>
      <div className="mx-auto mt-10 flex flex-wrap justify-center gap-x-12 gap-y-6" style={{ marginTop: "max(30px, calc(60 * var(--u)))" }}>
        {[["PKR 0", "listing fee, always"], ["48 hrs", "to get verified"], ["1", "calendar for every package"]].map(([n, l]) => (
          <div key={l}><p className="leading-none" style={{ ...S, fontSize: fs(69.33, 40) }}>{n}</p><p className="mt-2" style={{ fontSize: fs(18.67, 13), color: GREY }}>{l}</p></div>
        ))}
      </div>
      <a href="mailto:mohsin@incitersigma.com" className="group mt-12 inline-flex items-center gap-4 rounded-full bg-[#141210] font-semibold text-white" style={{ fontSize: fs(21.33, 15), padding: `10px 10px 10px max(24px, ${u(34)})`, marginTop: "max(34px, calc(56 * var(--u)))" }}>Register your business<span className="grid h-10 w-10 place-items-center rounded-full transition group-hover:rotate-45" style={{ background: GOLD }}><Arrow /></span></a>
    </section>
  );
}

function Footer() {
  const cols = [["Services", ["Venues & Marquees", "Catering", "Photography & Video", "Car Rental", "Card Printing"]], ["Company", ["About", "How it works", "List your business", "FAQ"]], ["Contact", ["mohsin@incitersigma.com", "021 3351 1135", "WhatsApp +92 371 2292544"]], ["Cities", ["Karachi · Lahore · Islamabad", "Rawalpindi · Faisalabad", "Multan · Peshawar · Quetta"]]];
  return (
    <footer className="px" style={{ background: SAND, paddingTop: "max(56px, calc(120 * var(--u)))" }}>
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {cols.map(([h, l]) => (
          <div key={h}>
            <p className="font-medium uppercase" style={{ fontSize: fs(17.33, 11), color: GREY }}>{h}</p>
            <ul className="mt-3 grid gap-1.5">{l.map((t) => <li key={t} className="break-words" style={{ fontSize: fs(20, 14) }}>{t}</li>)}</ul>
          </div>
        ))}
      </div>
      <motion.p {...up} className="whitespace-nowrap leading-[1] tracking-[-0.03em]" style={{ ...S, fontSize: "min(18.2vw, calc(349 * var(--u)))", marginTop: "max(40px, calc(60 * var(--u)))" }}>Event <em style={I}>Sahulat</em></motion.p>
      <div className="flex flex-col gap-2 border-t border-black/10 py-6 sm:flex-row sm:justify-between" style={{ fontSize: fs(17.33, 12), color: GREY }}>
        <span>© 2026 Event Sahulat</span><span>Pakistan’s premium event marketplace</span><span>Terms · Privacy</span>
      </div>
    </footer>
  );
}

export default function EventSahulat() {
  return (
    <div className="es">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Loader /><Nav /><Hero /><About /><Marquee /><Services /><Occasions /><Numbers /><Featured /><How /><Testimonial /><ForBusiness /><Footer />
    </div>
  );
}
