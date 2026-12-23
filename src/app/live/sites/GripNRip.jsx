"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/bebas-neue/400.css";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/saira-extra-condensed/500.css";
import "@fontsource/inter/400.css";

// Coded from the "Grip-n-Rip" softball shop Figma design. Every image is taken from
// the design file. Desktop sizes follow the 1920px canvas via --u; phone layout is my own.
const A = (f) => `/live/grip-n-rip/${f}`;
const LIME = "#9bcf13", INK = "#111111", CARD = "#f4f4f4";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const BB = { fontFamily: "'Bebas Neue', Impact, sans-serif", fontWeight: 400 };
const H = { fontFamily: "'Archivo Variable', 'Archivo Black', sans-serif", fontWeight: 900, fontStretch: "112%", textTransform: "uppercase", letterSpacing: "0.01em" };
const up = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } };

const CSS = `
.gr{--u:calc(min(100vw,1920px)/1920);font-family:Inter,system-ui,sans-serif;background:#fff;color:${INK};overflow-x:hidden}
.gr .wrap{margin:0 auto;width:min(100% - 40px, calc(1304 * var(--u)))}
@media(max-width:1023px){.gr .wrap{width:calc(100% - 40px)}}
@media(min-width:640px){.gr .hcopy{top:calc(302*var(--u));left:max(40px,calc(160*var(--u)))}}
`;
const Chev = ({ s = 12 }) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="3.2"><path d="m9 5 7 7-7 7" /></svg>;
function Btn({ children, href = "#shop", onClick, className = "", style }) {
  const Tag = onClick ? "button" : "a";
  return <Tag href={onClick ? undefined : href} onClick={onClick} className={`group inline-flex items-center justify-center gap-3 bg-black uppercase text-white transition hover:bg-[#9bcf13] hover:text-black ${className}`} style={{ ...BB, fontSize: fs(18, 16), height: "max(46px, calc(59 * var(--u)))", padding: "0 max(26px, calc(46 * var(--u)))", ...style }}>{children}<span className="transition group-hover:translate-x-1"><Chev /></span></Tag>;
}
const Title = ({ children, center, className = "" }) => (
  <div className={`${center ? "text-center" : ""} ${className}`}>
    <h2 className="leading-[1.05]" style={{ ...H, fontSize: fs(55, 30) }}>{children}</h2>
    <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className={`mt-2 block h-[6px] origin-left ${center ? "mx-auto" : ""}`} style={{ background: LIME, width: "max(60px, calc(90 * var(--u)))" }} />
  </div>
);

const NAV = ["Home", "sHOP", "cONTACT uS", "vIDEOS", "fAQS"];
function Nav({ cart, count }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="flex items-center justify-between px-5 sm:px-10 lg:px-[calc(160*var(--u))]" style={{ height: "max(76px, calc(131 * var(--u)))" }}>
        <a href="#top"><img src={A("logo.png")} alt="Grip-n-Rip" className="mix-blend-multiply" style={{ width: "max(150px, calc(313 * var(--u)))" }} /></a>
        <nav className="hidden items-center lg:flex" style={{ gap: u(50), marginLeft: u(-140) }}>
          {NAV.map((l, i) => <a key={l} href={i === 0 ? "#top" : "#shop"} className="relative uppercase transition hover:text-[#9bcf13]" style={{ ...BB, fontSize: fs(18, 15) }}>{l}{i === 0 && <span className="absolute -bottom-2 left-0 h-[5px]" style={{ background: LIME, width: u(21) }} />}</a>)}
        </nav>
        <div className="flex items-center gap-4 lg:gap-[calc(40*var(--u))]">
          <button aria-label="Search" className="hidden sm:block"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg></button>
          <span className="flex items-center gap-2 rounded-full text-white" style={{ ...BB, background: LIME, fontSize: fs(18, 15), padding: `max(8px, ${u(11)}) max(14px, ${u(21)})` }}>${cart.toFixed(2)}<span className="relative"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 8h14l-1.5 11h-11z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>{count > 0 && <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-black text-[10px]">{count}</span>}</span></span>
          <a href="#top" className="hidden uppercase lg:block" style={{ ...BB, fontSize: fs(18, 15) }}>lOGIN</a>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center bg-black text-white lg:hidden">{open ? "✕" : "☰"}</button>
        </div>
      </div>
      <AnimatePresence>{open && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-5 grid bg-black p-4 text-white lg:hidden">{[...NAV, "lOGIN"].map((l) => <a key={l} onClick={() => setOpen(false)} href="#shop" className="py-2.5 uppercase" style={{ ...BB, fontSize: 22 }}>{l}</a>)}</motion.div>}</AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden" style={{ background: "#efefef" }}>
      <motion.img initial={{ scale: 1.06, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }} src={A("hero.jpg")} alt="Baseball player holding a bat" className="block h-[620px] w-full object-cover object-[62%_center] sm:h-auto sm:min-h-[560px]" />
      <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="hcopy absolute left-5 top-[104px] sm:left-auto">
        <h1 className="leading-[1.02]" style={{ ...H, fontSize: fs(100, 36) }}><span style={{ color: LIME }}>-</span>Welcome<br />to <span style={{ color: LIME }}>grip-n-rip</span></h1>
        <p className="mt-4 max-w-[330px] uppercase sm:max-w-none" style={{ ...BB, fontSize: fs(18, 15), marginTop: "max(14px, calc(25 * var(--u)))" }}>Home of Grip-n-Rip Bat Grips. Improve your grip, improve your game with Grip-n-Rip.</p>
        <Btn className="mt-5" style={{ marginTop: "max(16px, calc(25 * var(--u)))" }}>Shop Now</Btn>
      </motion.div>
      {[["left-2 lg:left-[calc(50*var(--u))]", "rotate-180"], ["right-2 lg:right-[calc(50*var(--u))]", ""]].map(([pos, rot], i) => (
        <button key={i} aria-label={i ? "Next slide" : "Previous slide"} className={`absolute top-1/2 hidden -translate-y-1/2 transition hover:scale-125 sm:block ${pos}`}><span className={`block ${rot}`}><Chev s={30} /></span></button>
      ))}
    </section>
  );
}

const CATS = [["Soft Ball", "softball.jpg", 268], ["Gloves", "glove.jpg", 306], ["T-Shirts", "tshirt.jpg", 362]];
function Categories() {
  return (
    <section id="shop" className="wrap grid gap-5 sm:grid-cols-3" style={{ paddingTop: "max(50px, calc(130 * var(--u)))", gap: "max(14px, calc(25 * var(--u)))" }}>
      {CATS.map(([t, img, w], i) => (
        <motion.a {...up} transition={{ ...up.transition, delay: i * 0.08 }} key={t} href="#featured" className="group relative flex overflow-hidden" style={{ background: CARD, height: "max(200px, calc(320 * var(--u)))" }}>
          <div className="relative z-10 flex flex-col justify-between" style={{ padding: `max(22px, ${u(44)}) 0 max(26px, ${u(44)}) max(18px, ${u(35)})` }}>
            <div><p className="uppercase leading-none" style={{ ...BB, fontSize: fs(46.55, 34) }}>{t}</p><span className="mt-2 block h-[6px] transition-all duration-500 group-hover:w-24" style={{ background: LIME, width: 46 }} /></div>
            <span className="flex items-center gap-3 uppercase" style={{ ...BB, fontSize: fs(24, 18) }}>Shop Now <span className="transition group-hover:translate-x-1"><Chev /></span></span>
          </div>
          <img src={A(img)} alt={t} className="absolute bottom-[6%] right-[4%] mix-blend-multiply transition duration-500 group-hover:-rotate-6 group-hover:scale-110" style={{ width: `${(w / 418) * 100 * 0.85}%` }} />
        </motion.a>
      ))}
    </section>
  );
}

const PRODUCTS = [
  { t: "Single Bat Rack", c: "Bat Rack", p: 7.99, img: "batrack.jpg", tag: "Sale" },
  { t: "Tanel 360 RAGE Baseball/Softball Equipment Wheel Bag", c: "Bat Packs / Bat Bags", p: 189.95, img: "wheelbag.jpg" },
  { t: "Tanel 360 Bat Pack Baseball/Softball Backpack Bag", c: "Bat Packs / Bat Bags", p: 59.95, img: "batpack.jpg", tag: "New" },
  { t: "Barrel Jacket Bat Sleeve", c: "Barrel Jacket Bat Sleeve", p: 12.99, img: "sleeve.jpg", tag: "Sale" },
  { t: "Grip-n-Rip", c: "Grip-n-Rip", p: 5.49, img: "grip.png", fit: "contain" },
  { t: "GNR H.R.S. Series T-shirt", c: "Grip-n-Rip H.R.S. T-Shirts", p: 5.0, img: "hrs-tee.png", tag: "New" },
];
const Stars = () => <span className="tracking-[2px]" style={{ fontSize: 12 }}>★★★★<span className="text-black/25">★</span></span>;
function Product({ p, add, view, right }) {
  const [liked, setLiked] = useState(false);
  return (
    <motion.div {...up} className="group">
      <div className="relative overflow-hidden" style={{ background: CARD, aspectRatio: "1" }}>
        {p.tag && <span className={`absolute top-0 z-10 grid place-items-center uppercase ${p.tag === "Sale" ? "bg-black text-white" : "text-white"} ${right || p.tag === "Sale" ? "right-0" : "left-0"}`} style={{ ...BB, background: p.tag === "New" ? LIME : undefined, fontSize: fs(18, 13), width: "max(54px, calc(72 * var(--u)))", height: "max(28px, calc(35 * var(--u)))" }}>{p.tag}</span>}
        <img src={A(p.img)} alt={p.t} className="h-full w-full object-contain mix-blend-multiply transition duration-700 group-hover:scale-105" style={{ padding: "6%" }} />
        <div className="absolute inset-x-0 bottom-0 flex translate-y-full transition duration-300 group-hover:translate-y-0">
          <button onClick={() => add(p)} className="flex-1 bg-black uppercase text-white transition hover:bg-[#9bcf13] hover:text-black" style={{ ...BB, fontSize: fs(18, 15), height: "max(44px, calc(56 * var(--u)))" }}>aDD TO cART</button>
          <button onClick={() => view(p)} className="flex-1 bg-white uppercase transition hover:bg-[#eee]" style={{ ...BB, fontSize: fs(18, 15), height: "max(44px, calc(56 * var(--u)))" }}>qUICK vIEW</button>
        </div>
      </div>
      <div className="flex items-start justify-between gap-3 border-b border-black/30 pb-2 pt-3">
        <p className="uppercase leading-[1.05]" style={{ ...BB, fontSize: fs(28, 16) }}>{p.t}</p>
        <span className="flex shrink-0 items-center gap-2" style={{ ...BB, fontSize: fs(28, 16), color: LIME }}><button aria-label="Like" onClick={() => setLiked(!liked)} className="text-[0.7em] transition" style={{ color: liked ? "#e11d48" : "#bbb" }}>♥</button>${p.p.toFixed(2)}</span>
      </div>
      <div className="flex items-center justify-between pt-2"><span className="truncate uppercase" style={{ ...BB, fontSize: fs(22, 12) }}>{p.c}</span><span className="hidden sm:inline"><Stars /></span></div>
    </motion.div>
  );
}
function Featured({ add, view }) {
  return (
    <section id="featured" className="wrap" style={{ paddingTop: "max(60px, calc(90 * var(--u)))" }}>
      <motion.div {...up}><h2 className="text-center leading-none" style={{ ...H, fontSize: fs(55, 30) }}>Featured products</h2></motion.div>
      <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-3" style={{ marginTop: "max(30px, calc(65 * var(--u)))", columnGap: "max(16px, calc(25 * var(--u)))", rowGap: "max(30px, calc(60 * var(--u)))" }}>
        {PRODUCTS.map((p) => <Product key={p.t} p={p} add={add} view={view} />)}
      </div>
    </section>
  );
}

function Video() {
  const [play, setPlay] = useState(false);
  return (
    <section className="relative mt-16 overflow-hidden" style={{ marginTop: "max(60px, calc(84 * var(--u)))" }}>
      <img src={A("dots.jpg")} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative mx-auto grid items-center px-5 py-14 sm:px-10 lg:block lg:h-[calc(900*var(--u))] lg:p-0">
        <motion.div {...up} className="relative overflow-hidden rounded-[10px] lg:absolute lg:left-[calc(629*var(--u))] lg:top-[calc(110*var(--u))] lg:w-[calc(1034*var(--u))]" style={{ aspectRatio: "1034/681" }}>
          <img src={A("batter.jpg")} alt="Batter swinging in a stadium" className="h-full w-full object-cover object-[50%_25%]" />
          <button aria-label="Play video" onClick={() => setPlay(true)} className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black text-white transition hover:scale-110" style={{ width: "max(56px, calc(78 * var(--u)))", height: "max(56px, calc(78 * var(--u)))" }}><span className="absolute inset-0 animate-ping rounded-full bg-black/40" /><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></button>
        </motion.div>
        <motion.div {...up} className="relative z-10 -mt-10 mr-6 bg-white shadow-sm lg:absolute lg:left-[calc(256*var(--u))] lg:top-[calc(180*var(--u))] lg:m-0 lg:w-[calc(541*var(--u))]" style={{ padding: `max(28px, ${u(53)})` }}>
          <Title>never miss<br />out</Title>
          <p className="mt-6 uppercase leading-[1.55]" style={{ fontSize: fs(21, 14), marginTop: "max(18px, calc(28 * var(--u)))" }}>Lorem ipsum dolor sit ame, con sectetur adipis cing elit, sed do eiusmod tempor</p>
          <Btn href="#footer" className="mt-8" style={{ marginTop: "max(22px, calc(40 * var(--u)))" }}>Sign Up</Btn>
        </motion.div>
      </div>
      <AnimatePresence>{play && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPlay(false)} className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-6"><div className="relative w-full max-w-3xl"><img src={A("batter.jpg")} alt="" className="aspect-video w-full object-cover" /><p className="absolute inset-0 grid place-items-center text-center text-white" style={{ ...BB, fontSize: 28 }}>Video coming soon · tap to close</p></div></motion.div>}</AnimatePresence>
    </section>
  );
}

function Arrivals({ add, view }) {
  return (
    <section className="wrap grid items-center gap-10 lg:grid-cols-[calc(500*var(--u))_1fr_1fr] lg:items-start lg:!w-[calc(1338*var(--u))]" style={{ paddingTop: "max(60px, calc(90 * var(--u)))", paddingBottom: "max(60px, calc(90 * var(--u)))", columnGap: "max(16px, calc(40 * var(--u)))" }}>
      <motion.div {...up} className="lg:pt-[calc(110*var(--u))]">
        <Title>nEW aRRIVALS</Title>
        <p className="mt-6 max-w-[400px] uppercase leading-[1.55]" style={{ fontSize: fs(21, 14), marginTop: "max(18px, calc(28 * var(--u)))" }}>Lorem ipsum dolor sit ame, con sectetur adipis cing elit, sed do eiusmod tempor</p>
        <Btn className="mt-8" style={{ marginTop: "max(22px, calc(40 * var(--u)))" }}>Shop Now</Btn>
      </motion.div>
      <Product p={{ t: "Grip-n-Rip Lite", c: "Grip-n-Rip Lite", p: 10.99, img: "lite.png", tag: "New" }} add={add} view={view} />
      <div className="lg:pt-[calc(53*var(--u))]"><Product p={{ t: "Grip-n-Rip Knob Stacker Bat Choke", c: "Bat cHOKES", p: 5.49, img: "stacker.png", tag: "New" }} add={add} view={view} /></div>
    </section>
  );
}

function useCountdown() {
  const [target] = useState(() => Date.now() + ((6 * 24 + 13) * 3600 + 42 * 60) * 1000);
  const [now, setNow] = useState(null);
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = now ? Math.max(0, Math.floor((target - now) / 1000)) : 0;
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
}
function Collection() {
  const t = useCountdown();
  return (
    <section className="relative overflow-hidden" style={{ minHeight: "max(420px, calc(536 * var(--u)))" }}>
      <img src={A("dive.jpg")} alt="Infielder diving for a catch" className="absolute inset-0 h-full w-full object-cover object-[60%_40%] grayscale" />
      <div className="absolute inset-0 mix-blend-multiply" style={{ background: LIME }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,#9bcf13 25%,rgba(155,207,19,.55) 60%,rgba(155,207,19,.35))" }} />
      <div className="relative mx-auto flex flex-col items-center px-5" style={{ paddingTop: "max(50px, calc(138 * var(--u)))", paddingBottom: "max(50px, calc(70 * var(--u)))" }}>
        <motion.div {...up}><Title center>New Collection</Title></motion.div>
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4" style={{ marginTop: "max(30px, calc(48 * var(--u)))", columnGap: "max(20px, calc(92 * var(--u)))" }}>
          {["Days", "hOURS", "mINUTES", "sECONDS"].map((l, i) => (
            <div key={l}>
              <p className="uppercase" style={{ ...BB, fontSize: fs(28, 20) }}>{l}</p>
              <div className="mt-1 flex gap-2">
                {String(t[i]).padStart(2, "0").split("").map((d, k) => (
                  <span key={k} className="relative grid place-items-center overflow-hidden rounded-[10px] text-white shadow-[0_4px_0_rgba(0,0,0,.25)]" style={{ fontFamily: "'Saira Extra Condensed', sans-serif", fontWeight: 500, background: "linear-gradient(180deg,#2b2b2b 50%,#1b1b1b 50%)", border: "2px solid #111", fontSize: fs(82.56, 50), width: "max(52px, calc(115 * var(--u)))", height: "max(64px, calc(122 * var(--u)))" }}>
                    <AnimatePresence mode="popLayout"><motion.span key={d} initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: 0.3 }}>{d}</motion.span></AnimatePresence>
                    <span className="absolute inset-x-0 top-1/2 h-px bg-black/60" />
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [ok, setOk] = useState(false);
  return (
    <footer id="footer" className="bg-black text-white">
      <div className="grid gap-10 px-5 py-14 sm:px-10 lg:grid-cols-[1fr_1fr] lg:gap-0 lg:p-0">
        <div className="flex flex-wrap gap-x-[calc(130*var(--u))] gap-y-8 lg:border-r lg:border-white/15 lg:pl-[calc(207*var(--u))] lg:pt-[calc(60*var(--u))] lg:pb-[calc(80*var(--u))]" style={{ columnGap: "max(50px, calc(130 * var(--u)))" }}>
          <div>
            <p className="uppercase" style={{ ...BB, fontSize: fs(30, 24), color: LIME }}>qUICK lINKS</p>
            <ul className="mt-3 grid gap-3 uppercase" style={{ fontSize: fs(18, 14) }}>{["hOME", "sHOP", "fAQS", "bLOGS", "cONTACT uS"].map((l) => <li key={l}><a href="#top" className="hover:text-[#9bcf13]">{l}</a></li>)}</ul>
          </div>
          <div>
            <p className="uppercase" style={{ ...BB, fontSize: fs(28, 22), color: LIME }}>cONTACT INFO</p>
            <a href="mailto:Support@gripnripsoftball.com" className="mt-3 block hover:text-[#9bcf13]" style={{ fontSize: fs(18, 14) }}>email: support@gripnripsoftball.com</a>
          </div>
        </div>
        <div className="lg:pl-[calc(80*var(--u))] lg:pt-[calc(80*var(--u))]">
          <div className="flex items-center gap-8"><img src={A("logo-white.png")} alt="Grip-n-Rip" style={{ width: "max(170px, calc(230 * var(--u)))" }} /><a href="#top" aria-label="YouTube" className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-[#111] text-[#e1e100] hover:bg-[#9bcf13] hover:text-black"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z" /></svg></a></div>
          <p className="mt-8 uppercase" style={{ ...BB, fontSize: fs(27, 22) }}>Join our newsletter</p>
          <form onSubmit={(e) => { e.preventDefault(); setOk(true); }} className="mt-4 flex max-w-[600px] items-center rounded-full border border-white/20 p-1.5 pl-6" style={{ maxWidth: "max(320px, calc(600 * var(--u)))" }}>
            <input type="email" required placeholder="Enter your email" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-white/70" style={{ fontSize: fs(24, 15) }} />
            <button className="rounded-full uppercase text-black" style={{ ...BB, background: LIME, fontSize: fs(24, 17), padding: `max(9px, ${u(12)}) max(18px, ${u(28)})` }}>{ok ? "Thanks ✓" : "Subscribe"}</button>
          </form>
        </div>
      </div>
      <div className="flex flex-col gap-3 border-t border-white/15 px-5 py-6 sm:flex-row sm:justify-between lg:px-[calc(90*var(--u))]" style={{ fontSize: fs(20, 13) }}>
        <span>COPYRIGHT 2026 <span style={{ color: LIME }}>©GRIPNRIPSOFTBALL.</span> ALL RIGHTS RESERVED</span>
        <span className="flex gap-8"><a href="#top">TEAMS &amp; CONDITIONS</a><a href="#top">PRIVACY POLICY</a></span>
      </div>
    </footer>
  );
}

export default function GripNRip() {
  const [cart, setCart] = useState([]);
  const [quick, setQuick] = useState(null);
  const [toast, setToast] = useState(null);
  const add = (p) => { setCart((c) => [...c, p]); setToast(p.t); setTimeout(() => setToast(null), 1800); };
  const total = cart.reduce((s, p) => s + p.p, 0);
  return (
    <div className="gr">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Nav cart={total} count={cart.length} />
      <Hero /><Categories /><Featured add={add} view={setQuick} /><Video /><Arrivals add={add} view={setQuick} /><Collection /><Footer />
      <AnimatePresence>
        {quick && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setQuick(null)} className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-5">
            <motion.div initial={{ y: 30, scale: 0.97 }} animate={{ y: 0, scale: 1 }} onClick={(e) => e.stopPropagation()} className="grid w-full max-w-3xl bg-white sm:grid-cols-2">
              <div style={{ background: CARD }}><img src={A(quick.img)} alt={quick.t} className="aspect-square w-full object-contain p-8 mix-blend-multiply" /></div>
              <div className="flex flex-col p-7">
                <p className="uppercase" style={{ ...BB, fontSize: 16, color: "#777" }}>{quick.c}</p>
                <p className="mt-1 uppercase leading-none" style={{ ...BB, fontSize: 36 }}>{quick.t}</p>
                <p className="mt-3" style={{ ...BB, fontSize: 32, color: LIME }}>${quick.p.toFixed(2)}</p>
                <Stars />
                <p className="mt-4 text-[14px] leading-relaxed text-black/70">Built for players who want a better feel at the plate. Ships in 2–3 business days.</p>
                <div className="mt-auto flex gap-2 pt-6"><Btn onClick={() => { add(quick); setQuick(null); }} className="flex-1">aDD TO cART</Btn><button onClick={() => setQuick(null)} className="border border-black px-5 uppercase" style={BB}>Close</button></div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>{toast && <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 bg-black px-5 py-3 uppercase text-white" style={{ ...BB, fontSize: 18 }}><span style={{ color: LIME }}>✓</span> Added: {toast}</motion.div>}</AnimatePresence>
    </div>
  );
}
