"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/bricolage-grotesque/400.css";
import "@fontsource/bricolage-grotesque/500.css";
import "@fontsource/bricolage-grotesque/600.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

// Coded from the "Software Agency" Figma design. Every image is taken from the
// design file. Desktop sizes follow the 1920px canvas via --u; phone layout is my own.
const A = (f) => `/live/software-agency/${f}`;
const BLUE = "#5A63F5";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const B = { fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" };
const up = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } };

const CSS = `
.sa{--u:calc(min(100vw,1920px)/1920);font-family:Inter,system-ui,sans-serif;background:#000;color:#fff;overflow-x:hidden}
.sa .px{padding-left:20px;padding-right:20px}
@media(min-width:640px){.sa .px{padding-left:40px;padding-right:40px}}
@media(min-width:1024px){.sa .px{padding-left:calc(107*var(--u));padding-right:calc(107*var(--u))}}
.sa .noscroll::-webkit-scrollbar{display:none}.sa .noscroll{scrollbar-width:none}
@keyframes saUp{from{transform:translateY(0)}to{transform:translateY(-50%)}}
@keyframes saL{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes saR{from{transform:translateX(-50%)}to{transform:translateX(0)}}
.sa input::placeholder,.sa textarea::placeholder{color:rgba(255,255,255,.75)}
`;

function Mark({ size = 34 }) {
  return (
    <svg viewBox="0 0 60 40" width={size * 1.5} height={size} fill="none" stroke="currentColor" aria-hidden>
      <circle cx="30" cy="20" r="15" strokeWidth="5" />
      <path d="M2 20h56" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
function Btn({ children, href = "#contact", ghost, dark, className = "", style }) {
  const base = ghost ? "border border-white/25 text-white hover:bg-white hover:text-black" : dark ? "border border-black/80 text-black hover:bg-black hover:text-white" : "text-white hover:brightness-110";
  return (
    <a href={href} className={`inline-flex items-center justify-center gap-2 rounded-full transition duration-300 ${base} ${className}`} style={{ background: ghost || dark ? undefined : BLUE, fontSize: fs(21.33, 15), padding: `max(11px, ${u(15)}) max(22px, ${u(26)})`, ...style }}>{children}</a>
  );
}

const LINKS = ["Home", "About", "Services", "Projects", "Contact"];
function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${solid ? "border-white/10 bg-black/80 backdrop-blur-md" : "border-white/10 bg-black"}`}>
      <div className="px flex items-center justify-between" style={{ height: "max(64px, calc(122 * var(--u)))" }}>
        <a href="#home" className="flex items-center gap-2" style={{ ...B, fontSize: fs(29.33, 20) }}><Mark size={22} />Software Agency</a>
        <nav className="hidden items-center lg:flex" style={{ gap: u(56), marginLeft: u(120) }}>
          {LINKS.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="text-white/90 transition hover:text-white" style={{ fontSize: fs(20, 15) }}>{l}</a>)}
        </nav>
        <div className="hidden items-center lg:flex" style={{ gap: u(48) }}>
          <a href="#contact" className="text-white/90 hover:text-white" style={{ fontSize: fs(20, 15) }}>Support</a>
          <Btn>Start A Project</Btn>
        </div>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 lg:hidden">{open ? "✕" : "☰"}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden border-t border-white/10 bg-black lg:hidden">
            <div className="grid gap-1 px-5 py-4">
              {[...LINKS, "Support"].map((l) => <a key={l} onClick={() => setOpen(false)} href={`#${l === "Support" ? "contact" : l.toLowerCase()}`} className="py-2.5 text-[18px]">{l}</a>)}
              <Btn className="mt-2">Start A Project</Btn>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden" style={{ paddingTop: "max(120px, calc(185 * var(--u)))" }}>
      <img src={A("hero-bg.jpg")} alt="" className="pointer-events-none absolute left-0 w-full object-cover" style={{ top: u(460), height: "max(560px, calc(1112 * var(--u)))" }} />
      <div className="relative text-center px">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="mx-auto leading-[1.02] tracking-[-0.02em]" style={{ ...B, fontSize: fs(117.33, 46), maxWidth: "max(340px, calc(1240 * var(--u)))" }}>We build software for the long haul</motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.8 }} className="mx-auto mt-5 leading-[1.4] text-white/75" style={{ fontSize: fs(29.33, 17), maxWidth: "max(320px, calc(1240 * var(--u)))", marginTop: "max(16px, calc(26 * var(--u)))" }}>From MVPs to enterprise systems, we design and build software that is fast, scalable, and user-focused.</motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="flex flex-wrap justify-center gap-2" style={{ marginTop: "max(26px, calc(48 * var(--u)))" }}>
          <Btn>Start A Project</Btn><Btn ghost href="#projects" className="bg-black/40">View Our works</Btn>
        </motion.div>
      </div>
      <motion.img initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 1.2, ease: [0.22, 1, 0.36, 1] }} src={A("laptop.webp")} alt="Laptop showing the Mega Launch event platform" className="relative block w-[150vw] max-w-none ml-[-25vw] lg:ml-[calc(56*var(--u))] lg:w-[calc(1809*var(--u))]" style={{ marginTop: "max(30px, calc(28 * var(--u)))" }} />
    </section>
  );
}

const LOGOS = ["lg-adobe", "lg-square", "lg-1password", "lg-nba", "lg-adobe", "lg-motive", "lg-checkr", "lg-twilio", "lg-broadcom", "lg-sendoso", "lg-brex", "lg-univision", "lg-zendesk"];
function Clients() {
  const col = (list, d) => (
    <div className="relative h-full overflow-hidden">
      <div className="flex flex-col items-center" style={{ animation: `saUp ${d}s linear infinite`, gap: "max(30px, calc(48 * var(--u)))" }}>
        {[...list, ...list].map((l, i) => <img key={i} src={A(`${l}.png`)} alt={l.slice(3)} className="h-auto opacity-60" style={{ width: "max(110px, calc(170 * var(--u)))", maxHeight: 90, objectFit: "contain" }} />)}
      </div>
    </div>
  );
  return (
    <section id="about" className="px relative grid items-center gap-10 lg:grid-cols-2" style={{ paddingTop: "max(48px, calc(40 * var(--u)))", paddingBottom: "max(48px, calc(80 * var(--u)))" }}>
      <motion.div {...up}>
        <h2 className="leading-[1.1]" style={{ ...B, fontSize: fs(60, 34), maxWidth: "max(300px, calc(560 * var(--u)))" }}>Software Agency help world-class businesses</h2>
        <p className="mt-6 leading-[1.5] text-white/70" style={{ fontSize: fs(20, 15), maxWidth: "max(300px, calc(520 * var(--u)))", marginTop: "max(18px, calc(36 * var(--u)))" }}>Companies are ditching legacy platforms for the ability to deliver an engaging experience at every level.</p>
        <div style={{ marginTop: "max(36px, calc(80 * var(--u)))" }}>
          <p className="flex items-center gap-3" style={{ ...B, fontSize: fs(38.67, 26) }}><span className="text-[#3ddc84]">↗</span>98%<span className="text-white/85">Client Satisfaction</span></p>
          <p className="mt-2 text-white/60" style={{ fontSize: fs(14.67, 12) }}>from avg reviews for software agency Clients</p>
        </div>
      </motion.div>
      <div className="grid h-[360px] grid-cols-2 lg:h-[calc(700*var(--u))] lg:pr-[calc(150*var(--u))]" style={{ maskImage: "linear-gradient(180deg,transparent,#000 18%,#000 82%,transparent)" }}>
        {col(LOGOS.slice(0, 6), 26)}
        {col(LOGOS.slice(6), 32)}
      </div>
    </section>
  );
}

function Uncover() {
  return (
    <section className="bg-white px text-[#0d0d0d]" style={{ paddingTop: "max(56px, calc(60 * var(--u)))", paddingBottom: "max(40px, calc(80 * var(--u)))" }}>
      <div className="relative">
        <motion.h2 {...up} className="relative z-10 font-medium leading-[1.12] tracking-[-0.01em]" style={{ ...B, fontSize: fs(93.33, 34) }}>
          We help teams uncover what to build, why it matters, <span className="text-[#8c8c8c]">and<br className="hidden lg:block" /> how to turn it into a<br className="hidden lg:block" /> successful digital<br className="hidden lg:block" /> product.</span>
        </motion.h2>
        <motion.div initial={{ opacity: 0, rotate: 4, y: 60 }} whileInView={{ opacity: 1, rotate: 15, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} className="mx-auto mt-10 w-[86%] max-w-[560px] overflow-hidden rounded-[22px] shadow-2xl lg:absolute lg:mt-0 lg:w-[calc(700*var(--u))] lg:max-w-none" style={{ left: u(938), top: u(185) }}>
          <img src={A("jobs.jpg")} alt="Joboost remote jobs website design" className="w-full" />
        </motion.div>
      </div>
      <div className="h-0 lg:h-[calc(560*var(--u))]" />
    </section>
  );
}

const SERVICES = [["Custom Software Development", "UI/UX Design"], ["Web Application Development", "Cloud & DevOps"], ["Mobile App Development", "AI & Automations"]];
function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-white text-[#0d0d0d]" style={{ paddingTop: "max(40px, calc(60 * var(--u)))", paddingBottom: "max(70px, calc(160 * var(--u)))" }}>
      <motion.img initial={{ x: -60, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} src={A("hand-l.png")} alt="" className="absolute left-0 top-0 w-[110px] sm:w-[200px] lg:w-[calc(405*var(--u))]" />
      <motion.img initial={{ x: 60, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} src={A("hand-r.png")} alt="" className="absolute bottom-0 right-0 w-[120px] sm:w-[210px] lg:w-[calc(416*var(--u))]" />
      <motion.h2 {...up} className="relative mx-auto w-fit leading-[0.95] tracking-[-0.02em]" style={B}>
        <span className="inline-block align-baseline" style={{ fontSize: fs(58.67, 22) }}>Our</span>
        <span className="inline-block" style={{ fontSize: fs(169.33, 64) }}>Endless</span>
        <span className="block text-right" style={{ fontSize: fs(161.33, 60), marginRight: u(-86) }}>Services</span>
      </motion.h2>
      <div className="px" style={{ marginTop: "max(40px, calc(105 * var(--u)))" }}>
        <div className="border-t border-black/10">
          {SERVICES.map((row, r) => (
            <div key={r} className="grid border-b border-black/10 sm:grid-cols-2 last:border-b-0">
              {row.map((s) => (
                <motion.a {...up} key={s} href="#contact" className="group relative block overflow-hidden text-center text-[#666] transition-colors duration-300 hover:text-white" style={{ fontSize: fs(40, 20), padding: "max(18px, calc(32 * var(--u))) 12px" }}>
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-[#0d0d0d] transition-transform duration-500 group-hover:scale-y-100" />
                  <span className="relative">{s}</span>
                </motion.a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: "max(620px, calc(1161 * var(--u)))" }}>
      <img src={A("phone-hand.jpg")} alt="Hand holding a phone with a live event poll" className="absolute right-[-35%] top-0 h-full w-auto max-w-none sm:right-[-10%] lg:right-0 lg:w-full lg:object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent lg:hidden" />
      <motion.div {...up} className="px relative flex min-h-[inherit] flex-col justify-end pb-14 lg:block lg:pb-0" style={{ paddingTop: "max(320px, calc(395 * var(--u)))" }}>
        <p className="leading-[1.12]" style={{ ...B, fontSize: fs(74.67, 34), maxWidth: "max(300px, calc(700 * var(--u)))" }}>“Makes other websites and mobile applications look like the 1990’s”</p>
        <Btn ghost href="#loved" className="mt-8" style={{ marginTop: "max(24px, calc(40 * var(--u)))" }}>Read customer stories</Btn>
      </motion.div>
    </section>
  );
}

const TECH = ["React", "Node.js", "PostgreSQL", "Google Cloud"];
const CARDS = [
  { t: "Logistics Dashboard", d: "Real-time fleet monitoring platform with analytics and automation.", img: "proj-dash.jpg" },
  { t: "Green Room", d: "Invite speakers to a private waiting room to meet and prep to go on stage.", img: "proj-green.jpg" },
  { t: "FinTech Mobile App", d: "Secure banking application supporting digital payments and investment tracking.", img: "proj-dash.jpg", fs: 24 },
];
function Projects() {
  return (
    <section id="projects" className="px" style={{ paddingTop: "max(60px, calc(90 * var(--u)))", paddingBottom: "max(70px, calc(110 * var(--u)))" }}>
      <motion.h2 {...up} className="leading-[0.9] tracking-[-0.03em]" style={B}>
        <span className="block" style={{ fontSize: fs(314.67, 84) }}>Our</span>
        <span className="block" style={{ fontSize: fs(310.67, 80), paddingLeft: u(254), marginTop: u(-30) }}>Projects</span>
      </motion.h2>
      <motion.div {...up} className="relative mt-10 grid overflow-hidden rounded-[22px] text-black lg:grid-cols-[calc(804*var(--u))_1fr]" style={{ marginTop: "max(40px, calc(70 * var(--u)))", background: "linear-gradient(160deg,#f7b5a6 0%,#d7b4c4 35%,#9fc4dc 100%)" }}>
        <div style={{ padding: `max(24px, ${u(29)}) max(22px, ${u(53)}) max(28px, ${u(50)})` }}>
          <h3 className="font-semibold" style={{ ...B, fontSize: fs(29.33, 22) }}>Healthcare Platform</h3>
          <p className="mt-2 max-w-[380px] text-black/80" style={{ fontSize: fs(18.67, 15) }}>Cloud-based patient management platform serving thousands of users.</p>
          <p className="mt-6" style={{ fontSize: fs(24, 17), marginTop: "max(16px, calc(26 * var(--u)))" }}>Technologies</p>
          <div className="mt-4 flex max-w-[420px] flex-wrap gap-3" style={{ marginTop: "max(12px, calc(22 * var(--u)))" }}>
            {TECH.map((t) => <span key={t} className="rounded-full border border-black/40 transition hover:bg-black hover:text-white" style={{ fontSize: fs(18.67, 14), padding: `max(6px, ${u(10)}) max(14px, ${u(26)})` }}>{t}</span>)}
          </div>
        </div>
        <div className="group self-end overflow-hidden rounded-tl-[22px] lg:mt-[calc(77*var(--u))]" style={{ border: "8px solid rgba(255,255,255,.45)", borderRight: 0, borderBottom: 0 }}>
          <img src={A("proj-health.jpg")} alt="Job finder app on a phone" className="aspect-[903/624] w-full object-cover object-left-top transition duration-700 group-hover:scale-[1.03]" />
        </div>
      </motion.div>
      <div className="mt-5 grid gap-5 lg:grid-cols-3" style={{ marginTop: "max(16px, calc(24 * var(--u)))", gap: "max(16px, calc(24 * var(--u)))" }}>
        {CARDS.map((c) => (
          <motion.a {...up} key={c.t} href="#contact" className="group block overflow-hidden rounded-[22px] bg-[#141414] transition hover:bg-[#1c1c1c]" style={{ paddingTop: "max(22px, calc(52 * var(--u)))" }}>
            <div style={{ padding: `0 max(22px, ${u(53)})` }}>
              <h3 style={{ fontSize: fs(c.fs || 25.33, 20) }}>{c.t}</h3>
              <p className="mt-2 text-white/65" style={{ fontSize: fs(21.33, 15), maxWidth: "max(260px, calc(470 * var(--u)))" }}>{c.d}</p>
            </div>
            <div className="ml-[max(22px,calc(53*var(--u)))] overflow-hidden rounded-tl-[22px]" style={{ marginTop: "max(24px, calc(70 * var(--u)))", border: "6px solid #2b2b2b", borderRight: 0, borderBottom: 0 }}>
              <img src={A(c.img)} alt={`${c.t} app preview`} className="aspect-[581/560] w-full object-cover object-left-top transition duration-700 group-hover:scale-105" />
            </div>
          </motion.a>
        ))}
      </div>
      <div className="mt-10 text-center" style={{ marginTop: "max(34px, calc(70 * var(--u)))" }}><Btn ghost href="#projects">See all Projects <span>→</span></Btn></div>
    </section>
  );
}

const STEPS = [["Discovery", "We understand your idea, goals, and technical requirements."], ["Planning", "We define architecture, roadmap, and timelines."], ["Design", "We create user-focused UI/UX aligned with your product vision."], ["Development", "We build scalable software using modern tech stacks."], ["Testing & Launch", "We ensure stability, performance, and production readiness."]];
function How() {
  const [hover, setHover] = useState(-1);
  return (
    <section className="bg-white text-black lg:px-[calc(133*var(--u))] px-5 sm:px-10" style={{ paddingTop: "max(60px, calc(150 * var(--u)))", paddingBottom: "max(60px, calc(170 * var(--u)))" }}>
      <div className="grid gap-6 lg:grid-cols-[calc(915*var(--u))_1fr]">
        <motion.h2 {...up} className="leading-none tracking-[-0.02em]" style={{ ...B, fontSize: fs(117.33, 48) }}>How it works</motion.h2>
        <motion.div {...up}>
          <p className="leading-[1.35]" style={{ fontSize: fs(32, 17) }}>Manage your experience from start to finish, from integrations to registration and from interactive stage elements to post-event data, it’s all here.</p>
          <Btn className="mt-6" style={{ marginTop: "max(18px, calc(36 * var(--u)))" }}>Learn more</Btn>
        </motion.div>
      </div>
      <div style={{ marginTop: "max(40px, calc(75 * var(--u)))" }}>
        {STEPS.map(([t, d], i) => (
          <motion.a {...up} href="#contact" key={t} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(-1)} className="block border-b border-black/10 last:border-b-0" style={{ padding: `max(18px, ${u(30)}) 0` }}>
            <p style={{ fontSize: fs(24, 15) }}>Step {i + 1}</p>
            <p className="mt-1 flex items-center gap-4 leading-[1.15]" style={{ ...B, fontSize: fs(80, 36) }}>
              <span className="transition-transform duration-300" style={{ transform: hover === i ? "translateX(12px)" : "none" }}>{t}</span>
              <motion.svg animate={{ rotate: hover === i ? 45 : 0 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" style={{ width: "0.55em", height: "0.55em" }}><path d="M7 17 17 7M8 7h9v9" /></motion.svg>
            </p>
            <p className="mt-2" style={{ fontSize: fs(26.67, 15) }}>{d}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

const REVIEWS = [
  { q: "\"We chose Welcome because it’s intuitive, beautifully designed, and made for attendee interaction, making it the perfect way to uplevel our experiences. The Slack-like chat, on-stage Q&A, and polling has increased audience engagement.\"", n: "Ally Masi", r: "Founder of SaaS startup", av: "av1.jpg", logo: <img src={A("lg-salesforce.png")} alt="Salesforce" style={{ width: "max(110px, calc(160 * var(--u)))" }} /> },
  { q: <>“Before Welcome, I had to get a switcher, use Ecamm, OBS and always needed this or that to make it all work. Now, one or two people can run our virtual events easily without any special equipment. <b>With just one platform, we can do everything we want</b>.”</>, n: "Talisha Brantley", r: "CTO of logistics company", av: "av2.jpg", logo: <img src={A("lg-bitwise.png")} alt="Bitwise" style={{ width: "max(130px, calc(205 * var(--u)))" }} /> },
  { q: <>&quot;The Welcome experience has been 10 out of 10. When our sponsors like Facebook are considering sponsoring our events, Welcome is our <b>&quot;secret weapon&quot;</b></>, n: "Jordan Lee", r: "Head of Events", av: "av3.jpg", logo: <span className="text-[2.2em] font-semibold italic tracking-tight" style={{ fontFamily: "'Brush Script MT', cursive" }}>dribbble</span> },
];
function Loved() {
  const ref = useRef(null);
  const go = (d) => { const el = ref.current; if (el) el.scrollBy({ left: d * el.firstElementChild.getBoundingClientRect().width, behavior: "smooth" }); };
  return (
    <section id="loved" className="relative overflow-hidden">
      <img src={A("loved-bg.jpg")} alt="" className="absolute inset-x-0 top-0 h-[max(700px,calc(1173*var(--u)))] w-full object-cover" />
      <div className="relative" style={{ paddingTop: "max(80px, calc(170 * var(--u)))" }}>
        <div className="px flex items-end justify-between gap-6">
          <motion.h2 {...up} className="leading-none tracking-[-0.02em]" style={{ ...B, fontSize: fs(161.33, 52) }}>Loved &amp; trusted</motion.h2>
          <div className="mb-[2%] flex gap-4">
            {[-1, 1].map((d) => <button key={d} aria-label={d < 0 ? "Previous" : "Next"} onClick={() => go(d)} className="transition hover:scale-110" style={{ fontSize: fs(56, 30) }}>{d < 0 ? "←" : "→"}</button>)}
          </div>
        </div>
        <div ref={ref} className="noscroll flex snap-x overflow-x-auto lg:pl-[calc(107*var(--u))] pl-5 sm:pl-10" style={{ marginTop: "max(40px, calc(85 * var(--u)))", gap: "max(16px, calc(40 * var(--u)))" }}>
          {REVIEWS.map((r, i) => (
            <div key={i} className="flex shrink-0 snap-start flex-col justify-between rounded-tr-[60px] border-r border-t border-white/40" style={{ width: "max(300px, calc(820 * var(--u)))", minHeight: "max(380px, calc(520 * var(--u)))", padding: `max(28px, ${u(48)}) max(22px, ${u(60)}) max(22px, ${u(40)}) 0` }}>
              <div>
                <p className="leading-[1.45]" style={{ fontSize: fs(i === 2 ? 32 : i === 1 ? 29.33 : 30.67, 16) }}>{r.q}</p>
                <div className="mt-8 flex items-center gap-5" style={{ marginTop: "max(26px, calc(40 * var(--u)))" }}>
                  <img src={A(r.av)} alt={r.n} className="rounded-full object-cover" style={{ width: "max(56px, calc(85 * var(--u)))", height: "max(56px, calc(85 * var(--u)))" }} />
                  <div><p style={{ fontSize: fs(25.33, 17) }}>{r.n}</p><p className="text-white/70" style={{ fontSize: fs(20, 13) }}>{r.r}</p></div>
                </div>
              </div>
              <div className="mt-10" style={{ fontSize: fs(30, 18) }}>{r.logo}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Build() {
  return (
    <section className="px" style={{ paddingTop: "max(80px, calc(170 * var(--u)))", paddingBottom: "max(60px, calc(140 * var(--u)))" }}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <motion.h2 {...up} className="leading-none tracking-[-0.01em]" style={{ fontSize: fs(117.33, 44), fontWeight: 400 }}>Let’s Build Your Product</motion.h2>
        <Btn ghost>Get a Project Estimate</Btn>
      </div>
      <motion.div {...up} className="relative mt-10 grid items-center gap-8 rounded-tr-[70px] border-r border-t border-white/60 lg:grid-cols-[1fr_calc(536*var(--u))]" style={{ marginTop: "max(40px, calc(90 * var(--u)))", padding: `max(28px, ${u(30)}) max(20px, ${u(45)}) max(28px, ${u(40)}) 0` }}>
        <div>
          <span className="inline-block rounded-full border border-white/50" style={{ fontSize: fs(14.67, 12), padding: `max(4px, ${u(6)}) max(12px, ${u(16)})`, marginLeft: u(17) }}>Software Agency</span>
          <h3 className="mt-5 leading-[1.15]" style={{ fontSize: fs(64, 30), maxWidth: "max(300px, calc(900 * var(--u)))" }}>Have an idea? Let’s turn it into a real product.</h3>
          <Btn className="mt-8" style={{ marginTop: "max(22px, calc(110 * var(--u)))" }}>Book a Free Consultation</Btn>
        </div>
        <img src={A("webinar.jpg")} alt="Alex Kelly and Jena Andres webinar card" className="w-full max-w-[420px] justify-self-center rounded-t-full lg:max-w-none" style={{ WebkitMaskImage: "linear-gradient(180deg,#000 85%,transparent)" }} />
      </motion.div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative overflow-hidden">
      <img src={A("contact-bg.jpg")} alt="" className="absolute inset-0 h-full w-full object-cover object-left" />
      <div className="px relative grid gap-12 lg:grid-cols-[calc(933*var(--u))_1fr]" style={{ paddingTop: "max(56px, calc(107 * var(--u)))", paddingBottom: "max(56px, calc(105 * var(--u)))" }}>
        <motion.div {...up} className="flex flex-col">
          <h2 className="leading-[1.1]" style={{ fontSize: fs(78.67, 38), maxWidth: "max(300px, calc(900 * var(--u)))" }}>Ready to Build Your Next Product?</h2>
          <p className="mt-6 leading-[1.4]" style={{ fontSize: fs(29.33, 17), maxWidth: "max(300px, calc(720 * var(--u)))", marginTop: "max(16px, calc(24 * var(--u)))" }}>Let’s discuss your idea and see how we can bring it to life with a scalable, high-quality solution.</p>
          <p className="mt-10 lg:mt-auto" style={{ fontSize: fs(29.33, 18) }}>Stay connected</p>
        </motion.div>
        <motion.form {...up} onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid" style={{ gap: "max(22px, calc(42 * var(--u)))" }}>
          {["First name", "Email", "Phone", "Message"].map((f) => (
            <label key={f} className="relative block border-b border-white">
              <input required={f !== "Phone"} type={f === "Email" ? "email" : "text"} placeholder={f} className="w-full bg-transparent pb-3 outline-none" style={{ fontSize: fs(24, 16) }} />
              {f === "Email" && <span className="absolute bottom-3 right-1">→</span>}
            </label>
          ))}
          <button className="rounded-full border border-white/40 bg-black py-3.5 transition hover:bg-white hover:text-black" style={{ fontSize: fs(21.33, 15) }}>{sent ? "Thanks, we’ll be in touch ✓" : "Get a Free Estimate"}</button>
        </motion.form>
      </div>
    </section>
  );
}

function Impact() {
  const pills = ["pill1.jpg", "pill2.jpg", "pill3.jpg", "pill1.jpg", "pill2.jpg", "pill3.jpg"];
  const row = (dir, off) => (
    <div className="overflow-hidden">
      <div className="flex w-max" style={{ animation: `${dir} 40s linear infinite`, gap: "max(16px, calc(32 * var(--u)))", marginLeft: off }}>
        {[...pills, ...pills].map((p, i) => <img key={i} src={A(p)} alt="Product screen" className="shrink-0 rounded-full object-cover" style={{ width: "max(300px, calc(653 * var(--u)))", height: "max(97px, calc(211 * var(--u)))" }} />)}
      </div>
    </div>
  );
  return (
    <section className="bg-white text-black" style={{ paddingTop: "max(60px, calc(120 * var(--u)))", paddingBottom: "max(60px, calc(140 * var(--u)))" }}>
      <motion.div {...up} className="px text-center">
        <h2 className="leading-none tracking-[-0.02em]" style={{ ...B, fontSize: fs(170.67, 52) }}>From Ideas to Impact</h2>
        <p className="mx-auto mt-6 text-[#333]" style={{ fontSize: fs(29.33, 17), maxWidth: "max(320px, calc(930 * var(--u)))", marginTop: "max(16px, calc(30 * var(--u)))" }}>We build custom software solutions that solve real business problems and drive measurable results.</p>
        <Btn className="mt-8" style={{ marginTop: "max(22px, calc(42 * var(--u)))" }}>Start Your Project</Btn>
      </motion.div>
      <div className="grid" style={{ marginTop: "max(40px, calc(110 * var(--u)))", gap: "max(16px, calc(34 * var(--u)))" }}>{row("saL", 0)}{row("saR", 0)}</div>
    </section>
  );
}

function Footer() {
  const [ok, setOk] = useState(false);
  return (
    <footer className="bg-black">
      <div className="px grid gap-10 sm:grid-cols-2 lg:grid-cols-[calc(525*var(--u))_calc(230*var(--u))_calc(453*var(--u))_1fr] lg:gap-0" style={{ paddingTop: "max(56px, calc(190 * var(--u)))", paddingBottom: "max(40px, calc(130 * var(--u)))" }}>
        <div className="w-[110px] lg:w-[calc(250*var(--u))]"><svg viewBox="0 0 60 40" className="w-full" fill="none" stroke="currentColor" aria-hidden><circle cx="30" cy="20" r="15" strokeWidth="5" /><path d="M2 20h56" strokeWidth="5" strokeLinecap="round" /></svg></div>
        <div>
          <p className="text-white/80" style={{ fontSize: fs(17.33, 13) }}>Quick Links</p>
          <ul className="mt-5 grid" style={{ rowGap: "max(10px, calc(25 * var(--u)))" }}>{LINKS.map((l) => <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-white/70" style={{ fontSize: fs(25.33, 16) }}>{l}</a></li>)}</ul>
        </div>
        <div>
          <p className="text-white/80" style={{ fontSize: fs(17.33, 13) }}>Contact Info</p>
          <p className="mt-5" style={{ fontSize: fs(25.33, 16) }}>Email: example@gmail.com</p>
          <p className="mt-4" style={{ fontSize: fs(24, 16) }}>Phone no: +1 234 567890</p>
        </div>
        <div>
          <p className="font-semibold" style={{ ...B, fontSize: fs(32, 22) }}>Subscribe to Software Agency</p>
          <form onSubmit={(e) => { e.preventDefault(); setOk(true); }} className="mt-6 flex items-center rounded-full border border-white/15 bg-[#0d0d0d] p-1.5 pl-5" style={{ maxWidth: 460 }}>
            <input type="email" required placeholder="Enter your Email" className="min-w-0 flex-1 bg-transparent outline-none" style={{ fontSize: fs(17.33, 14) }} />
            <button className="rounded-full px-6 py-3 font-medium" style={{ background: BLUE, fontSize: fs(19.48, 14) }}>{ok ? "Done ✓" : "Sign up"}</button>
          </form>
        </div>
      </div>
      <div className="px flex flex-col gap-4 border-t border-white/10 py-6 text-white/70 sm:flex-row sm:items-center sm:justify-between" style={{ fontSize: fs(17.33, 13) }}>
        <div className="flex flex-wrap gap-x-6 gap-y-2"><span>© 2026 Software Agency. All right reserved.</span><a href="#home" className="hover:text-white">Privacy Policy</a><a href="#home" className="hover:text-white">Terms of Service</a></div>
        <div className="flex gap-5 text-white">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z" /></svg>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M22 5.9a8 8 0 0 1-2.4.7 4.1 4.1 0 0 0 1.8-2.3 8 8 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.8a4.1 4.1 0 0 0 1.3 5.5 4 4 0 0 1-1.9-.5 4.1 4.1 0 0 0 3.3 4 4.1 4.1 0 0 1-1.8.1 4.1 4.1 0 0 0 3.8 2.8A8.2 8.2 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5A8.3 8.3 0 0 0 22 5.9z" /></svg>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM8 19H5V9h3zM6.5 7.7a1.8 1.8 0 1 1 0-3.5 1.8 1.8 0 0 1 0 3.5zM19 19h-3v-5c0-1.2 0-2.7-1.6-2.7s-1.9 1.3-1.9 2.6V19h-3V9h2.9v1.4c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.7z" /></svg>
        </div>
      </div>
    </footer>
  );
}

export default function SoftwareAgency() {
  return (
    <div className="sa">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Nav /><Hero /><Clients /><Uncover /><Services /><Quote /><Projects /><How /><Loved /><Build /><Contact /><Impact /><Footer />
    </div>
  );
}
