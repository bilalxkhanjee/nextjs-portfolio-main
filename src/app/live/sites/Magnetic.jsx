"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/urbanist/400.css";
import "@fontsource/urbanist/500.css";
import "@fontsource/urbanist/600.css";
import "@fontsource/urbanist/700.css";

// Coded from the second "Inciter Sigma" Figma variant, rebranded as Magnetic.
// Every image comes from the design file. Desktop sizes follow the 1920px canvas
// through --u (1 design px); phone layout is my own.
const A = (f) => `/live/magnetic/${f}`;
const G = "#104522";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const up = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } };

const CSS = `
.mg{--u:calc(min(100vw,1920px)/1920);font-family:Urbanist,system-ui,sans-serif;color:#0d0d0d;background:#fff;overflow-x:hidden}
.mg .px{padding-left:20px;padding-right:20px}
@media(min-width:640px){.mg .px{padding-left:40px;padding-right:40px}}
@media(min-width:1024px){.mg .px{padding-left:calc(160*var(--u));padding-right:calc(160*var(--u))}}
.mg .noscroll::-webkit-scrollbar{display:none}.mg .noscroll{scrollbar-width:none}
@keyframes mgfloat{0%,100%{transform:translate3d(0,0,0) rotate(0)}50%{transform:translate3d(0,-1.2%,0) rotate(1.5deg)}}
`;

function Mark({ size = 34, color = "currentColor" }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} fill="none" stroke={color} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M8 31V15a12 12 0 0 1 24 0v16" />
      <path d="M15 31V15a5 5 0 0 1 10 0v16" />
      <path d="M8 26h7M25 26h7" />
    </svg>
  );
}
function Logo({ light, big }) {
  const s = big ? 30.8 : 30;
  return (
    <a href="#home" className="inline-flex items-center gap-2.5 font-semibold tracking-tight" style={{ color: light ? "#fff" : "#0b0b0b", fontSize: fs(s, 22) }}>
      <Mark size={big ? 40 : 38} />MAGNETIC
    </a>
  );
}

const LINKS = ["Home", "Services", "Work", "About", "Contact"];
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="px absolute inset-x-0 z-30" style={{ top: "max(20px, calc(44 * var(--u)))" }}>
      <div className="flex items-center justify-between">
        <Logo />
        <nav className="hidden items-center rounded-2xl border border-black/5 bg-white/60 shadow-[0_4px_30px_rgba(0,0,0,.05)] backdrop-blur-md lg:flex" style={{ gap: u(40), padding: `${u(18)} ${u(40)}` }}>
          {LINKS.map((l, i) => (
            <a key={l} href={`#${l.toLowerCase()}`} className={i === 0 ? "font-bold text-[#252432]" : "text-[#8987a1] transition hover:text-[#252432]"} style={{ fontSize: fs(16, 14) }}>{l}</a>
          ))}
        </nav>
        <a href="#contact" className="hidden rounded-[10px] bg-black font-bold text-white transition hover:bg-[#104522] lg:block" style={{ fontSize: fs(16, 14), padding: `${u(18)} ${u(36)}` }}>Get in Touch</a>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-xl bg-black text-white lg:hidden">{open ? "✕" : "☰"}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-3 grid gap-1 rounded-2xl border border-black/5 bg-white/95 p-3 shadow-xl backdrop-blur lg:hidden">
            {LINKS.map((l) => <a key={l} onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`} className="rounded-lg px-3 py-3 text-[16px] font-semibold text-[#252432]">{l}</a>)}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-1 rounded-lg bg-black px-3 py-3 text-center font-bold text-white">Get in Touch</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

const WORD = ["M", "A", "G", "N", "E", "T", "I", "C"];
function Hero() {
  return (
    <section id="home" className="relative overflow-hidden rounded-b-[28px] bg-[#f8f8f6] lg:rounded-b-[40px]">
      <div className="relative h-[760px] sm:h-[900px] lg:h-auto lg:aspect-[1920/1214]">
        {/* ring: the design blends the render with EXCLUSION over the light background */}
        <div className="pointer-events-none absolute left-1/2 top-[90px] w-[210vw] -translate-x-[46%] sm:top-[60px] sm:w-[150vw] lg:left-[-20.8%] lg:top-[-19.9%] lg:w-[141%] lg:translate-x-0">
          <motion.img src={A("ring.jpg")} alt="" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} className="w-full" style={{ animation: "mgfloat 9s ease-in-out infinite", filter: "invert(0.973)" }} />
        </div>
        <Nav />
        <h1 className="absolute flex items-center justify-between" style={{ left: "4.43%", right: "4.43%", top: "max(130px, 20%)" }} aria-label="Magnetic">
          {WORD.map((c, i) => (
            <motion.img key={i} src={A(`L_${c}.webp`)} alt="" initial={{ opacity: 0, y: 40, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 0.25 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="h-auto" style={{ width: "7.9%", minWidth: 34 }} />
          ))}
        </h1>
        <div className="absolute bottom-8 left-5 right-5 sm:left-10 sm:right-auto lg:static">
          <HeroCopy />
        </div>
        <a href="#contact" className="group absolute hidden place-items-center rounded-full bg-[#111] text-center text-white transition hover:scale-105 sm:grid" style={{ width: u(207), height: u(207), minWidth: 130, minHeight: 130, right: "8.85%", top: "max(560px, 77.4%)" }}>
          <span>
            <svg viewBox="0 0 24 24" className="mx-auto mb-2 transition group-hover:rotate-45" style={{ width: fs(32, 20) }} fill="none" stroke="#fff" strokeWidth="1.6"><path d="M6 18 18 6M8 6h10v10" /></svg>
            <span className="block uppercase leading-tight" style={{ fontSize: fs(20, 12) }}>lET’S DISCUSS<br />YOUR PROJECT</span>
          </span>
        </a>
      </div>
    </section>
  );
}
function HeroCopy() {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }} >
      <style>{`@media(min-width:1024px){.mg .herocopy{position:absolute;left:calc(85*var(--u));top:calc(930*var(--u));width:max(470px,calc(430*var(--u)))}}`}</style>
      <div className="herocopy max-w-[420px]">
        <p className="leading-[1.3]" style={{ fontSize: fs(22, 17) }}>We offer tailored services to meet diverse client needs, from mobile app development and full-stack web platforms to cloud transformation, AI-driven products, and connected-device</p>
        <div className="mt-6 flex flex-wrap gap-4" style={{ marginTop: "max(22px, calc(28 * var(--u)))" }}>
          <a href="#services" className="rounded-[10px] bg-[#111] text-white transition hover:bg-[#104522]" style={{ fontSize: fs(26.67, 17), padding: `max(12px, ${u(14)}) max(24px, ${u(48)})` }}>Get Started</a>
          <a href="#work" className="rounded-[10px] border border-black/25 bg-white/40 backdrop-blur transition hover:bg-white" style={{ fontSize: fs(26.67, 17), padding: `max(12px, ${u(14)}) max(24px, ${u(48)})` }}>See Details</a>
        </div>
      </div>
    </motion.div>
  );
}

function Clients() {
  return (
    <section className="px text-center" style={{ paddingTop: "max(48px, calc(59 * var(--u)))" }}>
      <motion.p {...up} style={{ fontSize: fs(22.67, 16), color: "#111" }}>Featured Clients</motion.p>
      <div className="mx-auto mt-4 h-px max-w-[560px] bg-gradient-to-r from-transparent via-black/25 to-transparent" style={{ width: u(560) }} />
      <div className="noscroll mt-8 overflow-x-auto">
        <motion.img {...up} src={A("clients.png")} alt="Huawei, Dell, VMware, EGR, Delight, That, Ingram Micro" className="mx-auto h-auto max-w-none mix-blend-multiply" style={{ width: "max(760px, calc(1170 * var(--u)))" }} />
      </div>
    </section>
  );
}

const SERVICES = ["UI/UX Design", "Web Development", "Mobile Development", "DevOps & Automation", "AI & Machine Learning", "Cloud Solutions"];
function Services() {
  const [open, setOpen] = useState(5);
  return (
    <section id="services" className="relative grid items-center gap-10 lg:gap-0 lg:grid-cols-[calc(921*var(--u))_1fr]" style={{ paddingTop: "max(56px, calc(140 * var(--u)))" }}>
      <motion.img {...up} src={A("macbook.jpg")} alt="Laptop and phone showing a kawaii shop website" className="mx-auto w-[92%] max-w-[700px] lg:mx-0 lg:w-full lg:max-w-none" style={{ aspectRatio: "921/799", objectFit: "cover" }} />
      <div className="px lg:!pl-0" style={{ paddingRight: undefined }}>
        <div className="lg:pr-[calc(160*var(--u))]" style={{ maxWidth: "100%" }}>
          <div className="lg:-ml-[calc(61*var(--u))]">
            {SERVICES.map((s, i) => (
              <div key={s} className="border-b border-black/15 last:border-b-0">
                <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-baseline text-left" style={{ paddingTop: "max(18px, calc(38 * var(--u)))", paddingBottom: "max(18px, calc(38 * var(--u)))" }}>
                  <span className="font-bold" style={{ color: G, fontSize: fs(35, 20), minWidth: "max(44px, calc(106 * var(--u)))" }}>{String(i + 1).padStart(2, "0")}/</span>
                  <span className="font-semibold leading-none transition-transform duration-300 hover:translate-x-2" style={{ color: G, fontSize: fs(55, 26) }}>{s}</span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
                      <div style={{ paddingLeft: "max(60px, calc(120 * var(--u)))", paddingBottom: "max(22px, calc(34 * var(--u)))" }}>
                        <p className="max-w-[560px] leading-[1.35] text-[#0d0d0d]" style={{ fontSize: fs(18, 15), marginTop: u(-14) }}>We offer tailored services to meet diverse client needs, from mobile app development and full-stack web platforms to cloud transformation, AI-driven products, and connected-device</p>
                        <a href="#contact" className="group mt-6 inline-flex items-center gap-3 font-semibold" style={{ color: G, fontSize: fs(18, 15) }}>Learn More <span className="grid h-11 w-11 place-items-center rounded-full border border-black/40 transition group-hover:bg-[#104522] group-hover:text-white">↗</span></a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const PROJECTS = [
  { img: "proj1.jpg", cat: "Web Development" }, { img: "proj2.jpg", cat: "Web Development" }, { img: "proj3.jpg", cat: "UI/UX Design" }, { img: "proj4.jpg", cat: "Mobile Development" },
  { img: "proj3.jpg", cat: "UI/UX Design" }, { img: "proj4.jpg", cat: "Mobile Development" }, { img: "proj2.jpg", cat: "Web Development" }, { img: "proj1.jpg", cat: "UI/UX Design" },
];
const CATS = ["All", "Web Development", "Mobile Development", "UI/UX Design"];
function Projects() {
  const [cat, setCat] = useState("All");
  const list = PROJECTS.filter((p) => cat === "All" || p.cat === cat);
  return (
    <section id="work" className="px" style={{ paddingTop: "max(70px, calc(122 * var(--u)))", paddingLeft: undefined }}>
      <div className="lg:-mx-[calc(10*var(--u))]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <motion.h2 {...up} className="leading-none tracking-[-0.02em]" style={{ fontSize: fs(75, 36) }}>Project That Made it Live</motion.h2>
          <div className="noscroll -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <div className="inline-flex rounded-full p-1.5" style={{ background: G }}>
              {CATS.map((c) => (
                <button key={c} onClick={() => setCat(c)} className="relative whitespace-nowrap rounded-full font-semibold transition-colors" style={{ fontSize: fs(18, 14), padding: `max(9px, ${u(12)}) max(18px, ${u(30)})`, color: cat === c ? G : "#fff" }}>
                  {cat === c && <motion.span layoutId="mgcat" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{c === "All" ? <span className="inline-block" style={{ minWidth: u(64) }}>All</span> : c}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <motion.div layout className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4" style={{ marginTop: "max(32px, calc(52 * var(--u)))", gap: "max(16px, calc(20 * var(--u)))" }}>
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.a layout key={p.img + p.cat + i} href="#contact" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35 }} className="group block overflow-hidden rounded-[12px] shadow-[0_8px_30px_rgba(0,0,0,.08)]" style={{ background: G }}>
                <div className="overflow-hidden" style={{ aspectRatio: "390/235" }}><img src={A(p.img)} alt="Project preview" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
                <div className="flex items-end justify-between px-4 py-3" style={{ padding: `max(12px, ${u(14)}) max(16px, ${u(23)})` }}>
                  <div>
                    <p className="font-bold uppercase tracking-wide text-[#c5c5c5]" style={{ fontSize: fs(10, 9) }}>CLICK HERE TO VISIT</p>
                    <p className="font-bold text-white" style={{ fontSize: fs(19, 13) }}>HTML TUTORIAL</p>
                  </div>
                  <span className="mb-1 text-white transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function useCarousel(count) {
  const ref = useRef(null);
  const [pos, setPos] = useState(0);
  const go = (d) => { const el = ref.current; if (!el) return; const step = el.firstElementChild ? el.firstElementChild.getBoundingClientRect().width : el.clientWidth / 3; el.scrollBy({ left: d * step, behavior: "smooth" }); };
  useEffect(() => { const el = ref.current; if (!el) return; const f = () => setPos(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)); el.addEventListener("scroll", f, { passive: true }); f(); return () => el.removeEventListener("scroll", f); }, [count]);
  return { ref, pos, go };
}
function Arrows({ go, light }) {
  const cls = light ? "bg-white text-[#104522] hover:bg-[#d8f0de]" : "border border-black/30 bg-white text-[#111] hover:bg-[#104522] hover:text-white";
  return (
    <div className="flex gap-3">
      {[-1, 1].map((d) => (
        <button key={d} aria-label={d < 0 ? "Previous" : "Next"} onClick={() => go(d)} className={`grid place-items-center rounded-full transition ${cls}`} style={{ width: "max(46px, calc(58 * var(--u)))", height: "max(46px, calc(58 * var(--u)))" }}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d={d < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} /></svg>
        </button>
      ))}
    </div>
  );
}

const TEAM = [{ img: "team1.jpg", role: "UI/UX Designer" }, { img: "team2.jpg", role: "Developer" }, { img: "team3.jpg", role: "CTO" }, { img: "team4.jpg", role: "CEO" }, { img: "team1.jpg", role: "Project Manager" }, { img: "team2.jpg", role: "QA Lead" }];
function Team() {
  const c = useCarousel(TEAM.length);
  return (
    <section id="about" className="px-3 sm:px-6 lg:px-[calc(100*var(--u))]" style={{ paddingTop: "max(72px, calc(193 * var(--u)))" }}>
      <motion.div {...up} className="overflow-hidden rounded-[24px] text-white" style={{ background: G, paddingTop: "max(40px, calc(76 * var(--u)))", paddingBottom: "max(36px, calc(76 * var(--u)))" }}>
        <div className="grid gap-6 px-6 sm:px-10 lg:grid-cols-[calc(706*var(--u))_1fr] lg:gap-0 lg:pl-[calc(120*var(--u))] lg:pr-[calc(100*var(--u))]">
          <p className="order-2 max-w-[440px] leading-[1.5] text-white/90 lg:order-1 lg:pt-[calc(11*var(--u))]" style={{ fontSize: fs(18, 15) }}>Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscin Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore Magna Aliqua. Ut Eno Minim Veniam, Nostrud Exercitation Ullamco Laboris Velit Esse Cillum Dolore Eu Mollit Anim Id Est Laborum.</p>
          <div className="order-1 lg:order-2">
            <p style={{ fontSize: fs(19.6, 15) }}>Our Team</p>
            <h2 className="mt-1 leading-[1.2]" style={{ fontSize: fs(50, 30) }}>OUR Team Consists Of Specialists<br className="hidden sm:block" /> With Extensive Experence</h2>
          </div>
        </div>
        <div ref={c.ref} className="noscroll mt-10 flex snap-x snap-mandatory overflow-x-auto lg:-ml-[calc(271*var(--u))]" style={{ marginTop: "max(36px, calc(60 * var(--u)))", gap: "max(16px, calc(49 * var(--u)))", paddingLeft: "max(24px, 0px)" }}>
          {TEAM.map((t, i) => (
            <div key={i} className="shrink-0 snap-start text-center" style={{ width: "max(220px, calc(446 * var(--u)))" }}>
              <div className="group relative aspect-square overflow-hidden rounded-full" style={{ background: "radial-gradient(circle at 50% 45%, #0d3a1c 0%, #0b3118 70%)" }}>
                <img src={A(t.img)} alt={`Team member, ${t.role}`} className="h-full w-full rounded-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <span className="mt-[-20px] inline-block rounded-full bg-white font-bold" style={{ color: G, fontSize: fs(18, 15), padding: `max(8px, ${u(9)}) max(20px, ${u(26)})`, marginTop: "max(-20px, calc(-22 * var(--u)))", position: "relative" }}>John Doe</span>
              <p className="mt-4 font-bold" style={{ fontSize: fs(18, 15), marginTop: "max(14px, calc(28 * var(--u)))" }}>{t.role}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex items-center gap-6 px-6 sm:px-10 lg:pl-[calc(75*var(--u))] lg:pr-[calc(40*var(--u))]" style={{ marginTop: "max(30px, calc(50 * var(--u)))" }}>
          <div className="flex-1">
            <p style={{ fontSize: fs(18, 14) }}>{Math.max(1, Math.round(c.pos * 27) + 3)}/30</p>
            <div className="mt-2 h-[3px] rounded-full bg-white/15"><div className="h-full rounded-full bg-white transition-all duration-300" style={{ width: `${12 + c.pos * 88}%` }} /></div>
          </div>
          <Arrows go={c.go} light />
        </div>
      </motion.div>
    </section>
  );
}

function Count({ to }) {
  const ref = useRef(null);
  const [inView, setIn] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setIn(true); io.disconnect(); } }, { rootMargin: "0px 0px -60px 0px" }); io.observe(el); return () => io.disconnect(); }, []);
  const [v, setV] = useState(to > 1000 ? to - 40 : 0);
  useEffect(() => {
    if (!inView) return;
    const from = to > 1000 ? to - 40 : 0, t0 = performance.now(); let raf;
    const tick = (t) => { const k = Math.min(1, (t - t0) / 1100); setV(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{v}</span>;
}
function Stat({ n, label, sub, img, imgW }) {
  return (
    <div>
      <p className="leading-none tracking-[-0.03em]" style={{ fontSize: fs(89.5, 52) }}><Count to={n} /></p>
      <p className="mt-3" style={{ fontSize: fs(29.84, 19), marginTop: "max(8px, calc(20 * var(--u)))" }}>{label}</p>
      <p className="text-[#8f8e8e]" style={{ fontSize: fs(19.9, 13) }}>{sub}</p>
      <div className="mt-6 flex items-center" style={{ marginTop: "max(16px, calc(36 * var(--u)))" }}>
        <img src={A(img)} alt="" className="h-auto shrink-0" style={{ width: `max(${imgW * 0.62}px, calc(${imgW} * var(--u)))` }} />
        <span className="relative h-px flex-1 bg-black/70"><span className="absolute -top-[40px] right-0 h-[80px] w-px bg-black/70" /></span>
      </div>
    </div>
  );
}
function Stats() {
  return (
    <section className="px" style={{ paddingTop: "max(70px, calc(141 * var(--u)))" }}>
      <motion.div {...up} className="mx-auto flex gap-4 lg:ml-[calc(219*var(--u))] lg:mr-0" style={{ maxWidth: "max(100%, calc(1200 * var(--u)))" }}>
        <span className="pt-2 text-[#0d0d0d]" style={{ fontSize: fs(21.33, 13) }}>2026</span>
        <p className="leading-[1.3] lg:max-w-[calc(840*var(--u))]" style={{ fontSize: fs(37.3, 20), minWidth: 0 }}>Whether you&apos;re designing for personal projects, creative teams, or large-scale campaigns, our AI-powered platform is built to bring your ideas to life—quickly, beautifully, and intelligently. And the results? The numbers speak for themselves:</p>
      </motion.div>
      <div className="mt-14 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:-ml-[calc(30*var(--u))] lg:-mr-[calc(30*var(--u))]" style={{ marginTop: "max(48px, calc(140 * var(--u)))" }}>
        <motion.div {...up} className="lg:pr-[calc(40*var(--u))]"><Stat n={2014} label="Year of establishment" sub="More than 10 years in the field" img="stat1.png" imgW={100} /></motion.div>
        <motion.div {...up} className="lg:mt-[calc(112*var(--u))] lg:pr-[calc(40*var(--u))]"><Stat n={304} label="Projects are launched" sub="A lot of projects are done" img="stat2.png" imgW={100} /></motion.div>
        <motion.div {...up} className="lg:pr-[calc(40*var(--u))]"><Stat n={189} label="Clients are satisfied" sub="These people love us" img="stat3.png" imgW={100} /></motion.div>
        <motion.div {...up} className="lg:mt-[calc(112*var(--u))]"><Stat n={12} label="Projects in work" sub="What we do right now" img="stat4.png" imgW={100} /></motion.div>
      </div>
      <motion.div {...up} className="flex flex-wrap items-center justify-center gap-5" style={{ marginTop: "max(48px, calc(90 * var(--u)))" }}>
        <a href="#contact" className="inline-flex items-center gap-3 rounded-full text-white transition hover:gap-5" style={{ background: G, fontSize: fs(26.67, 18), padding: `max(12px, ${u(14)}) max(28px, ${u(34)})` }}>Get Started <span>→</span></a>
        <span className="inline-flex items-center gap-2 text-[#0d0d0d]/70" style={{ fontSize: fs(21.4, 14) }}>Slots are avaliable <span className="h-2 w-2 animate-pulse rounded-full bg-[#22c55e]" /></span>
      </motion.div>
    </section>
  );
}

const TECH = {
  web: ["web0", "web1", "web2", "web3", "web4", "web5"],
  web2: ["web20", "web21", "web22", "web23", "web24"],
  sec: ["sec0", "sec1", "sec2", "sec3", "sec4", "sec5", "sec6", "sec7"],
  ai: ["ai0", "ai1", "ai2", "ai3", "ai4", "ai5", "ai6", "ai7"],
  srv: ["srv0", "srv1", "srv2", "srv3", "srv4", "srv5", "srv6", "srv7"],
  srv2: ["srv20", "srv21", "srv22", "srv23", "srv24", "srv25"],
};
function Icons({ list }) {
  return (
    <div className="mx-auto grid w-fit grid-cols-4" style={{ gap: "max(8px, calc(13 * var(--u)))" }}>
      {list.map((k) => (
        <motion.span key={k} whileHover={{ y: -4 }} className="grid place-items-center rounded-full border border-[#e5e5e5] bg-white" style={{ width: "max(58px, calc(94 * var(--u)))", height: "max(58px, calc(94 * var(--u)))" }}>
          <img src={A(`t_${k}.png`)} alt="" className="rounded-full mix-blend-multiply" style={{ width: "70%" }} />
        </motion.span>
      ))}
    </div>
  );
}
function TechCard({ title, icon, list, text, other, className = "" }) {
  return (
    <motion.div {...up} className={`overflow-hidden rounded-[22px] border border-[#e8e8e8] bg-[#f9f9f9] ${className}`}>
      <div className="flex items-center justify-center gap-2.5 text-white" style={{ background: G, height: "max(64px, calc(85 * var(--u)))", fontSize: fs(21.33, 16) }}>{icon}{title}</div>
      <div style={{ padding: `max(24px, ${u(40)}) max(20px, ${u(40)})` }}>
        <Icons list={list} />
        <p className="mx-auto mt-8 max-w-[420px] text-center leading-[1.35] text-[#5b5b5b]" style={{ fontSize: fs(18.67, 14), marginTop: "max(22px, calc(34 * var(--u)))" }} dangerouslySetInnerHTML={{ __html: text }} />
      </div>
      {other && (
        <div className="border-t border-[#e8e8e8]" style={{ padding: `max(24px, ${u(40)}) max(20px, ${u(40)})` }}>
          <p className="mb-6 text-center font-medium text-[#121113]" style={{ fontSize: fs(23.47, 18), marginBottom: "max(18px, calc(26 * var(--u)))" }}>Other Technologies</p>
          <Icons list={other} />
        </div>
      )}
    </motion.div>
  );
}
const ic = (d) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{d}</svg>;
function Tech() {
  return (
    <section className="relative overflow-hidden" style={{ paddingTop: "max(80px, calc(168 * var(--u)))", paddingBottom: "max(40px, calc(60 * var(--u)))" }}>
      <svg className="pointer-events-none absolute left-0 top-0 hidden w-full lg:block" viewBox="0 0 1920 520" fill="none" stroke="#000" strokeOpacity=".09" style={{ top: u(90) }}>
        {[0, 1, 2, 3].map((i) => <path key={"l" + i} d={`M-40 ${80 + i * 115} H${260 - Math.abs(i - 1.5) * 40} C${400} ${80 + i * 115} ${470} ${250} ${545} ${265}`} />)}
        {[0, 1, 2, 3].map((i) => <path key={"r" + i} d={`M1960 ${80 + i * 115} H${1660 + Math.abs(i - 1.5) * 40} C${1520} ${80 + i * 115} ${1450} ${250} ${1375} ${265}`} />)}
      </svg>
      <div className="relative text-center">
        <motion.span {...up} className="inline-block rounded-full border border-black/15 bg-white" style={{ fontSize: fs(18.67, 14), padding: `max(6px, ${u(9)}) max(18px, ${u(26)})` }}>Technologies</motion.span>
        <motion.h2 {...up} className="mt-4 px-5 leading-[1.1]" style={{ fontSize: fs(58.67, 32), marginTop: "max(14px, calc(22 * var(--u)))" }}>Masters Of Modern Tech Stacks</motion.h2>
      </div>
      <div className="px relative mt-10 grid gap-6 lg:grid-cols-3 lg:items-start lg:!px-[calc(127*var(--u))]" style={{ marginTop: "max(34px, calc(40 * var(--u)))", gap: "max(20px, calc(43 * var(--u)))" }}>
        <TechCard className="lg:mt-[calc(107*var(--u))]" title="Web Application Development" list={TECH.web} other={TECH.web2} text="Front-end technologies are the tools used to develop the interface of a website or application — essentially, everything a visitor of the site or app sees and interacts with." />
        <div className="grid" style={{ gap: "max(20px, calc(34 * var(--u)))" }}>
          <TechCard title="Application Security" icon={ic(<><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2" /></>)} list={TECH.sec} text="Cybersecurity technologies protect websites, applications, and data from malicious threats, ensuring robust defenses, secure transactions, and user privacy in a digital-first world." />
          <TechCard title="AI Technologies" icon={ic(<><circle cx="6" cy="5" r="2" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="12" r="2" /><path d="M6 7v10M8 12h8M6 12h2" /></>)} list={TECH.ai} text="AI technologies enable intelligent solutions by analyzing data, automating tasks, and providing predictive insights, creating smarter and more efficient applications." />
        </div>
        <TechCard className="lg:mt-[calc(107*var(--u))]" title="Server-Side Development" icon={ic(<><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></>)} list={TECH.srv} other={TECH.srv2} text="Backend technologies power the behind-the-scenes functionality of websites and applications — managing databases, server-side logic, and ensuring seamless data processing." />
      </div>
    </section>
  );
}

const REVIEWS = ["rev1.jpg", "rev2.jpg", "rev3.jpg", "rev4.jpg", "rev2.jpg", "rev3.jpg"];
const Q = "“ Lorem ipsum dolor sit amet, consectetur adipiscin sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. “";
function Rating({ big }) {
  return (
    <div className="mx-auto flex items-center justify-between rounded-full p-1" style={{ background: G, width: big ? "max(250px, calc(352 * var(--u)))" : "max(200px, calc(232 * var(--u)))" }}>
      <span className="rounded-full bg-white font-bold" style={{ color: G, fontSize: big ? fs(15.17, 12) : fs(10.14, 11), padding: big ? `max(7px, ${u(10)}) max(20px, ${u(34)})` : `max(6px, ${u(6)}) max(16px, ${u(22)})` }}>John Doe</span>
      <span className="flex items-center gap-1 pr-4 font-bold text-white" style={{ fontSize: big ? fs(15.17, 12) : fs(10.14, 11) }}><span className="tracking-[2px] text-[#f5c451]">★★★★★</span>4.9</span>
    </div>
  );
}
function Testimonials() {
  const c = useCarousel(REVIEWS.length);
  return (
    <section className="grid gap-10 lg:grid-cols-[calc(750*var(--u))_1fr] lg:gap-0" style={{ paddingTop: "max(70px, calc(150 * var(--u)))" }}>
      <motion.div {...up} className="px lg:!pr-0 lg:pt-[calc(83*var(--u))]">
        <p style={{ fontSize: fs(19.6, 15), color: "#111" }}>Testimonials</p>
        <h2 className="mt-1 leading-[1.08]" style={{ fontSize: fs(70, 38), color: "#111" }}>What Our<br />Customer’s Said</h2>
        <p className="mt-6 max-w-[520px] leading-[1.45]" style={{ fontSize: fs(18, 15), color: "#111", marginTop: "max(16px, calc(24 * var(--u)))" }}>Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscin Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore Magna Aliqua.</p>
        <a href="#contact" className="mt-8 inline-block rounded-full font-semibold text-white shadow-[0_10px_24px_rgba(16,69,34,.35)] transition hover:-translate-y-0.5" style={{ background: G, fontSize: fs(18, 15), padding: `max(13px, ${u(18)}) max(40px, ${u(62)})`, marginTop: "max(24px, calc(48 * var(--u)))" }}>View All</a>
      </motion.div>
      <div className="min-w-0">
        <div ref={c.ref} className="noscroll flex snap-x overflow-x-auto px-5 sm:px-10 lg:px-0" style={{ gap: "max(18px, calc(58 * var(--u)))" }}>
          {REVIEWS.map((r, i) => (
            <div key={i} className="shrink-0 snap-start text-center" style={{ width: i === 0 ? "max(260px, calc(383 * var(--u)))" : "max(200px, calc(255 * var(--u)))" }}>
              <img src={A(r)} alt="Customer" className="aspect-square w-full rounded-full object-cover" />
              <p className="mx-auto mt-4 leading-[1.35] text-[#111]" style={{ fontSize: i === 0 ? fs(18, 14) : fs(12.34, 12), marginTop: "max(10px, calc(18 * var(--u)))" }}>{Q}</p>
              <div className="mt-4" style={{ marginTop: "max(12px, calc(20 * var(--u)))" }}><Rating big={i === 0} /></div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-between gap-6 px-5 sm:px-10 lg:pl-[calc(441*var(--u))] lg:pr-[calc(130*var(--u))]" style={{ marginTop: "max(24px, calc(-70 * var(--u) + 60px))" }}>
          <div className="w-full max-w-[310px]">
            <p style={{ fontSize: fs(18, 14) }}>{Math.max(1, Math.round(c.pos * 27) + 3)}/30</p>
            <div className="mt-2 h-[3px] rounded-full bg-black/10"><div className="h-full rounded-full bg-[#111] transition-all duration-300" style={{ width: `${25 + c.pos * 75}%` }} /></div>
          </div>
          <Arrows go={c.go} />
        </div>
      </div>
    </section>
  );
}

const FOOT = [
  ["Smart AI", ["Generative AI", "Computer Vision", "Natural Language Processing (NLP)", "Machine Learning", "MLOps", "Predictive Analytics", "Pre-Build Models", "Technology"]],
  ["Development", ["AI-Based Software Development", "Blockchain Development", "Custom Software Development", "Mobile Application Development", "Product Design Development", "Legacy System Modernization", "Game Development", "Ecommerce Solutions"]],
  ["Consultancy", ["POC Development", "Technical Feasibility Study", "Product Strategy", "AI Strategy And Consulting", "Market Research", "Digital Transformation"]],
  ["Cloud & Data", ["Cloud Migration", "Cloud Service Providers", "Data Engineering Services", "Kubernetes", "Database Security & Management"]],
  ["Solutions", ["Microsoft Dynamics", "Learning Management System (LMS)", "NetSuite", "Secure Web Application", "Content Management System (CMS)"]],
  ["Expertise", ["Software Development", "Quality Assurance", "DevOps", "Cybersecurity", "Data Science"]],
  ["Quick Links", ["About The Company", "Careers & Opportunities", "Blogs", "Contact Us"]],
];
function Footer() {
  return (
    <footer id="contact" className="relative mt-24 overflow-hidden text-white" style={{ marginTop: "max(80px, calc(85 * var(--u)))", background: "linear-gradient(180deg,#0c2a17 0%,#081a10 45%,#050f0a 100%)" }}>
      <div className="pointer-events-none absolute -left-40 top-0 h-[480px] w-[700px] rounded-full bg-[#1c6b39]/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[620px] rounded-full bg-[#164f2b]/30 blur-[120px]" />
      <div className="relative lg:px-[calc(127*var(--u))] px-5 sm:px-10" style={{ paddingTop: "max(56px, calc(110 * var(--u)))" }}>
        <div className="grid grid-cols-2 gap-x-5 lg:grid-cols-4 lg:gap-x-0" style={{ rowGap: "max(36px, calc(66 * var(--u)))" }}>
          {FOOT.map(([h, items], i) => (
            <div key={h} className={i === 6 ? "lg:col-start-3" : ""}>
              <p className="border-b border-white/10 pb-4 font-semibold lg:mr-[calc(30*var(--u))]" style={{ fontSize: h === "Quick Links" ? fs(16.87, 15) : fs(22.49, 18), paddingBottom: "max(14px, calc(26 * var(--u)))" }}>{h}</p>
              <ul className="mt-5 grid" style={{ marginTop: "max(16px, calc(26 * var(--u)))", rowGap: "max(6px, calc(8 * var(--u)))" }}>
                {items.map((t) => <li key={t}><a href="#home" className="text-[#a5a5a5] transition hover:text-white" style={{ fontSize: t === "Blockchain Development" ? fs(15, 13) : fs(20, 13) }}>{t}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between" style={{ marginTop: "max(48px, calc(140 * var(--u)))", fontSize: fs(18.67, 14) }}>
          <div className="flex flex-wrap items-center gap-4">
            <a href="mailto:inquiry@magnetic.studio" className="inline-flex items-center gap-2 hover:text-[#a8e6b9]"><span className="text-[1.1em]">@</span>inquiry@magnetic.studio</a>
            <span className="hidden h-4 w-px bg-white/30 sm:block" />
            <a href="tel:+19095550142" className="inline-flex items-center gap-2 hover:text-[#a8e6b9]"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>+1 909 555 0142</a>
          </div>
          <div className="flex gap-2.5">
            {["f", "ig", "in"].map((s) => (
              <a key={s} href="#home" aria-label={s} className="grid h-9 w-9 place-items-center rounded-full border border-white/30 text-[13px] font-bold transition hover:bg-white hover:text-[#104522]">
                {s === "f" ? <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z" /></svg> : s === "ig" ? <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg> : "in"}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between" style={{ paddingTop: "max(22px, calc(40 * var(--u)))", paddingBottom: "max(28px, calc(60 * var(--u)))" }}>
          <Logo light big />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2" style={{ fontSize: fs(20, 14) }}>
            <span>©2026 Magnetic. All Rights Reserved.</span><span className="hidden h-4 w-px bg-white/30 sm:block" />
            <a href="#home" className="hover:text-[#a8e6b9]">Privacy Policy</a><span className="hidden h-4 w-px bg-white/30 sm:block" />
            <a href="#home" className="hover:text-[#a8e6b9]">Legal Information</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Magnetic() {
  return (
    <div className="mg">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Hero /><Clients /><Services /><Projects /><Team /><Stats /><Tech /><Testimonials /><Footer />
    </div>
  );
}
