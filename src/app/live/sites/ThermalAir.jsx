"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

// Coded from the "Slide 16:9 - 99" HVAC contractor design in the Figma file. Photos, avatars
// and the logo mark are the originals from the design file; partner logos are cut from the
// design's logo strip. Desktop sizes follow the 1920px canvas via --u; the phone layout is mine.
const A = (f) => `/live/thermal-air/${f}`;
const G = "#70de85", INK = "#111111";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const up = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } };
const CSS = `
.ta{--u:calc(min(100vw,1920px)/1920);font-family:Inter,system-ui,sans-serif;color:${INK};background:#fff;overflow-x:hidden}
.ta .px{padding-left:20px;padding-right:20px}
@media(min-width:640px){.ta .px{padding-left:40px;padding-right:40px}}
@media(min-width:1024px){.ta .px{padding-left:calc(160*var(--u));padding-right:calc(160*var(--u))}}
@media(max-width:1023px){.ta .mw{max-width:none!important}}
.ta .taglass{background:rgba(255,255,255,.18);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.35)}
.ta .noscroll{scrollbar-width:none}.ta .noscroll::-webkit-scrollbar{display:none}
@keyframes taPulse{0%{box-shadow:0 0 0 0 rgba(255,255,255,.7)}100%{box-shadow:0 0 0 14px rgba(255,255,255,0)}}
.ta .pulse{animation:taPulse 1.8s ease-out infinite}
@keyframes taLogos{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.ta .logos{animation:taLogos 30s linear infinite}
`;

function Arrow({ dark }) {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke={dark ? "#fff" : INK} strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function Pill({ children, href = "#contact", white, small, onClick, type }) {
  const h = small ? "max(40px, calc(52 * var(--u)))" : "max(48px, calc(74 * var(--u)))";
  const Tag = type ? "button" : "a";
  return (
    <Tag type={type} href={type ? undefined : href} onClick={onClick} className="group inline-flex items-center rounded-full font-medium transition duration-300 hover:shadow-[0_10px_30px_rgba(112,222,133,.45)]" style={{ background: white ? "#fff" : G, color: INK, height: h, paddingLeft: small ? "max(18px, calc(26 * var(--u)))" : "max(22px, calc(50 * var(--u)))", paddingRight: 5, gap: small ? 14 : "max(18px, calc(40 * var(--u)))", fontSize: small ? fs(12.5, 12) : fs(18, 14) }}>
      {children}
      <span className="grid place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1" style={{ background: white ? G : "#fff", width: `calc(${h} - 10px)`, height: `calc(${h} - 10px)` }}><Arrow /></span>
    </Tag>
  );
}
function Logo({ dark, size = 75 }) {
  return <span className="grid shrink-0 place-items-center rounded-full" style={{ background: dark ? INK : "#fff", width: `max(${Math.round(size * 0.68)}px, calc(${size} * var(--u)))`, height: `max(${Math.round(size * 0.68)}px, calc(${size} * var(--u)))` }}><img src={A("logo.svg")} alt="Thermal Air" style={{ width: "51%" }} /></span>;
}

const LINKS = [["Home", "#top"], ["About", "#about"], ["Capabilities", "#help"], ["Projects", "#about"], ["Services", "#help"], ["PMA Programs", "#help"], ["Contact", "#contact"]];
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="px absolute inset-x-0 top-0 z-30" style={{ paddingTop: "max(16px, calc(36 * var(--u)))" }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center" style={{ gap: u(32) }}>
          <a href="#top" aria-label="Thermal Air home"><Logo /></a>
          <nav className="taglass hidden items-center rounded-full lg:flex" style={{ height: u(75), padding: `0 ${u(44)}`, gap: u(36) }}>
            {LINKS.map(([l, h]) => <a key={l} href={h} className="font-light text-[#111] transition hover:text-white" style={{ fontSize: fs(18, 14) }}>{l}</a>)}
          </nav>
        </div>
        <div className="flex items-center" style={{ gap: "max(8px, calc(30 * var(--u)))" }}>
          <a href="#contact" className="hidden items-center rounded-full font-light transition hover:brightness-105 sm:inline-flex" style={{ background: G, height: "max(46px, calc(75 * var(--u)))", padding: `0 max(20px, calc(42 * var(--u)))`, fontSize: fs(18, 14) }}>Request Service</a>
          <button aria-label="Search" className="hidden place-items-center rounded-full bg-white transition hover:scale-105 sm:grid" style={{ width: u(128), height: u(75), minWidth: 70, minHeight: 46 }}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke={INK} strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" strokeLinecap="round" /></svg></button>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="taglass grid place-items-center rounded-full transition hover:bg-white/30" style={{ width: u(128), height: u(75), minWidth: 62, minHeight: 46 }}>
            <span className="grid gap-[5px]"><span className="block h-[2px] w-6 bg-white transition" style={{ transform: open ? "translateY(3.5px) rotate(45deg)" : "none" }} /><span className="block h-[2px] w-6 bg-white transition" style={{ transform: open ? "translateY(-3.5px) rotate(-45deg)" : "none" }} /></span>
          </button>
        </div>
      </div>
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="ml-auto mt-3 grid w-full max-w-[320px] gap-1 rounded-[22px] bg-white p-3 shadow-2xl">
          {LINKS.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-[16px] hover:bg-[#eefaf0]">{l}</a>)}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-1 rounded-full py-3 text-center text-[15px]" style={{ background: G }}>Request Service</a>
        </motion.div>
      )}</AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden text-white" style={{ minHeight: "max(680px, calc(1074 * var(--u)))" }}>
      <motion.img initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} src={A("hero.jpg")} alt="Bright living room with a wall-mounted air conditioner" className="absolute inset-0 h-full w-full object-cover object-[60%_50%] lg:object-center" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(0,0,0,.42), rgba(0,0,0,.08) 60%), linear-gradient(0deg, rgba(0,0,0,.35), transparent 45%)" }} />
      <Nav />
      {/* connector from the AC unit to the comfort card */}
      <div className="pointer-events-none absolute hidden lg:block" style={{ left: u(1137), top: u(250), width: u(181), height: u(115), borderLeft: "1.5px solid rgba(255,255,255,.85)", borderBottom: "1.5px solid rgba(255,255,255,.85)" }}>
        <span className="pulse absolute -left-[7px] -top-[7px] h-3 w-3 rounded-full border-2 border-white bg-white/60" />
        <span className="absolute -bottom-[4px] -right-[4px] h-2 w-2 rounded-full bg-white" />
      </div>
      <motion.a href="#about" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }} className="taglass group absolute hidden rounded-[18px] lg:block" style={{ left: u(1318), top: u(206), width: u(272), padding: u(15) }}>
        <div className="flex items-start justify-between">
          <p className="font-light leading-[1.4]" style={{ fontSize: fs(27.3, 16), padding: `${u(6)} 0 0 ${u(4)}` }}>Experence<br />comfort all<br />year round</p>
          <span className="grid place-items-center rounded-full bg-white transition group-hover:scale-110" style={{ width: u(74), height: u(74) }}><svg viewBox="0 0 24 24" width="22" height="22" fill={INK}><path d="M8 5v14l11-7z" /></svg></span>
        </div>
        <img src={A("exp.jpg")} alt="Outdoor AC unit being serviced" className="mt-4 w-full rounded-[10px] object-cover" style={{ aspectRatio: "242/136" }} />
      </motion.a>
      <div className="px relative flex flex-col justify-end" style={{ minHeight: "max(680px, calc(1074 * var(--u)))", paddingBottom: "max(48px, calc(105 * var(--u)))" }}>
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="taglass self-start rounded-full" style={{ fontSize: fs(18, 12), padding: "max(5px, calc(8 * var(--u))) max(12px, calc(30 * var(--u)))" }}>Lic. #845095 · SMART Local 105 · UA Local 250</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.9 }} className="font-light" style={{ fontSize: fs(100, 42), lineHeight: 1.0, letterSpacing: "-0.02em", marginTop: "max(14px, calc(28 * var(--u)))" }}>Mechanical Contracting.<br />Built to Perform.</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mw leading-[1.4] text-white/90" style={{ fontSize: fs(18, 15), maxWidth: u(670), marginTop: "max(14px, calc(26 * var(--u)))" }}>Full-service commercial and industrial HVAC — from new construction to 24/7 emergency service. Union-trained crews throughout Southern and Northern California.</motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="flex flex-wrap" style={{ gap: "max(10px, calc(14 * var(--u)))", marginTop: "max(22px, calc(36 * var(--u)))" }}>
          <Pill href="#help">View Capabilities</Pill>
          <Pill href="#contact" white>Request Installation</Pill>
        </motion.div>
      </div>
      <a href="#about" className="absolute hidden items-center gap-2 transition hover:translate-y-1 lg:flex" style={{ right: u(160), bottom: u(48), fontSize: fs(18, 14) }}>Explore <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" strokeWidth="2"><path d="M6 9l6 6 6-6" strokeLinecap="round" /></svg></a>
    </section>
  );
}

function CardPlain({ img }) {
  return (
    <div className="group relative flex shrink-0 snap-start flex-col justify-between rounded-[22px] border border-[#cfcfcf] bg-white transition duration-300 hover:border-[#70de85] hover:shadow-[0_18px_40px_rgba(0,0,0,.08)]" style={{ width: "max(240px, calc(328 * var(--u)))", height: "max(170px, calc(219 * var(--u)))", padding: "max(16px, calc(26 * var(--u)))" }}>
      <span className="grid place-items-center rounded-full border-[1.5px] border-[#111] text-[16px] leading-none transition group-hover:rotate-90" style={{ width: 26, height: 26 }}>+</span>
      <div className="flex items-end justify-between gap-3">
        <p className="font-medium leading-[1.2]" style={{ fontSize: fs(28, 20) }}>New Cooling<br />System</p>
        <img src={A(img)} alt="Rooftop condenser units" className="rounded-full object-cover transition duration-500 group-hover:scale-110" style={{ width: "max(52px, calc(84 * var(--u)))", height: "max(52px, calc(84 * var(--u)))" }} />
      </div>
    </div>
  );
}
function CardPhoto() {
  return (
    <div className="group relative shrink-0 snap-start overflow-hidden rounded-[22px]" style={{ width: "max(240px, calc(328 * var(--u)))", height: "max(170px, calc(219 * var(--u)))" }}>
      <img src={A("card2.jpg")} alt="Technician servicing a condenser on a roof" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
      <span className="taglass absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-[14px] text-center font-medium leading-[1.2] text-white" style={{ fontSize: fs(28, 19), padding: "max(8px, calc(12 * var(--u))) max(12px, calc(18 * var(--u)))" }}>New Cooling<br />System</span>
    </div>
  );
}

function About() {
  const track = useRef(null);
  const nudge = (d) => track.current && track.current.scrollBy({ left: d * 340, behavior: "smooth" });
  return (
    <section id="about" className="px" style={{ paddingTop: "max(70px, calc(113 * var(--u)))", paddingBottom: "max(70px, calc(120 * var(--u)))" }}>
      <motion.h2 {...up} className="font-light" style={{ fontSize: fs(80, 34), lineHeight: 1.05, letterSpacing: "-0.02em" }}>Built on Craft. <b className="font-medium">Driven by Results.</b></motion.h2>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[calc(925*var(--u))_1fr]" style={{ columnGap: u(20), marginTop: "max(28px, calc(36 * var(--u)))" }}>
        <motion.div {...up} className="group relative overflow-hidden rounded-[24px]" style={{ aspectRatio: "925/616" }}>
          <img src={A("craft.jpg")} alt="Technician replacing an AC filter" className="absolute inset-0 h-full w-full object-cover transition duration-[1.2s] group-hover:scale-105" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(0,0,0,.55), transparent 50%)" }} />
          <div className="taglass absolute flex items-center rounded-full" style={{ right: "max(12px, calc(93 * var(--u)))", top: "max(12px, calc(58 * var(--u)))", padding: 5 }}>
            {["av1.jpg", "av2.jpg", "av3.jpg", "av4.jpg"].map((a, i) => <img key={a} src={A(a)} alt="" className="rounded-full border-2 border-white object-cover" style={{ width: "max(30px, calc(53 * var(--u)))", height: "max(30px, calc(53 * var(--u)))", marginLeft: i ? "calc(-14 * var(--u))" : 0 }} />)}
            <span className="ml-1 grid place-items-center rounded-full border border-white text-white" style={{ width: "max(24px, calc(38 * var(--u)))", height: "max(24px, calc(38 * var(--u)))" }}>+</span>
          </div>
          <p className="absolute font-light text-white" style={{ left: "max(18px, calc(39 * var(--u)))", bottom: "max(18px, calc(48 * var(--u)))", fontSize: fs(50, 22), lineHeight: 1.15, maxWidth: "max(260px, calc(700 * var(--u)))" }}>We are the <span className="px-1" style={{ background: G }}>ultimate</span> design and installation authority.</p>
        </motion.div>
        <motion.div {...up} className="min-w-0 lg:pt-[calc(58*var(--u))]">
          <div className="relative">
            <div ref={track} className="noscroll flex snap-x snap-mandatory gap-4 overflow-x-auto lg:-mr-[calc(160*var(--u))] lg:pr-[calc(160*var(--u))]" style={{ gap: "max(12px, calc(28 * var(--u)))" }}>
              <CardPlain img="units.jpg" />
              <CardPhoto />
              <CardPlain img="units.jpg" />
              <CardPhoto />
            </div>
          </div>
          <p className="mw mt-8 leading-[1.75]" style={{ fontSize: fs(20, 15), maxWidth: u(650), marginTop: "max(24px, calc(40 * var(--u)))" }}>Thermal Air Conditioning, Inc. is a full-service mechanical contractor serving commercial and industrial clients across Southern and Northern California. As a signatory with SMART Local 105 and UA Local 250, we bring union-trained craftsmanship to every project.</p>
          <div className="mt-8 flex items-center gap-3" style={{ marginTop: "max(24px, calc(44 * var(--u)))" }}>
            <Pill href="#help">Learn More</Pill>
            <button aria-label="Previous" onClick={() => nudge(-1)} className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-[#cfcfcf] transition hover:border-[#70de85] hover:bg-[#70de85]"><span style={{ transform: "rotate(180deg)" }}><Arrow /></span></button>
            <button aria-label="Next" onClick={() => nudge(1)} className="grid h-11 w-11 place-items-center rounded-full border border-[#cfcfcf] transition hover:border-[#70de85] hover:bg-[#70de85]"><Arrow /></button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const HELP = [
  { img: "help1.jpg", alt: "Technician installing a ceiling cassette unit", t: "General Contractors & Developers", d: "Competitive mechanical bids, union labor, full plan-and-spec execution for commercial, industrial, and institutional projects.", chips: ["RTU Installation", "Ductwork", "Piping", "Controls"], cta: "View Capabilities" },
  { img: "help2.jpg", alt: "Technician fitting an indoor AC unit", t: "Building Owners & Property Managers", d: "Preventive maintenance, emergency repair, and full-service HVAC support to keep your buildings running — 24/7/365.", chips: ["PMA Plans", "Emergency", "Retrofits"], cta: "Request Service" },
];
function Help() {
  return (
    <section id="help" className="px bg-[#f5f5f5]" style={{ paddingTop: "max(70px, calc(110 * var(--u)))", paddingBottom: "max(50px, calc(62 * var(--u)))" }}>
      <motion.div {...up} className="text-center">
        <h2 style={{ fontSize: fs(80, 36), lineHeight: 1.1, letterSpacing: "-0.02em" }}>How Can We Help?</h2>
        <p className="mt-4" style={{ fontSize: fs(20, 15) }}>Two ways we serve — pick the path that fits your needs.</p>
      </motion.div>
      <div className="grid gap-4 lg:grid-cols-2" style={{ gap: u(20), marginTop: "max(32px, calc(58 * var(--u)))" }}>
        {HELP.map((c, i) => (
          <motion.article key={c.t} {...up} transition={{ ...up.transition, delay: i * 0.12 }} className="group relative overflow-hidden rounded-[24px]" style={{ minHeight: "max(440px, calc(609 * var(--u)))" }}>
            <img src={A(c.img)} alt={c.alt} className="absolute inset-0 h-full w-full object-cover transition duration-[1.2s] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
            <div className="absolute rounded-[18px] text-center text-white transition duration-500 group-hover:-translate-y-2" style={{ left: "max(12px, calc(30 * var(--u)))", right: "max(12px, calc(30 * var(--u)))", bottom: "max(12px, calc(30 * var(--u)))", padding: "max(18px, calc(26 * var(--u)))", background: "rgba(120,120,120,.35)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", border: `1.5px solid ${G}` }}>
              <h3 style={{ fontSize: fs(30, 21) }}>{c.t}</h3>
              <p className="mx-auto mt-3 leading-[1.4] text-white/95" style={{ fontSize: fs(18, 14), maxWidth: "max(280px, calc(640 * var(--u)))" }}>{c.d}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2" style={{ gap: u(10) }}>
                {c.chips.map((ch) => <span key={ch} className="rounded-full" style={{ background: G, fontSize: fs(16, 12), padding: "max(4px, calc(6 * var(--u))) max(14px, calc(20 * var(--u)))" }}>{ch}</span>)}
              </div>
              <div className="mt-5" style={{ marginTop: "max(16px, calc(26 * var(--u)))" }}><Pill small href="#contact">{c.cta}</Pill></div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

const STATS = [[35, "+", "Years in Business"], [500, "+", "Projects Completed"], [null, "24/7", "Emergency Response"], [2, "", "Union Locals"]];
function Stat({ n, suf, label }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (n === null) return;
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const step = (t) => { const p = Math.min(1, (t - t0) / 1500); setV(Math.round(n * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el); return () => io.disconnect();
  }, [n]);
  return (
    <div ref={ref} className="text-center text-white">
      <p className="font-light leading-none" style={{ fontSize: fs(130.4, 56), letterSpacing: "-0.03em" }}>{n === null ? suf : `${v}${suf}`}</p>
      <p className="mt-3 font-medium uppercase" style={{ fontSize: fs(23.4, 13), marginTop: "max(10px, calc(18 * var(--u)))" }}>{label}</p>
    </div>
  );
}
function Stats() {
  return (
    <section className="px grid grid-cols-2 gap-y-10 lg:grid-cols-4" style={{ background: G, paddingTop: "max(44px, calc(66 * var(--u)))", paddingBottom: "max(44px, calc(66 * var(--u)))" }}>
      {STATS.map(([n, s, l]) => <Stat key={l} n={n} suf={s} label={l} />)}
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const field = "w-full bg-[#f3f3f3] outline-none transition placeholder:text-[#676767] focus:bg-[#eaf8ed] focus:ring-1 focus:ring-[#70de85]";
  const fst = { fontSize: fs(16, 14), padding: "max(12px, calc(16 * var(--u))) max(14px, calc(15 * var(--u)))" };
  return (
    <section id="contact" className="px" style={{ paddingTop: "max(70px, calc(126 * var(--u)))", paddingBottom: "max(70px, calc(126 * var(--u)))" }}>
      <motion.div {...up} className="grid overflow-hidden rounded-[28px] bg-[#fafafa] lg:grid-cols-[calc(788*var(--u))_1fr]">
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ padding: "max(28px, calc(78 * var(--u))) max(20px, calc(109 * var(--u)))" }}>
          <h2 className="uppercase" style={{ fontSize: fs(42, 28), lineHeight: 1.1 }}>Send us a message</h2>
          <p className="mw mt-4 leading-[1.5]" style={{ fontSize: fs(16, 14), maxWidth: u(560) }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 rounded-[16px] p-6 text-[16px]" style={{ background: "#eaf8ed" }}>Thanks — a Thermal Air coordinator will reach out within one business day.</motion.div>
            ) : (
              <motion.div key="f" exit={{ opacity: 0 }} className="grid" style={{ gap: "max(10px, calc(18 * var(--u)))", marginTop: "max(22px, calc(40 * var(--u)))", maxWidth: "max(100%, calc(560 * var(--u)))" }}>
                <div className="grid grid-cols-2" style={{ gap: u(8) }}><input required aria-label="First name" placeholder="First Name" className={field} style={fst} /><input aria-label="Last name" placeholder="Last Name" className={field} style={fst} /></div>
                <input aria-label="Phone number" type="tel" placeholder="Phone Number" className={field} style={fst} />
                <input required aria-label="Email" type="email" placeholder="Email" className={field} style={fst} />
                <textarea aria-label="Message" rows={5} placeholder="Message" className={field} style={fst} />
                <div style={{ marginTop: "max(8px, calc(18 * var(--u)))" }}><Pill type="submit">Submit</Pill></div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
        <div className="relative min-h-[300px]"><img src={A("contact.jpg")} alt="Technician installing condenser units on a rooftop" className="absolute inset-0 h-full w-full object-cover" /></div>
      </motion.div>
    </section>
  );
}

const LOGOS = ["buffer", "udemy", "rackspace", "proton", "convertkit", "lumala"];
function Logos() {
  return (
    <section className="overflow-hidden bg-[#fafafa]" style={{ paddingTop: "max(30px, calc(68 * var(--u)))", paddingBottom: "max(30px, calc(68 * var(--u)))" }}>
      <div className="logos flex w-max items-center lg:hidden">{[...LOGOS, ...LOGOS].map((l, i) => <img key={i} src={A(`lg-${l}.png`)} alt={l} className="mx-6 h-[52px] w-auto" />)}</div>
      <div className="px hidden items-center justify-between lg:flex lg:px-[calc(113*var(--u))]">{LOGOS.map((l) => <img key={l} src={A(`lg-${l}.png`)} alt={l} className="w-auto opacity-90 transition hover:opacity-100" style={{ height: u(101) }} />)}</div>
    </section>
  );
}

const COLS = [
  ["Resources & Support", ["FAQ: Cancelling Orders", "FAQ: Pre-Order/Back-Order", "FAQ: Wish List"]],
  ["Customer Service", ["Contact Us", "Start a Return", "Return Policy", "Request Account Information"]],
  ["Shopping Help", ["International Shipping", "Payments Accepted", "Privacy Policy", "Shipping Information", "Shipping Restrictions", "In-Store Pickup"]],
  ["Company Info", ["About Us", "Business Location", "Terms Of Use", "Why Shop With Us?"]],
];
function Footer() {
  return (
    <footer className="px" style={{ background: `radial-gradient(ellipse at 50% 70%, #9be8a8 0%, ${G} 60%)`, paddingTop: "max(48px, calc(74 * var(--u)))" }}>
      <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
        <div>
          <Logo dark size={115} />
          <p className="mw mt-5 leading-[1.4]" style={{ fontSize: fs(18, 14), maxWidth: u(660) }}>Full-service commercial and industrial HVAC — from new construction to 24/7 emergency service. Union-trained crews throughout Southern and Northern California.</p>
        </div>
        <a href="#contact" className="group relative block shrink-0 overflow-hidden rounded-[18px]" style={{ width: "max(240px, calc(335 * var(--u)))", aspectRatio: "335/218" }}>
          <img src={A("footcard.jpg")} alt="Technician servicing an outdoor unit" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
          <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/40 text-white transition group-hover:rotate-45">↗</span>
          <span className="absolute bottom-4 left-4 text-white" style={{ fontSize: fs(24, 17), fontVariant: "small-caps" }}>Contact With Us</span>
        </a>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-[calc(462*var(--u))_calc(442*var(--u))_calc(381*var(--u))_1fr]" style={{ marginTop: "max(40px, calc(90 * var(--u)))" }}>
        {COLS.map(([h, items]) => (
          <div key={h}>
            <p style={{ fontSize: fs(28, 18), fontVariant: "small-caps" }}>{h}</p>
            <ul className="mt-5 grid" style={{ gap: "max(10px, calc(20 * var(--u)))" }}>{items.map((it) => <li key={it}><a href="#top" className="transition hover:pl-1 hover:underline" style={{ fontSize: fs(18, 14) }}>{it}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-col-reverse items-start justify-between gap-5 border-t border-black/10 sm:flex-row sm:items-center lg:mx-[calc(-58*var(--u))] lg:px-[calc(72*var(--u))]" style={{ marginTop: "max(40px, calc(80 * var(--u)))", paddingTop: "max(20px, calc(32 * var(--u)))", paddingBottom: "max(24px, calc(40 * var(--u)))" }}>
        <p style={{ fontSize: fs(20, 14) }}>Copyright © 2026 <b className="font-semibold">Thermal Air</b>  All Rights Reserved.</p>
        <div className="flex gap-3">
          {[["X", "M4 4l16 16M20 4L4 20"], ["Facebook", "M14 8h3V4h-3a4 4 0 00-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z"], ["Instagram", "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8z"], ["LinkedIn", "M4 9h4v11H4zM6 3a2 2 0 110 4 2 2 0 010-4zM10 9h4v1.6c.6-1 1.9-1.9 3.6-1.9 3 0 3.4 2 3.4 4.5V20h-4v-5.8c0-1.4 0-3-1.8-3S13 12.6 13 14.1V20h-3z"]].map(([n, d]) => (
            <a key={n} href="#top" aria-label={n} className="grid h-10 w-10 place-items-center rounded-full bg-white/25 transition hover:bg-white"><svg viewBox="0 0 24 24" width="16" height="16" fill={n === "X" ? "none" : INK} stroke={n === "X" ? INK : "none"} strokeWidth="2.4"><path d={d} /></svg></a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function ThermalAir() {
  return (
    <div className="ta">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Hero />
      <About />
      <Help />
      <Stats />
      <Contact />
      <Logos />
      <Footer />
    </div>
  );
}
