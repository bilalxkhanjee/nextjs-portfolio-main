"use client";
// Pro kit — the section system behind the flagship sites, generalised from The Velvet Room.
// Every visual value comes from the site's theme, so sites share quality, not looks.
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import { img } from "../../work/data/photos";
import { BackPill, ease } from "./kit";
import { DepthHero } from "./fx";

const Ctx = createContext(null);
export const useT = () => useContext(Ctx);

/* ——— theme helpers ——— */
const base = {
  page: "#E9E4DE", paper: "#FFFFFF", ink: "#141414", mute: "#7A7570", soft: "#F3F1EE", line: "rgba(0,0,0,.09)",
  a: "#E8340C", a2: "#FF8A00", dark: "#120E0B", on: "#FFFFFF",
  hf: "system-ui, sans-serif", hw: 800, up: true, ls: "-0.035em", lh: 0.92,
  bf: "system-ui, sans-serif", r: 24, img: "none", frame: true, pill: true,
};
const H = (T, x = {}) => ({ fontFamily: T.hf, fontWeight: T.hw, textTransform: T.up ? "uppercase" : "none", letterSpacing: T.ls, lineHeight: T.lh, ...x });
export const heading = H;
const grad = (T, a = 160) => `linear-gradient(${a}deg, ${T.a2}, ${T.a} 60%, ${T.a3 || T.a})`;

/* ——— primitives ——— */
export function Ph({ id, w = 1200, className = "", alt = "", pos = "center", mode, style }) {
  const T = useT(); const m = mode || T.img;
  if (m === "duo") return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: grad(T), ...style }}>
      <img src={img(id, w)} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: pos, filter: "grayscale(1) contrast(1.25) brightness(1.05)", mixBlendMode: "multiply" }} />
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 20%, rgba(255,240,200,.4), transparent 55%)", mixBlendMode: "screen" }} />
    </div>
  );
  const f = { mono: "grayscale(1) contrast(1.1)", warm: "sepia(.25) saturate(1.1) contrast(1.05)", cool: "saturate(.8) hue-rotate(-8deg) contrast(1.05)", none: "none" }[m] || "none";
  return <div className={`relative overflow-hidden ${className}`} style={{ background: T.soft, ...style }}><img src={img(id, w)} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: pos, filter: f }} /></div>;
}
export function Reveal({ children, d = 0, y = 36, className = "" }) {
  const ref = useRef(null); const seen = useInView(ref, { once: true, margin: "-8% 0px" });
  return <motion.div ref={ref} className={className} initial={{ opacity: 0, y }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease, delay: d }}>{children}</motion.div>;
}
export function Count({ to, s = "", p = "", dec = 0 }) {
  const ref = useRef(null); const seen = useInView(ref, { once: true }); const [n, setN] = useState(0);
  useEffect(() => { if (!seen) return; let f = 0; const id = setInterval(() => { f += 1; setN((to * f) / 40); if (f >= 40) clearInterval(id); }, 28); return () => clearInterval(id); }, [seen, to]);
  return <span ref={ref}>{p}{n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}{s}</span>;
}
export function Stat({ v }) { return typeof v === "string" ? <>{v}</> : <Count {...v} />; }
export function Arrow({ size = 38, dark, invert }) {
  const T = useT();
  return <span className="grid shrink-0 place-items-center rounded-full transition duration-500 group-hover:rotate-45" style={{ width: size, height: size, background: invert ? T.on : dark ? T.dark : T.a, color: invert ? T.a : T.on }}><svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg></span>;
}
function PillImg({ id }) { return <span className="mx-[0.12em] inline-block h-[0.78em] w-[1.7em] translate-y-[0.06em] overflow-hidden align-baseline" style={{ borderRadius: 999 }}><Ph id={id} w={300} className="h-full w-full" /></span>; }
export function Heading({ a, b, pill, sub, light, center = true, small, kicker }) {
  const T = useT();
  return (
    <div className={center ? "text-center" : ""}>
      {kicker && <Reveal><p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: light ? "rgba(255,255,255,.6)" : T.a }}>{kicker}</p></Reveal>}
      <Reveal><h2 className={small ? "text-[9vw] sm:text-[46px]" : "text-[9.5vw] sm:text-[52px] lg:text-[62px]"} style={H(T, { color: light ? T.on : T.ink })}>{a} {pill && <PillImg id={pill} />}{b && <><br /><span style={{ color: T.hl || T.a, fontStyle: T.em ? "italic" : "normal" }}>{b}</span></>}</h2></Reveal>
      {sub && <Reveal d={0.1}><p className={`mt-4 max-w-md text-[15px] leading-relaxed ${center ? "mx-auto" : ""}`} style={{ color: light ? "rgba(255,255,255,.62)" : T.mute }}>{sub}</p></Reveal>}
    </div>
  );
}
export const Sec = ({ id, children, className = "", tight }) => <section id={id} className={`px-4 sm:px-8 lg:px-12 ${tight ? "py-14" : "py-24"} ${className}`}>{children}</section>;
export const Panel = ({ id, children, dark = true, className = "", style }) => {
  const T = useT();
  return <section id={id} className="px-2 py-2 sm:px-3"><div className={`relative overflow-hidden px-5 py-20 sm:px-12 ${className}`} style={{ borderRadius: T.r + 10, background: dark ? (T.panel || `radial-gradient(ellipse at 90% 100%, ${T.a}aa, transparent 55%), ${T.dark}`) : T.soft, color: dark ? T.on : T.ink, ...style }}>{children}</div></section>;
};
const btn = (T, solid = true) => ({ background: solid ? T.a : "transparent", color: solid ? T.on : T.ink, border: solid ? "none" : `1px solid ${T.line}`, borderRadius: T.pill ? 999 : T.r / 3, fontFamily: T.bf });
export function Btn({ href = "#book", children, solid = true, light, className = "" }) {
  const T = useT();
  return <a href={href} className={`group inline-flex items-center gap-3 py-2 pl-6 pr-2 text-[13px] font-semibold ${className}`} style={{ ...btn(T, solid), ...(light && !solid ? { color: T.on, borderColor: "rgba(255,255,255,.3)" } : {}) }}>{children}<Arrow size={34} dark={solid && T.btnDark} invert={solid && !T.btnDark} /></a>;
}

/* ——— page shell + nav ——— */
export function Pro({ theme, site, brand, logo, nav, cta = "Book", children }) {
  const T = { ...base, ...theme };
  return (
    <Ctx.Provider value={T}>
      <div className="min-h-screen" style={{ background: T.page, color: T.ink, fontFamily: T.bf }}>
        <div className={T.frame ? "mx-auto max-w-[1760px] p-1.5 sm:p-2.5" : ""}>
          <div className="relative overflow-hidden" style={{ background: T.paper, borderRadius: T.frame ? T.r : 0 }}>
            {nav !== false && <Nav brand={brand} logo={logo} nav={nav} cta={cta} />}
            {children}
          </div>
        </div>
        <BackPill slug={site.slug} dark={T.darkPill} />
      </div>
    </Ctx.Provider>
  );
}
function Nav({ brand, logo, nav = [], cta }) {
  const T = useT(); const [open, setOpen] = useState(false); const L = T.navDark;
  const c = L ? T.ink : T.on;
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-5 sm:px-8 lg:px-12">
      <a href="#top" className="flex items-center gap-2 text-[17px] font-bold" style={{ color: c, fontFamily: T.logoF || T.hf, textTransform: "none", letterSpacing: "-0.02em" }}>{logo}{brand}</a>
      <nav className="hidden gap-1.5 md:flex">{nav.map(([t, h], i) => <a key={t} href={h} className="px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] transition hover:opacity-80" style={{ borderRadius: 999, ...(i ? { background: L ? "rgba(0,0,0,.06)" : "rgba(255,255,255,.16)", color: c, backdropFilter: "blur(10px)" } : { background: L ? T.ink : "#fff", color: L ? T.paper : "#000" }) }}>{t}</a>)}</nav>
      <div className="flex items-center gap-2">
        <a href="#book" className="flex items-center gap-2 py-1 pl-4 pr-1 text-[11px] font-bold uppercase" style={{ borderRadius: 999, background: L ? T.ink : "#fff", color: L ? T.paper : "#000" }}>{cta}<span className="grid h-7 w-7 place-items-center rounded-full text-white" style={{ background: T.a }}>↗</span></a>
        <button type="button" onClick={() => setOpen(!open)} className="grid h-9 w-9 place-items-center rounded-full md:hidden" style={{ background: L ? "rgba(0,0,0,.07)" : "rgba(255,255,255,.2)", color: c }} aria-label="Menu">≡</button>
      </div>
      <AnimatePresence>{open && <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute inset-x-4 top-16 grid gap-1 bg-white p-3 shadow-2xl md:hidden" style={{ borderRadius: T.r }}>{[...nav, [cta, "#book"]].map(([t, h]) => <a key={t} href={h} onClick={() => setOpen(false)} className="px-4 py-3 text-[15px] font-semibold text-black">{t}</a>)}</motion.nav>}</AnimatePresence>
    </header>
  );
}

/* ——— heroes ——— */
function HeroTitle({ lines, className, style }) {
  const T = useT();
  return <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.1 }} className={className} style={H(T, style)}>{lines.map((l, i) => <span key={i} className="block" style={i === lines.length - 1 && T.lastAccent ? { color: T.hl || T.a, fontStyle: T.em ? "italic" : "normal" } : {}}>{l}</span>)}</motion.h1>;
}
function StatCards({ stats = [], dark }) {
  const T = useT();
  return <div className="flex gap-3">{stats.map((s, i) => (
    <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.12, duration: 0.8, ease }} className={`group flex w-[168px] flex-col justify-between p-4 sm:w-[196px] ${i ? "hidden sm:flex" : ""}`} style={{ height: 132, borderRadius: T.r - 6, ...(i === 0 ? { background: "#fff", color: "#111" } : { background: dark ? "rgba(0,0,0,.06)" : "rgba(255,255,255,.14)", backdropFilter: "blur(14px)", border: `1px solid ${dark ? T.line : "rgba(255,255,255,.25)"}`, color: dark ? T.ink : "#fff" }) }}>
      <div><p className="text-[36px] font-bold leading-none" style={{ color: i === 0 ? T.a : "inherit", fontFamily: T.hf }}><Stat v={s[0]} /></p><p className="mt-1.5 text-[11px] leading-tight opacity-75">{s[1]}</p></div>
      <div className="self-end"><Arrow size={32} /></div>
    </motion.div>))}</div>;
}
function FloatCard({ card }) {
  const T = useT(); if (!card) return null;
  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, duration: 0.8, ease }} className="absolute right-10 top-[22%] z-10 hidden w-[200px] bg-white p-2.5 text-black shadow-2xl xl:block" style={{ borderRadius: T.r - 4 }}>
      <Ph id={card.img} w={500} className="aspect-[16/11]" style={{ borderRadius: T.r - 10 }} />
      <div className="px-1.5 pb-1 pt-3 text-center"><p className="text-[11px] font-bold uppercase leading-tight" style={{ fontFamily: T.hf }}>{card.t}</p><a href={card.href || "#book"} className="mt-3 block py-2 text-[10px] font-bold uppercase text-white" style={{ background: T.a, borderRadius: 999 }}>{card.cta}</a></div>
    </motion.div>
  );
}
export function Hero({ bg, v = "photo", title, sub, img: id, img2, stats, card, end, ctas = [], chips = [], children, pos = "center", cut = 60, mask }) {
  const T = useT(); const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const sc = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const shell = "relative h-[100svh] min-h-[700px] max-h-[940px] overflow-hidden";

  if (v === "photo") return (
    <section ref={ref} id="top" className={shell} style={{ background: T.img === "duo" ? grad(T) : T.dark }}>
      <motion.div style={{ y, scale: sc }} className="absolute inset-0"><Ph id={id} w={2200} className="h-full w-full" pos={pos} /></motion.div>
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,.35), transparent 30%, transparent 55%, rgba(0,0,0,.75))" }} />
      <div className="absolute inset-x-0 top-[17%] px-4 sm:px-8 lg:px-12"><HeroTitle lines={title} className="max-w-[920px] text-[12vw] text-white sm:text-[84px] lg:text-[104px]" />{sub && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-6 max-w-md text-[16px] leading-relaxed text-white/80">{sub}</motion.p>}</div>
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 px-4 pb-6 sm:px-8 sm:pb-10 lg:px-12"><StatCards stats={stats} />{end && <motion.p initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 1, ease }} className="hidden text-right text-[64px] text-white lg:block" style={H(T)}>{end}</motion.p>}</div>
      <FloatCard card={card} />
    </section>
  );

  if (v === "split") return (
    <section ref={ref} id="top" className="relative grid min-h-[100svh] items-center gap-10 px-4 pb-12 pt-28 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:px-12" style={{ background: T.heroBg || T.paper }}>
      <div>
        {T.kicker && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 text-[12px] font-semibold" style={{ borderRadius: 999, background: T.soft, color: T.ink }}><span className="h-2 w-2 rounded-full" style={{ background: T.a }} />{T.kicker}</motion.p>}
        <HeroTitle lines={title} className="text-[12vw] sm:text-[76px] lg:text-[88px]" style={{ color: T.ink }} />
        {sub && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-6 max-w-lg text-[17px] leading-relaxed" style={{ color: T.mute }}>{sub}</motion.p>}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="mt-8 flex flex-wrap gap-3">{ctas.map(([t, h], i) => <Btn key={t} href={h} solid={!i}>{t}</Btn>)}</motion.div>
        {stats && <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t pt-6" style={{ borderColor: T.line }}>{stats.map((s, i) => <div key={i}><p className="text-[30px] sm:text-[36px]" style={H(T, { color: T.ink })}><Stat v={s[0]} /></p><p className="mt-1 text-[12px] leading-snug" style={{ color: T.mute }}>{s[1]}</p></div>)}</div>}
      </div>
      <div className="relative h-[62vh] min-h-[460px] lg:h-[78vh]">
        <motion.div initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.3, ease }} className="absolute inset-0 overflow-hidden" style={{ borderRadius: T.r + 8 }}><motion.div style={{ y, scale: sc }} className="h-full w-full"><Ph id={id} w={1600} pos={pos} className="h-full w-full" /></motion.div></motion.div>
        {img2 && <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.9, ease }} className="absolute -left-6 bottom-10 hidden w-[38%] overflow-hidden border-[6px] shadow-2xl sm:block" style={{ borderRadius: T.r, borderColor: T.paper }}><Ph id={img2} w={700} className="aspect-[4/5]" /></motion.div>}
        {chips.map((c, i) => <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 + i * 0.15, type: "spring" }} className="absolute flex items-center gap-2.5 px-4 py-3 text-[13px] font-semibold shadow-xl" style={{ ...[{ right: 16, top: 24 }, { right: 24, bottom: 120 }, { left: 24, top: 90 }][i % 3], borderRadius: T.r - 6, background: "rgba(255,255,255,.82)", backdropFilter: "blur(14px)", color: "#111" }}><span className="grid h-8 w-8 place-items-center rounded-full text-[13px] text-white" style={{ background: T.a }}>{c[0]}</span><span>{c[1]}<span className="block text-[11px] font-normal opacity-60">{c[2]}</span></span></motion.div>)}
      </div>
      {children}
    </section>
  );

  if (v === "depth") return (
    <DepthHero id="top" src={img(id, 2200)} cut={cut} mask={mask} className={shell} imgClass={T.depthImg || ""} overlay="linear-gradient(180deg, rgba(0,0,0,.25), transparent 35%)" textClass="top-[13%] text-center">
      <HeroTitle lines={title} className="mx-auto px-4 text-[17vw] text-white sm:text-[150px] lg:text-[200px]" style={{ lineHeight: 0.82, ...(T.depthSize ? { fontSize: T.depthSize } : {}) }} />
    </DepthHero>
  );

  if (v === "dark") return (
    <section ref={ref} id="top" className="relative overflow-hidden px-4 pb-16 pt-36 text-center sm:px-8 lg:px-12" style={{ background: T.dark, color: T.on }}>
      <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse 60% 45% at 50% 0%, ${T.a}66, transparent 70%), radial-gradient(ellipse 40% 30% at 80% 70%, ${T.a2}33, transparent 70%)` }} />
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "64px 64px", maskImage: "radial-gradient(ellipse at 50% 30%, #000, transparent 70%)", WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, #000, transparent 70%)" }} />
      {bg}
      {T.kicker && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative mx-auto mb-7 inline-flex items-center gap-2 px-3 py-1.5 text-[12px]" style={{ borderRadius: 999, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.12)" }}><span className="h-1.5 w-1.5 rounded-full" style={{ background: T.a2 }} />{T.kicker}</motion.p>}
      <HeroTitle lines={title} className="relative mx-auto max-w-[1000px] text-[11vw] sm:text-[76px] lg:text-[96px]" />
      {sub && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="relative mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-white/65">{sub}</motion.p>}
      <div className="relative mt-9 flex flex-wrap justify-center gap-3">{ctas.map(([t, h], i) => <Btn key={t} href={h} solid={!i} light>{t}</Btn>)}</div>
      {children && <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1, ease }} className="relative mx-auto mt-16 max-w-[1180px] text-left">{children}</motion.div>}
    </section>
  );

  if (v === "editorial") return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-4 pb-6 pt-28 sm:px-8 lg:px-12" style={{ background: T.heroBg || T.paper, color: T.navDark ? T.ink : T.on }}>
      <div className="absolute inset-x-4 bottom-[26%] top-24 overflow-hidden sm:inset-x-8 lg:inset-x-12" style={{ borderRadius: T.r + 6 }}><motion.div style={{ y, scale: sc }} className="h-full w-full"><Ph id={id} w={2200} pos={pos} className="h-full w-full" /></motion.div><div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(0,0,0,.45))" }} />{sub && <p className="absolute bottom-6 left-6 max-w-sm text-[15px] leading-relaxed text-white/90">{sub}</p>}{stats && <div className="absolute bottom-6 right-6 hidden gap-6 text-right text-white md:flex">{stats.map((s, i) => <div key={i}><p className="text-[34px]" style={H(T)}><Stat v={s[0]} /></p><p className="text-[11px] opacity-75">{s[1]}</p></div>)}</div>}</div>
      <HeroTitle lines={title} className="relative whitespace-nowrap text-[15.5vw] leading-[0.8]" style={{ color: T.ink, lineHeight: 0.8 }} />
    </section>
  );

  // centered over photo with glass booking bar
  return (
    <section ref={ref} id="top" className={`${shell} text-center`} style={{ background: T.dark }}>
      <motion.div style={{ y, scale: sc }} className="absolute inset-0"><Ph id={id} w={2200} pos={pos} className="h-full w-full" /></motion.div>
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.1) 45%, rgba(0,0,0,.6))" }} />
      <div className="absolute inset-x-0 top-[22%] px-4"><HeroTitle lines={title} className="mx-auto max-w-[1100px] text-[12vw] text-white sm:text-[84px] lg:text-[110px]" />{sub && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mx-auto mt-6 max-w-lg text-[17px] text-white/85">{sub}</motion.p>}</div>
      {children && <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.9, ease }} className="absolute inset-x-4 bottom-8 mx-auto max-w-[980px] text-left sm:bottom-12">{children}</motion.div>}
    </section>
  );
}
export const glassBar = (T) => ({ background: "rgba(255,255,255,.16)", backdropFilter: "blur(20px) saturate(1.4)", WebkitBackdropFilter: "blur(20px) saturate(1.4)", border: "1px solid rgba(255,255,255,.28)", borderRadius: T.r });

/* ——— sections ——— */
export function Marquee({ items, dark }) {
  const T = useT();
  return (
    <div className="overflow-hidden border-y py-5" style={{ borderColor: T.line, background: dark ? T.dark : "transparent" }}>
      <motion.div className="flex w-max gap-10 whitespace-nowrap text-[24px] sm:text-[28px]" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} style={H(T)}>
        {[0, 1].map((k) => <span key={k} className="flex gap-10" aria-hidden={k === 1}>{items.map((x, i) => <span key={x} className="flex items-center gap-10" style={{ color: i % 2 ? T.a : dark ? T.on : T.ink }}>{x}<span style={{ color: T.a2 }}>{T.star || "✦"}</span></span>)}</span>)}
      </motion.div>
    </div>
  );
}
export function Logos({ items, label }) {
  const T = useT();
  return <Sec tight><p className="text-center text-[12px] uppercase tracking-[0.16em]" style={{ color: T.mute }}>{label}</p><div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">{items.map((x) => <span key={x} className="text-[20px] font-semibold opacity-50" style={{ fontFamily: T.hf }}>{x}</span>)}</div></Sec>;
}
export function Cards({ id = "work", h, items, v = "tilt" }) {
  const T = useT();
  return (
    <Sec id={id}>
      <Heading {...h} />
      <div className={`mx-auto mt-14 grid max-w-[1240px] gap-4 ${v === "tilt" ? "items-center md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
        {items.map((w, i) => {
          const big = v === "tilt" && i === 1;
          return (
            <Reveal key={w.t} d={i * 0.08}>
              <a href={w.href || "#book"} className={`group relative block overflow-hidden ${big ? "md:-my-6 md:scale-[1.04]" : ""}`} style={{ borderRadius: T.r - 2, ...(big ? { boxShadow: `0 0 0 3px ${T.a2}, 0 30px 60px -20px ${T.a}88` } : {}) }}>
                <Ph id={w.id} w={900} className={`${big ? "aspect-[3/4.4]" : v === "tilt" ? "aspect-[3/4]" : "aspect-[4/5]"} transition duration-700 group-hover:scale-[1.04]`} />
                {w.tag && <span className="absolute left-4 top-4 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-white" style={{ borderRadius: 999, background: "rgba(0,0,0,.35)", backdropFilter: "blur(8px)" }}>{w.tag}</span>}
                <span className="absolute right-4 top-4 opacity-0 transition group-hover:opacity-100"><Arrow size={32} /></span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white" style={{ background: "linear-gradient(transparent, rgba(0,0,0,.75))" }}><p className="text-[19px]" style={H(T, { lineHeight: 1 })}>{w.t}</p>{w.s && <p className="mt-1.5 text-[12px] opacity-80">{w.s}</p>}</div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </Sec>
  );
}
export function Services({ id = "services", h, items, v = "dark" }) {
  const T = useT(); const dark = v === "dark";
  return (
    <Panel id={id} dark={dark}>
      {T.watermark && <div className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 opacity-[0.06]" style={{ fontSize: 420, ...H(T), color: dark ? "#fff" : T.ink }}>{T.watermark}</div>}
      <Heading light={dark} {...h} />
      <div className={`relative mt-14 grid gap-3 sm:grid-cols-2 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
        {items.map((s, i) => {
          const st = i === 1 ? { background: `linear-gradient(150deg, ${T.a2}, ${T.a})`, color: T.on } : i === items.length - 1 && dark ? { background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: T.on } : { background: dark ? "#fff" : T.paper, color: T.ink };
          return (
            <Reveal key={s.t} d={i * 0.07}>
              <a href={s.href || "#prices"} className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden p-6 transition duration-500 hover:-translate-y-2" style={{ borderRadius: T.r - 2, ...st }}>
                <p className="text-[42px] font-light leading-none" style={{ fontFamily: T.hf }}>{s.n || String(i + 1).padStart(2, "0")}</p>
                <div className="mt-8"><p className="text-[20px]" style={H(T, { lineHeight: 1 })}>{s.t}</p><p className="mt-2.5 text-[13px] leading-snug opacity-75">{s.d}</p><div className="mt-5 flex items-center justify-between"><span className="text-[14px] font-semibold">{s.p}</span><Arrow size={30} dark={i === 1} /></div></div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </Panel>
  );
}
export function Story({ id, h, img: id1, img2, points = [], stats = [], flip, children }) {
  const T = useT();
  return (
    <Sec id={id} className={`grid items-center gap-12 lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
      <Reveal className="relative">
        <Ph id={id1} w={1300} className="aspect-[4/4.4]" style={{ borderRadius: T.r + 6 }} />
        {img2 && <div className="absolute -bottom-8 -right-4 w-[42%] overflow-hidden border-[6px] shadow-2xl sm:-right-8" style={{ borderRadius: T.r, borderColor: T.paper }}><Ph id={img2} w={600} className="aspect-square" /></div>}
      </Reveal>
      <div>
        <Heading center={false} small {...h} />
        {points.length > 0 && <ul className="mt-8 space-y-3">{points.map(([t, d], i) => <Reveal key={t} d={i * 0.06}><li className="flex gap-4 p-4" style={{ background: T.soft, borderRadius: T.r - 6 }}><span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white" style={{ background: T.a }}>✓</span><div><p className="text-[15px] font-semibold">{t}</p><p className="mt-1 text-[14px] leading-relaxed" style={{ color: T.mute }}>{d}</p></div></li></Reveal>)}</ul>}
        {stats.length > 0 && <div className="mt-8 grid grid-cols-3 gap-3">{stats.map((s, i) => <div key={i} className="py-4 text-center" style={{ background: i === 0 ? T.a : T.soft, color: i === 0 ? T.on : T.ink, borderRadius: T.r - 6 }}><p className="text-[28px]" style={H(T)}><Stat v={s[0]} /></p><p className="text-[11px] opacity-70">{s[1]}</p></div>)}</div>}
        {children}
      </div>
    </Sec>
  );
}
export function Team({ id = "team", h, items }) {
  const T = useT(); const [i, setI] = useState(0); const s = items[i];
  return (
    <Sec id={id}>
      <Heading {...h} />
      <div className="mt-14 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className={`grid grid-cols-2 items-start gap-3 ${items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"}`}>
          {items.map((t, k) => (
            <button key={t.n} type="button" onClick={() => setI(k)} className={`group relative overflow-hidden text-left transition duration-500 ${k === i ? "" : "opacity-80 hover:opacity-100"}`} style={{ borderRadius: T.r - 2, ...(k === i ? { boxShadow: `0 0 0 3px ${T.a2}` } : {}) }}>
              <Ph id={t.id} w={700} className="aspect-[3/4.2] transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-white" style={{ background: "linear-gradient(transparent, rgba(0,0,0,.8))" }}><p className="text-[14px]" style={H(T, { lineHeight: 1 })}>{t.n}</p><p className="mt-0.5 text-[10px] opacity-80">{t.r}</p></div>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease }} className="flex flex-col justify-between p-7" style={{ background: T.soft, borderRadius: T.r + 2 }}>
            <div><p className="text-[11px] font-bold uppercase tracking-[0.08em]" style={{ color: T.a }}>{s.r}{s.y ? ` · ${s.y}` : ""}</p><p className="mt-3 text-[38px]" style={H(T)}>{s.n}</p><p className="mt-4 text-[16px] leading-relaxed">{s.k}</p></div>
            <div className="mt-8">
              {s.x && <div className="flex items-center justify-between p-4" style={{ background: T.paper, borderRadius: T.r - 8 }}><span className="text-[13px]" style={{ color: T.mute }}>{s.x[0]}</span><span className="text-[15px] font-semibold">{s.x[1]}</span></div>}
              <div className="mt-3 flex gap-2">
                <a href="#book" className="flex-1 py-3.5 text-center text-[12px] font-bold uppercase text-white" style={{ background: T.a, borderRadius: 999 }}>{h.cta || "Book"} {s.n.split(" ")[0]}</a>
                <button type="button" onClick={() => setI((i + items.length - 1) % items.length)} className="grid h-12 w-12 place-items-center rounded-full" style={{ background: T.paper }} aria-label="Previous">‹</button>
                <button type="button" onClick={() => setI((i + 1) % items.length)} className="grid h-12 w-12 place-items-center rounded-full text-white" style={{ background: T.dark }} aria-label="Next">›</button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Sec>
  );
}
export function Serve({ id, label, img: pid, items }) {
  const T = useT();
  return (
    <section id={id} className="px-2 py-2 sm:px-3">
      <div className="grid overflow-hidden lg:grid-cols-[.8fr_1.2fr]" style={{ borderRadius: T.r + 10, background: T.panel || `radial-gradient(ellipse at 100% 100%, ${T.a}cc, ${T.dark} 60%)` }}>
        <Ph id={pid} w={1000} className="min-h-[340px]" />
        <div className="p-8 text-white sm:p-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em]">{label[0]} <span style={{ color: T.a2 }}>{label[1]}</span></p>
          <ul className="mt-8">{items.map(([t, d], i) => <Reveal key={t} d={i * 0.06}><li className="group flex flex-wrap items-baseline gap-x-4 border-b py-3" style={{ borderColor: "rgba(255,255,255,.1)" }}><span className="text-[32px] transition-colors duration-300 sm:text-[44px]" style={H(T, { color: i === items.length - 1 ? T.a2 : "#fff" })}>{t}</span><span className="text-[13px] opacity-60">{d}</span></li></Reveal>)}</ul>
        </div>
      </div>
    </section>
  );
}
export function Steps({ id = "process", h, items }) {
  const T = useT();
  return (
    <Sec id={id}>
      <Heading {...h} />
      <div className={`mx-auto mt-14 grid max-w-[1400px] gap-3 sm:grid-cols-2 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
        {items.map(([k, t, d], i) => <Reveal key={t} d={i * 0.07}><div className="relative h-full p-6" style={{ borderRadius: T.r, background: i === 0 ? `linear-gradient(150deg, ${T.a2}, ${T.a})` : T.soft, color: i === 0 ? T.on : T.ink }}><p className="text-[11px] font-bold uppercase tracking-[0.08em] opacity-70">Step {i + 1} · {k}</p><p className="mt-10 text-[22px]" style={H(T, { lineHeight: 1 })}>{t}</p><p className="mt-3 text-[14px] leading-relaxed opacity-75">{d}</p></div></Reveal>)}
      </div>
    </Sec>
  );
}
export function Prices({ id = "prices", h, tabs, note }) {
  const T = useT(); const keys = Object.keys(tabs); const [tab, setTab] = useState(keys[0]);
  return (
    <Panel id={id} dark={false} className="grid gap-10 !py-12 sm:!py-14 lg:grid-cols-[.9fr_1.1fr]">
      <div>
        <Heading center={false} small {...h} />
        <div className="mt-8 flex flex-wrap gap-2">{keys.map((t) => <button key={t} type="button" onClick={() => setTab(t)} className="relative px-5 py-2.5 text-[12px] font-bold uppercase" style={{ borderRadius: 999, background: T.paper }}>{tab === t && <motion.span layoutId={`pt-${id}`} className="absolute inset-0" style={{ background: T.a, borderRadius: 999 }} transition={{ type: "spring", stiffness: 400, damping: 30 }} />}<span className="relative" style={{ color: tab === t ? T.on : T.ink }}>{t}</span></button>)}</div>
        {note && <p className="mt-6 text-[13px]" style={{ color: T.mute }}>{note}</p>}
      </div>
      <AnimatePresence mode="wait">
        <motion.ul key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease }} className="self-center p-2" style={{ background: T.paper, borderRadius: T.r }}>
          {tabs[tab].map(([n, p, d]) => <li key={n} className="flex items-center justify-between gap-4 px-5 py-4" style={{ borderRadius: T.r - 8 }}><span><span className="block text-[16px]">{n}</span>{d && <span className="block text-[12px]" style={{ color: T.mute }}>{d}</span>}</span><span className="shrink-0 text-[16px] font-semibold" style={{ color: T.a }}>{p}</span></li>)}
        </motion.ul>
      </AnimatePresence>
    </Panel>
  );
}
export function Plans({ id = "pricing", h, items }) {
  const T = useT();
  return (
    <Sec id={id}>
      <Heading {...h} />
      <div className={`mx-auto mt-14 grid max-w-[1200px] gap-4 ${items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
        {items.map((p, i) => { const hot = p.hot; return (
          <Reveal key={p.n} d={i * 0.07}><div className="relative flex h-full flex-col p-7" style={{ borderRadius: T.r + 2, background: hot ? T.dark : T.soft, color: hot ? T.on : T.ink, ...(hot ? { boxShadow: `0 30px 70px -30px ${T.a}` } : {}) }}>
            {hot && <span className="absolute right-6 top-6 px-3 py-1 text-[10px] font-bold uppercase" style={{ background: T.a, color: T.on, borderRadius: 999 }}>Most picked</span>}
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em]" style={{ color: hot ? T.a2 : T.a }}>{p.n}</p>
            <p className="mt-5 text-[52px]" style={H(T, { lineHeight: 1 })}>{p.p}<span className="text-[15px] font-normal normal-case opacity-60" style={{ fontFamily: T.bf }}> {p.per}</span></p>
            <p className="mt-3 text-[14px] opacity-70">{p.d}</p>
            <ul className="mt-6 flex-1 space-y-2.5 text-[14px]">{p.f.map((f) => <li key={f} className="flex gap-2.5"><span style={{ color: hot ? T.a2 : T.a }}>●</span>{f}</li>)}</ul>
            <a href="#book" className="mt-8 block py-3.5 text-center text-[13px] font-bold" style={{ borderRadius: 999, background: hot ? T.a : T.paper, color: hot ? T.on : T.ink }}>{p.cta || "Get started"}</a>
          </div></Reveal>
        ); })}
      </div>
    </Sec>
  );
}
export function Bento({ id, h, items }) {
  const T = useT();
  const spans = ["lg:col-span-2 lg:row-span-2", "", "", "", ""];
  return (
    <Sec id={id}>
      <Heading {...h} />
      <div className="mx-auto mt-14 grid max-w-[1300px] auto-rows-[220px] gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((b, i) => (
          <Reveal key={b.t} d={i * 0.05} className={spans[i % 5]}>
            <div className="group relative h-full overflow-hidden p-6" style={{ borderRadius: T.r, background: b.img ? T.dark : i % 3 === 1 ? `linear-gradient(150deg, ${T.a2}, ${T.a})` : T.soft, color: b.img || i % 3 === 1 ? T.on : T.ink }}>
              {b.img && <><Ph id={b.img} w={1000} className="!absolute inset-0 transition duration-700 group-hover:scale-105" /><div className="absolute inset-0" style={{ background: "linear-gradient(transparent 30%, rgba(0,0,0,.75))" }} /></>}
              <div className="relative flex h-full flex-col justify-end">
                {b.v && <p className="text-[48px]" style={H(T, { lineHeight: 1 })}><Stat v={b.v} /></p>}
                <p className="mt-2 text-[18px] font-semibold" style={{ fontFamily: T.hf }}>{b.t}</p>
                {b.d && <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed opacity-75">{b.d}</p>}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Sec>
  );
}
export function Reviews({ id = "reviews", h, items }) {
  const T = useT();
  return (
    <section id={id} className="overflow-hidden py-24">
      <div className="px-4"><Heading {...h} /></div>
      <div className="mt-12 flex overflow-hidden">
        <motion.div className="flex w-max gap-4 pr-4" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 44, repeat: Infinity, ease: "linear" }}>
          {[...items, ...items].map(([q, n, a], i) => (
            <figure key={i} className="w-[320px] shrink-0 p-6 sm:w-[360px]" style={{ borderRadius: T.r, background: i % 3 === 1 ? T.dark : T.soft, color: i % 3 === 1 ? T.on : T.ink }} aria-hidden={i >= items.length}>
              <p className="text-[15px] tracking-[0.2em]" style={{ color: T.a2 }}>★★★★★</p>
              <blockquote className="mt-4 text-[16px] leading-relaxed">&ldquo;{q}&rdquo;</blockquote>
              <figcaption className="mt-5 text-[12px] font-bold uppercase">{n} <span className="font-normal normal-case opacity-60">· {a}</span></figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
export function Gallery({ id = "gallery", h, ids, handle }) {
  const T = useT();
  return (
    <Sec id={id} className="!pt-6">
      <div className="flex flex-wrap items-end justify-between gap-4"><Heading center={false} small {...h} />{handle && <a href="#top" className="group flex items-center gap-3 py-2 pl-5 pr-2 text-[12px] font-bold uppercase" style={{ background: T.soft, borderRadius: 999 }}>{handle} <Arrow size={30} /></a>}</div>
      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {ids.map((pid, i) => <Reveal key={pid + i} d={(i % 4) * 0.05}><div className="group relative overflow-hidden" style={{ borderRadius: T.r - 6 }}><Ph id={pid} w={600} className="aspect-square transition duration-700 group-hover:scale-110" /><span className="absolute inset-0 grid place-items-center bg-black/40 text-[12px] font-bold uppercase text-white opacity-0 transition group-hover:opacity-100">♥ {140 + i * 41}</span></div></Reveal>)}
      </div>
    </Sec>
  );
}
export function Faq({ id = "faq", h, items }) {
  const T = useT(); const [o, setO] = useState(0);
  return (
    <Sec id={id} className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
      <Heading center={false} small {...h} />
      <div className="space-y-2">
        {items.map(([q, a], i) => (
          <div key={q} className="overflow-hidden" style={{ borderRadius: T.r - 4, background: o === i ? T.dark : T.soft, color: o === i ? T.on : T.ink }}>
            <button type="button" onClick={() => setO(o === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[16px] font-semibold" aria-expanded={o === i}>{q}<motion.span animate={{ rotate: o === i ? 45 : 0 }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[18px]" style={{ background: o === i ? T.a : T.paper, color: o === i ? T.on : T.ink }}>+</motion.span></button>
            <AnimatePresence initial={false}>{o === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p className="px-5 pb-5 text-[15px] leading-relaxed opacity-75">{a}</p></motion.div>}</AnimatePresence>
          </div>
        ))}
      </div>
    </Sec>
  );
}
export function Contact({ title, places = [], fields = [], select, button, done = "Thanks — we'll be in touch within the hour.", legal, socials = ["IG", "FB", "G"] }) {
  const T = useT(); const [sent, setSent] = useState(false);
  const field = "w-full border-b bg-transparent py-3 text-[15px] text-white outline-none placeholder:text-white/40 focus:border-white";
  return (
    <section id="book" className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative overflow-hidden p-6 text-white sm:p-12" style={{ borderRadius: T.r + 10, background: T.panel || `radial-gradient(ellipse at 15% 90%, ${T.a}, transparent 55%), ${T.dark}` }}>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Reveal><h2 className="text-[11vw] sm:text-[62px] lg:text-[74px]" style={H(T)}>{title[0]}<br /><span style={{ color: T.a2, fontStyle: T.em ? "italic" : "normal" }}>{title[1]}</span></h2></Reveal>
            <div className="mt-10 grid gap-6 text-[14px] sm:grid-cols-2">{places.map(([n, l]) => <div key={n}><p className="text-[11px] font-bold uppercase tracking-[0.1em] opacity-60">{n}</p><p className="mt-2 whitespace-pre-line leading-relaxed">{l}</p></div>)}</div>
            <div className="mt-8 flex gap-2">{socials.map((s) => <span key={s} className="grid h-10 w-10 place-items-center rounded-full bg-white text-[11px] font-bold" style={{ color: T.a }}>{s}</span>)}</div>
          </div>
          <AnimatePresence mode="wait">
            {sent ? <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="self-center text-center"><p className="text-[44px]" style={H(T)}>Thank you</p><p className="mt-3 opacity-75">{done}</p></motion.div> : (
              <motion.form key="f" onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid content-end gap-2">
                {fields.map(([p, t]) => <input key={p} required placeholder={p} type={t || "text"} className={field} style={{ borderColor: "rgba(255,255,255,.25)" }} />)}
                {select && <select className={field} style={{ borderColor: "rgba(255,255,255,.25)" }}>{select.map((o) => <option key={o} className="text-black">{o}</option>)}</select>}
                <button className="group mt-6 flex items-center justify-between bg-white py-2 pl-6 pr-2 text-[12px] font-bold uppercase" style={{ color: T.a, borderRadius: 999 }}>{button} <Arrow size={36} /></button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t pt-6 text-[11px] uppercase tracking-[0.06em] opacity-60" style={{ borderColor: "rgba(255,255,255,.15)" }}><span>{legal}</span><span>Privacy · Terms</span><span>Concept project · Muhammad Bilal</span></div>
      </div>
    </section>
  );
}
