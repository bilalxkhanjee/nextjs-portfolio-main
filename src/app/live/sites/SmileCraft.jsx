"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/300.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/urbanist/500.css";
import "@fontsource/urbanist/600.css";
import "@fontsource/urbanist/700.css";

// Coded from the "SmileCraft Dentures & Implants" Figma design. Images and icons are the
// originals exported from the design file. Desktop sizes follow the 1920px canvas via --u;
// the phone layout is my own.
const A = (f) => `/live/smilecraft/${f}`;
const NAVY = "#133c75", LIGHT = "#e9f3fc", BLUE = "#1e6bd5", INK = "#121212";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const up = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } };
const CSS = `
.sc{--u:calc(min(100vw,1920px)/1920);font-family:Inter,system-ui,sans-serif;color:${INK};background:#fff;overflow-x:hidden}
.sc .dm{font-family:'DM Sans',system-ui,sans-serif}
.sc .ur{font-family:Urbanist,system-ui,sans-serif}
.sc .px{padding-left:20px;padding-right:20px}
@media(min-width:640px){.sc .px{padding-left:40px;padding-right:40px}}
@media(min-width:1024px){.sc .px{padding-left:calc(160*var(--u));padding-right:calc(160*var(--u))}}
@keyframes scm{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media(max-width:1023px){.sc .mw{max-width:none!important}}
.sc .mq{animation:scm 26s linear infinite}
.sc .float{animation:scf 6s ease-in-out infinite}
@keyframes scf{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
`;
const eyebrow = { color: NAVY, fontWeight: 700, fontSize: fs(28, 16) };
const h2 = { fontWeight: 600, fontSize: fs(60, 30), lineHeight: 1.15, letterSpacing: "-0.01em" };

function Btn({ children, href = "#contact", light, className = "" }) {
  return (
    <a href={href} className={`dm inline-flex items-center justify-center rounded-full font-bold transition duration-300 hover:-translate-y-0.5 hover:shadow-lg ${className}`}
      style={{ background: light ? "transparent" : NAVY, color: "#fff", border: light ? "1.5px solid #fff" : "none", fontSize: fs(18.4, 14), height: "max(46px, calc(62 * var(--u)))", padding: "0 max(22px, calc(36 * var(--u)))" }}>{children}</a>
  );
}

function Logo({ white }) {
  const c = white ? "#fff" : NAVY;
  return (
    <a href="#top" className="flex items-center" style={{ gap: "max(8px, calc(12 * var(--u)))" }}>
      <svg viewBox="0 0 40 52" style={{ width: "max(26px, calc(42 * var(--u)))" }}>
        <defs><linearGradient id={white ? "tw" : "tn"} x1="0" x2="1"><stop offset="0" stopColor={white ? "#fff" : "#dfe6ef"} /><stop offset="1" stopColor={white ? "#cfe0f7" : "#9aa7b8"} /></linearGradient></defs>
        <path d="M8 2c5 0 7 3 12 3s7-3 12-3c6 0 8 6 8 13 0 9-3 14-4 22-1 8-2 13-5 13-4 0-3-15-11-15S13 50 9 50c-3 0-4-5-5-13C3 29 0 24 0 15 0 8 2 2 8 2z" fill={`url(#${white ? "tw" : "tn"})`} />
      </svg>
      <span className="leading-none" style={{ color: c }}>
        <span className="block font-medium" style={{ fontSize: fs(32, 20) }}>SmileCraft</span>
        <span className="mt-1 block" style={{ fontSize: fs(18, 11) }}>Dentures &amp; Implants</span>
      </span>
    </a>
  );
}

const LINKS = [["Home", "#top"], ["About Us", "#about"], ["Services", "#services"], ["Appointment", "#contact"], ["Gallery", "#results"], ["Blogs", "#reviews"]];
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="px relative z-30" style={{ paddingTop: "max(16px, calc(36 * var(--u)))" }}>
      <div className="flex items-center justify-between">
        <Logo />
        <nav className="dm hidden items-center lg:flex" style={{ gap: u(64) }}>
          {LINKS.map(([l, h]) => <a key={l} href={h} className="relative text-[#141414] transition hover:text-[#133c75] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#133c75] after:transition-all hover:after:w-full" style={{ fontSize: fs(18.4, 14) }}>{l}</a>)}
        </nav>
        <div className="flex items-center" style={{ gap: "max(10px, calc(14 * var(--u)))" }}>
          <Btn className="hidden sm:inline-flex">Book Online</Btn>
          <a href="tel:5033807306" aria-label="Call" className="grid place-items-center rounded-full bg-white shadow-sm transition hover:scale-105" style={{ width: "max(46px, calc(62 * var(--u)))", height: "max(46px, calc(62 * var(--u)))" }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill={NAVY}><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1l-2.2 2.23z" /></svg>
          </a>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-[46px] w-[46px] place-items-center rounded-full text-white lg:hidden" style={{ background: NAVY }}>{open ? "✕" : "☰"}</button>
        </div>
      </div>
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="dm absolute inset-x-5 top-full mt-3 grid gap-1 rounded-2xl bg-white p-3 shadow-xl lg:hidden">
          {LINKS.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-[16px] text-[#141414] hover:bg-[#e9f3fc]">{l}</a>)}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-1 rounded-full py-3 text-center font-bold text-white" style={{ background: NAVY }}>Book Online</a>
        </motion.div>
      )}</AnimatePresence>
    </header>
  );
}

const CHIPS = ["General Dentistry", "Orthodontics", "Periodontics", "Endodontics", "Pediatric Dentistry", "Cosmetic Dentistry"];
function Hero() {
  return (
    <section id="top" className="relative" style={{ background: LIGHT }}>
      <Nav />
      <div className="px relative lg:static" style={{ paddingBottom: "max(40px, calc(70 * var(--u)))" }}>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="mw mx-auto text-center font-bold" style={{ color: NAVY, fontSize: fs(116, 42), lineHeight: 1.05, letterSpacing: "-0.02em", marginTop: "max(40px, calc(88 * var(--u)))", maxWidth: u(1200) + "", width: "100%" }}>
          SmileCraft Dentures and Implants
        </motion.h1>
        <div className="relative lg:static lg:flex lg:items-end lg:justify-between" style={{ marginTop: "max(20px, calc(0 * var(--u)))" }}>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.2 }} className="pointer-events-none mx-auto w-[78%] max-w-[420px] lg:absolute lg:left-[calc(681*var(--u))] lg:top-[calc(365*var(--u))] lg:w-[calc(559*var(--u))] lg:max-w-none">
            <img src={A("hero-tooth.png")} alt="Healthy molars with gums" className="float w-full" />
          </motion.div>
          <motion.div {...up} className="relative mt-6 text-center lg:mt-0 lg:text-left" style={{ maxWidth: "max(100%, calc(470 * var(--u)))", paddingTop: "max(0px, calc(250 * var(--u)))" }}>
            <p className="leading-[1.5]" style={{ color: NAVY, fontSize: fs(20, 15), maxWidth: "max(340px, calc(470 * var(--u)))", margin: "0 auto" }}>
              We at <b>SmileCraft Dentures And Implants</b> are experts in creating the highest quality dental prosthetics, using the latest procedures and techniques. Our care and compassion means we provide excellent service for our patients.
            </p>
            <Btn className="mt-6" href="#contact"><span style={{ marginTop: 0 }}>Book An Appointment</span></Btn>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="relative mt-8 lg:mt-0 lg:w-[calc(580*var(--u))]">
            <div className="dm flex flex-wrap justify-center gap-2 lg:justify-start" style={{ gap: "max(8px, calc(12 * var(--u)))" }}>
              {CHIPS.map((c) => <a key={c} href="#services" className="rounded-full bg-white font-bold shadow-[0_2px_10px_rgba(19,60,117,0.06)] transition hover:bg-[#133c75] hover:text-white" style={{ color: NAVY, fontSize: fs(18.4, 13), padding: "max(9px, calc(15 * var(--u))) max(14px, calc(15 * var(--u)))" }}>{c}</a>)}
            </div>
            <p className="dm mt-4 text-center font-bold lg:text-left" style={{ color: NAVY, fontSize: fs(24, 17) }}>... and much more!</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px" style={{ paddingTop: "max(60px, calc(130 * var(--u)))", paddingBottom: "max(60px, calc(120 * var(--u)))" }}>
      <div className="grid items-center gap-8 lg:grid-cols-[calc(405*var(--u))_1fr_calc(405*var(--u))]" style={{ columnGap: u(56) }}>
        <motion.img {...up} src={A("about1.jpg")} alt="Smiling patient in the dental chair" className="hidden w-full rounded-[18px] object-cover lg:block" style={{ aspectRatio: "405/546" }} />
        <motion.div {...up} className="text-center">
          <p style={eyebrow}>About Us</p>
          <h2 className="mt-3" style={{ fontSize: fs(60, 32), lineHeight: 1.15, fontWeight: 300 }}>Hand Crafted <b className="font-semibold">Dental Prosthetics</b></h2>
          <p className="mw mx-auto mt-5 leading-[1.55]" style={{ fontSize: fs(20, 15), maxWidth: u(680) + "" }}>We at AboutSmile Dentures &amp; Implants are experts in creating the highest quality dental prosthetics, using the latest procedures and techniques. Our care and compassion means we provide excellent service for our patients, so you can be sure you&apos;ve come to the right place, With expert denturists, and an in-house lab in Portland Oregon we have many great options available to recreate your beautiful smile.</p>
          <Btn className="mt-8" href="#services">Read More</Btn>
        </motion.div>
        <div className="grid grid-cols-2 gap-3 lg:block">
          <img src={A("about1.jpg")} alt="" className="w-full rounded-[16px] object-cover lg:hidden" style={{ aspectRatio: "405/546" }} />
          <motion.img {...up} src={A("about2.jpg")} alt="Dentist with a young patient" className="w-full rounded-[16px] object-cover lg:rounded-[18px]" style={{ aspectRatio: "405/546" }} />
        </div>
      </div>
    </section>
  );
}

const SERVICES = [["s1.png", "General Dentistry"], ["s2.png", "Cosmetic Dentistry"], ["s3.png", "Pediatric Dentistry"], ["s4.png", "Restorative Dentistry"]];
const SVC_TEXT = "We at AboutSmile Dentures & Implants are experts in creating the highest quality dental prosthetics, using the latest procedures and techniques.";
function Services() {
  const [openI, setOpenI] = useState(-1);
  return (
    <section id="services" className="lg:px-[calc(50*var(--u))]">
      <div className="lg:rounded-[30px]" style={{ background: LIGHT, padding: "max(56px, calc(80 * var(--u))) max(20px, calc(76 * var(--u)))" }}>
        <motion.div {...up} className="text-center">
          <p style={eyebrow}>Our Services</p>
          <h2 className="mt-3 uppercase" style={{ fontSize: fs(60, 28), lineHeight: 1.12, fontWeight: 300 }}>Discover our signature<br />dental services</h2>
        </motion.div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" style={{ marginTop: "max(36px, calc(70 * var(--u)))", gap: "max(14px, calc(24 * var(--u)))" }}>
          {SERVICES.map(([ic, t], i) => (
            <motion.div key={t} {...up} transition={{ ...up.transition, delay: i * 0.08 }} className="group rounded-[18px] bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(19,60,117,0.12)]" style={{ padding: "max(24px, calc(36 * var(--u)))" }}>
              <img src={A(ic)} alt="" className="transition duration-500 group-hover:scale-110" style={{ width: "max(70px, calc(110 * var(--u)))" }} />
              <h3 className="mt-6 font-medium" style={{ color: NAVY, fontSize: fs(26, 19) }}>{t}</h3>
              <p className="mt-4 leading-[1.55] text-[#121212]" style={{ fontSize: fs(17, 14) }}>{SVC_TEXT}</p>
              <AnimatePresence>{openI === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden text-[#3d4a5c]" style={{ fontSize: fs(16, 14) }}><span className="block pt-3">Book a consultation and our team will walk you through options, timing and costs.</span></motion.p>}</AnimatePresence>
              <button onClick={() => setOpenI(openI === i ? -1 : i)} aria-label={`More about ${t}`} className="mt-6 grid place-items-center rounded-full border-[1.5px] transition hover:bg-[#133c75] hover:text-white" style={{ borderColor: NAVY, color: NAVY, width: "max(34px, calc(44 * var(--u)))", height: "max(34px, calc(44 * var(--u)))" }}>
                <span className="text-[20px] leading-none transition" style={{ transform: openI === i ? "rotate(45deg)" : "none" }}>+</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHY = [["f1.png", "Expert", "Dentists"], ["f2.png", "Complete", "Services"], ["f3.png", "Quality", "Treatment"]];
function Why() {
  return (
    <section className="px" style={{ paddingTop: "max(70px, calc(250 * var(--u)))", paddingBottom: "max(60px, calc(140 * var(--u)))" }}>
      <div className="grid items-start gap-10 lg:grid-cols-2" style={{ columnGap: u(100) }}>
        <motion.div {...up}>
          <p style={eyebrow}>Why Choose Us</p>
          <h2 className="mt-3" style={h2}>Why Patients Trust Our Professional Dental Care</h2>
          <p className="mw mt-5 leading-[1.5]" style={{ fontSize: fs(20, 15), maxWidth: u(760) + "" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to</p>
          <img src={A("why-tooth.jpg")} alt="White molar" className="float mt-6 w-[70%] max-w-[360px] lg:ml-[calc(70*var(--u))] lg:mt-[calc(30*var(--u))] lg:w-[calc(440*var(--u))] lg:max-w-none" style={{ mixBlendMode: "multiply" }} />
        </motion.div>
        <div className="grid" style={{ gap: "max(14px, calc(30 * var(--u)))" }}>
          {WHY.map(([ic, a, b], i) => (
            <motion.div key={a} {...up} transition={{ ...up.transition, delay: i * 0.1 }} className="group rounded-[16px] transition duration-300 hover:!bg-[#133c75] hover:text-white" style={{ background: LIGHT, padding: "max(22px, calc(36 * var(--u)))" }}>
              <div className="flex items-center" style={{ gap: "max(14px, calc(26 * var(--u)))" }}>
                <span className="grid shrink-0 place-items-center rounded-[10px]" style={{ background: NAVY, width: "max(52px, calc(74 * var(--u)))", height: "max(52px, calc(74 * var(--u)))" }}>
                  <img src={A(ic)} alt="" style={{ width: "55%", filter: "invert(1)" }} />
                </span>
                <h3 className="font-semibold" style={{ fontSize: fs(28.6, 20) }}><span className="text-[#121212] group-hover:text-white">{a}</span> <span className="group-hover:text-[#9cc4f7]" style={{ color: NAVY }}>{b}</span></h3>
              </div>
              <p className="mw mt-5 leading-[1.6] text-[#141414] group-hover:text-white/85" style={{ fontSize: fs(20.8, 15), maxWidth: u(600) + "" }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor exercitation</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Doctor() {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const tick = (t) => { const p = Math.min(1, (t - t0) / 1400); setN(p * 9.8); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <section className="px" style={{ paddingBottom: "max(60px, calc(120 * var(--u)))" }}>
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_calc(290*var(--u))_calc(370*var(--u))]" style={{ columnGap: u(36) }}>
        <motion.div {...up} className="lg:pr-[calc(60*var(--u))]">
          <h2 style={{ ...h2, fontSize: fs(55.6, 30), fontWeight: 400 }}>Meet Dr.<br /><b className="font-semibold" style={{ color: NAVY }}>Mikhail Govshievich LD</b></h2>
          <div className="mt-6 grid gap-5 leading-[1.6] text-[#3d3b39]" style={{ fontSize: fs(18, 15) }}>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            <p>It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
          </div>
          <Btn className="mt-8" href="#contact">Read More</Btn>
        </motion.div>
        <motion.div {...up} className="ur grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:pt-[calc(30*var(--u))]" style={{ gap: "max(14px, calc(22 * var(--u)))" }}>
          <div className="relative rounded-[18px]" style={{ background: LIGHT, padding: "max(22px, calc(26 * var(--u)))", paddingTop: "max(38px, calc(46 * var(--u)))" }}>
            <span className="absolute left-1/2 top-0 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow" style={{ width: "max(40px, calc(52 * var(--u)))", height: "max(40px, calc(52 * var(--u)))" }}>
              <img src={A("f4.png")} alt="" style={{ width: "50%", opacity: 0.75 }} />
            </span>
            <p className="font-medium text-[#111]" style={{ fontSize: fs(16.4, 13) }}>+25.5%</p>
            <p className="mt-2 font-semibold leading-[1.25]" style={{ color: NAVY, fontSize: fs(30.3, 21) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            <div className="relative mt-8 h-[3px] rounded bg-[#c9d8ec]"><motion.span initial={{ width: 0 }} whileInView={{ width: "78%" }} viewport={{ once: true }} transition={{ duration: 1.4 }} className="absolute left-0 top-0 h-full rounded" style={{ background: NAVY }} /><span className="absolute right-[20%] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full" style={{ background: NAVY }} /></div>
          </div>
          <div ref={ref} className="flex items-center rounded-[16px] text-white" style={{ background: NAVY, padding: "max(14px, calc(18 * var(--u)))", gap: "max(12px, calc(16 * var(--u)))" }}>
            <span className="grid shrink-0 place-items-center rounded-full bg-white font-bold" style={{ color: NAVY, fontSize: fs(25.6, 19), width: "max(54px, calc(64 * var(--u)))", height: "max(54px, calc(64 * var(--u)))" }}>{n.toFixed(1)}</span>
            <span><b className="block" style={{ fontSize: fs(19.6, 16) }}>Overall Clients Rate</b><span className="font-medium opacity-90" style={{ fontSize: fs(16.4, 13) }}>more than 10k reviews</span></span>
          </div>
        </motion.div>
        <motion.div {...up} className="grid grid-cols-2 gap-3 lg:grid-cols-1" style={{ gap: "max(12px, calc(20 * var(--u)))" }}>
          <img src={A("smile.jpg")} alt="Smile during a dental check" className="w-full rounded-[18px] object-cover" style={{ aspectRatio: "330/340" }} />
          <div className="overflow-hidden rounded-[18px]" style={{ background: LIGHT }}><img src={A("doctor.jpg")} alt="Dr. Mikhail Govshievich" className="w-full object-cover" style={{ aspectRatio: "330/420", objectPosition: "top", mixBlendMode: "multiply" }} /></div>
        </motion.div>
      </div>
    </section>
  );
}

function Compare() {
  const [p, setP] = useState(50);
  const box = useRef(null);
  const drag = useRef(false);
  const move = (x) => { const r = box.current.getBoundingClientRect(); setP(Math.max(2, Math.min(98, ((x - r.left) / r.width) * 100))); };
  return (
    <section id="results" className="px">
      <motion.div {...up} ref={box} className="relative mx-auto lg:w-[calc(1400*var(--u))] select-none overflow-hidden rounded-[18px] touch-none" style={{ aspectRatio: "1400/440", minHeight: 200, cursor: "ew-resize" }}
        onPointerDown={(e) => { drag.current = true; move(e.clientX); }} onPointerMove={(e) => drag.current && move(e.clientX)} onPointerUp={() => (drag.current = false)} onPointerLeave={() => (drag.current = false)}>
        <img src={A("after.jpg")} alt="Smile after whitening" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
        <img src={A("before.jpg")} alt="Smile before treatment" className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }} draggable={false} />
        <span className="dm absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[12px] font-bold text-[#133c75]">Before</span>
        <span className="dm absolute right-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[12px] font-bold text-[#133c75]">After</span>
        <div className="absolute inset-y-0 w-[2px] bg-white" style={{ left: `${p}%` }}>
          <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[13px] text-[#133c75] shadow-lg">‹ ›</span>
        </div>
      </motion.div>
    </section>
  );
}

const REVIEWS = [["av1.jpg", "Cameron Williamson"], ["av2.jpg", "Kathryn Murphy"]];
const QUOTE = "“Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.”";
function Reviews() {
  const [start, setStart] = useState(0);
  const arrow = (d, label) => (
    <button aria-label={label} onClick={() => setStart((s) => (s + d + REVIEWS.length) % REVIEWS.length)} className="grid place-items-center rounded-full text-white transition hover:scale-105" style={{ background: NAVY, width: "max(46px, calc(60 * var(--u)))", height: "max(46px, calc(60 * var(--u)))" }}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" strokeWidth="2" style={{ transform: d < 0 ? "rotate(180deg)" : "none" }}><path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
  const list = [REVIEWS[start], REVIEWS[(start + 1) % REVIEWS.length]];
  return (
    <section id="reviews" className="px" style={{ paddingTop: "max(70px, calc(150 * var(--u)))", paddingBottom: "max(60px, calc(140 * var(--u)))" }}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <motion.div {...up}>
          <p style={eyebrow}>Testimonials</p>
          <h2 className="mt-3" style={{ ...h2, maxWidth: "max(300px, calc(900 * var(--u)))" }}>What Our Patients Say About Our Dental Clinic</h2>
        </motion.div>
        <div className="flex gap-3">{arrow(-1, "Previous")}{arrow(1, "Next")}</div>
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-2" style={{ marginTop: "max(36px, calc(80 * var(--u)))", columnGap: u(50) }}>
        <AnimatePresence mode="popLayout">
          {list.map(([av, name], i) => (
            <motion.figure key={name + start} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.08 }} className={i === 1 ? "hidden lg:block" : ""}>
              <span className="grid place-items-center rounded-[8px] text-white" style={{ background: NAVY, width: "max(34px, calc(40 * var(--u)))", height: "max(34px, calc(40 * var(--u)))", fontSize: 28, lineHeight: 1, paddingTop: 10 }}>”</span>
              <blockquote className="mt-6 font-medium leading-[1.55]" style={{ fontSize: fs(22, 16) }}>{QUOTE}</blockquote>
              <figcaption className="mt-7 flex items-center" style={{ gap: "max(12px, calc(16 * var(--u)))" }}>
                <img src={A(av)} alt={name} className="rounded-full object-cover" style={{ width: "max(56px, calc(99 * var(--u)))", height: "max(56px, calc(99 * var(--u)))" }} />
                <span><span className="block font-medium" style={{ fontSize: fs(16, 12) }}>Patient of Clinic</span><b className="font-medium" style={{ fontSize: fs(26, 18) }}>{name}</b></span>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

const FAQ_A = "Lorem ipsum dolor sit amet consectetur. Risus consectetur neque scelerisque senectus augue mattis egestas sit. Mi placerat volutpat mattis cursus quam porta odio mattis facilisis. Nibh.";
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="px" style={{ paddingBottom: "max(60px, calc(150 * var(--u)))" }}>
      <div className="grid items-start gap-8 lg:grid-cols-[calc(620*var(--u))_1fr] lg:pl-[calc(38*var(--u))]" style={{ columnGap: u(105) }}>
        <motion.div {...up} className="lg:pt-[calc(60*var(--u))]">
          <p style={eyebrow}>Frequently asked questions</p>
          <h2 className="mt-3" style={h2}>Frequently Asked Questions (FAQs)</h2>
        </motion.div>
        <div className="grid gap-3">
          {[0, 1, 2, 3].map((i) => {
            const on = open === i;
            return (
              <motion.div key={i} {...up} transition={{ ...up.transition, delay: i * 0.06 }} className="overflow-hidden rounded-[14px] transition-colors duration-300" style={{ background: on ? NAVY : "#fff", borderBottom: on ? "none" : "1px solid #dde3ea", color: on ? "#fff" : "#011632" }}>
                <button onClick={() => setOpen(on ? -1 : i)} className="flex w-full items-center justify-between text-left" style={{ padding: "max(18px, calc(30 * var(--u))) max(16px, calc(36 * var(--u)))", fontSize: on ? fs(24, 16) : fs(21.3, 15) }}>
                  <span>{on ? "" : "• "}Lorem ipsum dolor sit amet consectetur.</span>
                  <span className="grid shrink-0 place-items-center rounded-full border-[1.5px] text-[16px] leading-none" style={{ borderColor: "currentColor", width: 22, height: 22 }}>{on ? "−" : "+"}</span>
                </button>
                <AnimatePresence initial={false}>{on && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                    <p className="mx-[max(16px,calc(36*var(--u)))] border-t border-white/60 leading-[1.5]" style={{ fontSize: fs(24, 15), padding: "max(16px, calc(28 * var(--u))) 0 max(20px, calc(34 * var(--u)))" }}>{FAQ_A}</p>
                  </motion.div>
                )}</AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const INFO = [["i-phone.png", "503-380-7306", "tel:5033807306"], ["i-mail.png", "aboutsmiledentures@gmail.com", "mailto:aboutsmiledentures@gmail.com"], ["i-clock.png", "By Appointment Only"], ["i-pin.png", "9045 S.W. Barbur Blvd, Suite 117\nPortland, OR, 97219"]];
function Contact() {
  const [sent, setSent] = useState(false);
  const field = "dm w-full rounded-[10px] border border-[#b9cbe3] bg-transparent outline-none transition focus:border-[#133c75] focus:bg-white";
  const fstyle = { fontSize: fs(20, 15), padding: "max(10px, calc(14 * var(--u))) max(14px, calc(20 * var(--u)))", color: "#323232" };
  const label = (t) => <span className="dm mb-2 block font-medium text-[#222]" style={{ fontSize: fs(18, 13) }}>{t}</span>;
  return (
    <section id="contact" className="px" style={{ paddingBottom: "max(60px, calc(140 * var(--u)))" }}>
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_calc(740*var(--u))]" style={{ columnGap: u(50) }}>
        <motion.div {...up}>
          <p style={eyebrow}>Get in Touch</p>
          <h2 className="mt-3" style={h2}>We are always ready to help you and answer your questions</h2>
          <p className="mt-5 leading-[1.5]" style={{ fontSize: fs(20, 15) }}>Whether you have a question, a suggestion, or just want to say hello, this is the place to do it. Please fill out the form below with your details and message, and we&apos;ll get back to you as soon as possible.</p>
          <div className="dm mt-8 grid gap-5 sm:grid-cols-2" style={{ rowGap: "max(18px, calc(30 * var(--u)))" }}>
            {INFO.map(([ic, t, h]) => {
              const inner = (<><span className="grid shrink-0 place-items-center rounded-full border border-[#cfd6df]" style={{ width: "max(40px, calc(52 * var(--u)))", height: "max(40px, calc(52 * var(--u)))" }}><img src={A(ic)} alt="" style={{ width: "50%" }} /></span><span className="whitespace-pre-line text-[#222]" style={{ fontSize: fs(18.2, 14) }}>{t}</span></>);
              return h ? <a key={t} href={h} className="flex items-center gap-4 hover:text-[#133c75]">{inner}</a> : <div key={t} className="flex items-center gap-4">{inner}</div>;
            })}
          </div>
          <a href="https://maps.google.com/?q=9045+SW+Barbur+Blvd+Suite+117+Portland+OR+97219" target="_blank" rel="noreferrer" className="mt-8 block overflow-hidden rounded-[16px]"><img src={A("map.jpg")} alt="Map of 9045 S.W. Barbur Blvd, Portland" className="w-full object-cover transition duration-700 hover:scale-105" style={{ aspectRatio: "740/290" }} /></a>
        </motion.div>
        <motion.form {...up} onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="rounded-[20px]" style={{ background: LIGHT, padding: "max(24px, calc(36 * var(--u)))" }}>
          <h3 className="dm" style={{ fontSize: fs(50.7, 28), lineHeight: 1.1 }}>Book An <b style={{ color: NAVY }}>Appointment</b></h3>
          {sent ? (
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="dm mt-8 rounded-[12px] bg-white p-6 text-[16px]" style={{ color: NAVY }}>Thank you! We&apos;ll call you to confirm your appointment.</motion.p>
          ) : (
            <div className="mt-6 grid" style={{ gap: "max(14px, calc(20 * var(--u)))" }}>
              <label>{label("Full Name")}<input required placeholder="John Doe" className={field} style={fstyle} /></label>
              <label>{label("EMAIL")}<input required type="email" placeholder="hello@example.com" className={field} style={fstyle} /></label>
              <label>{label("Service")}<select required defaultValue="" className={field} style={fstyle}><option value="" disabled>Select Service</option>{[...CHIPS, "Dentures", "Implants"].map((c) => <option key={c}>{c}</option>)}</select></label>
              <label>{label("Message")}<textarea rows={4} placeholder="hello@example.com" className={field} style={fstyle} /></label>
              <button className="dm justify-self-start rounded-full font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg" style={{ background: NAVY, fontSize: fs(18.4, 14), height: "max(46px, calc(62 * var(--u)))", padding: "0 max(28px, calc(46 * var(--u)))" }}>Submit</button>
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
}

function Marquee() {
  const row = Array.from({ length: 8 });
  return (
    <div className="overflow-hidden" style={{ paddingBottom: "max(24px, calc(50 * var(--u)))" }}>
      <div className="mq flex w-max items-center whitespace-nowrap font-semibold" style={{ color: NAVY, fontSize: fs(103.9, 48), lineHeight: 1.2 }}>
        {row.map((_, i) => <span key={i} className="flex items-center"><span style={{ padding: `0 ${u(46)}` }}>SmileCraft</span><span aria-hidden style={{ fontSize: "0.85em" }}>✚</span></span>)}
      </div>
    </div>
  );
}

function Footer() {
  const [mail, setMail] = useState(""), [ok, setOk] = useState(false);
  return (
    <footer>
      <div className="px flex flex-col items-start justify-between gap-5 text-white sm:flex-row sm:items-center" style={{ background: BLUE, paddingTop: "max(36px, calc(60 * var(--u)))", paddingBottom: "max(36px, calc(60 * var(--u)))" }}>
        <p style={{ fontSize: fs(60, 26), lineHeight: 1.15 }}>Ready to book your dental care session?</p>
        <Btn light href="#contact">Book An Appointment</Btn>
      </div>
      <div className="px text-white" style={{ background: `linear-gradient(180deg, ${NAVY}, #2461b4)`, paddingTop: "max(48px, calc(70 * var(--u)))" }}>
        <div className="dm grid gap-10 lg:grid-cols-[calc(560*var(--u))_1fr_calc(500*var(--u))]" style={{ columnGap: u(160) }}>
          <div>
            <Logo white />
            <p className="mt-6 leading-[1.5] text-white/90" style={{ fontSize: fs(20, 15) }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            <div className="mt-6 flex gap-3">
              {["M14 8h3V4h-3a4 4 0 00-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z", "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm5.5-1.5a1 1 0 100 2 1 1 0 000-2z", "M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5.2 3L10 15z"].map((d, i) => (
                <a key={i} href="#top" aria-label={["Facebook", "Instagram", "YouTube"][i]} className="grid h-10 w-10 place-items-center rounded-full bg-white transition hover:scale-110"><svg viewBox="0 0 24 24" width="18" height="18" fill={NAVY}><path d={d} /></svg></a>
              ))}
            </div>
          </div>
          <div>
            <p style={{ fontFamily: "Poppins, 'DM Sans', sans-serif", fontWeight: 500, fontSize: fs(26, 19) }}>Quick Links</p>
            <ul className="mt-5 grid gap-3" style={{ fontSize: fs(20, 15) }}>
              {[["Home", "#top"], ["About", "#about"], ["Services", "#services"], ["Testimonials", "#reviews"], ["Contact Us", "#contact"]].map(([l, h]) => <li key={l}><a href={h} className="text-white/90 transition hover:pl-1 hover:text-white">{l}</a></li>)}
            </ul>
          </div>
          <div>
            <p style={{ fontFamily: "Poppins, 'DM Sans', sans-serif", fontWeight: 500, fontSize: fs(26, 19) }}>Newsletter</p>
            <p className="mt-5 leading-[1.5] text-white/90" style={{ fontSize: fs(20, 15) }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.</p>
            <form onSubmit={(e) => { e.preventDefault(); if (mail) setOk(true); }} className="mt-5 flex items-center rounded-[10px] bg-white p-1.5 pl-5">
              <input type="email" required value={mail} onChange={(e) => setMail(e.target.value)} placeholder={ok ? "Subscribed — thank you!" : "Your Email Here"} className="min-w-0 flex-1 bg-transparent text-[#121212] outline-none" style={{ fontSize: fs(16, 14) }} />
              <button aria-label="Subscribe" className="grid h-10 w-10 place-items-center rounded-full bg-[#1d4a3a] transition hover:rotate-12"><svg viewBox="0 0 24 24" width="16" height="16" fill="#fff"><path d="M3 11l18-8-8 18-2-8-8-2z" /></svg></button>
            </form>
          </div>
        </div>
        <div className="dm mt-12 flex flex-col gap-3 border-t border-white/25 text-white/90 sm:flex-row sm:justify-between" style={{ fontSize: fs(20, 13), paddingTop: "max(20px, calc(30 * var(--u)))", paddingBottom: "max(24px, calc(40 * var(--u)))", marginTop: "max(40px, calc(90 * var(--u)))" }}>
          <p>Copyright @2026 SmileCraft Dentures and Implants. All Rights Reserved</p>
          <p className="flex gap-6"><a href="#top" className="hover:text-white">Privacy Policy</a><a href="#top" className="hover:text-white">Terms &amp; Conditions</a></p>
        </div>
      </div>
    </footer>
  );
}

export default function SmileCraft() {
  return (
    <div className="sc">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Hero />
      <About />
      <Services />
      <Why />
      <Doctor />
      <Compare />
      <Reviews />
      <Faq />
      <Contact />
      <Marquee />
      <Footer />
    </div>
  );
}
