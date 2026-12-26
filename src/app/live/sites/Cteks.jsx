"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/krona-one/400.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

// Coded from the CTEKS "Slide 16:9 - 2" Figma design (managed IT & cybersecurity).
// Photos, avatars, icons, partner logos and the section backgrounds (captured from the
// design with the text layers hidden) all come from the design file. Desktop sizes follow
// the 1920px canvas via --u; the phone layout is my own.
const A = (f) => `/live/cteks/${f}`;
const BLUE = "#0081e7", DARK = "#121416", INK = "#1f2327", SKY = "#c7e6fa";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const up = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } };
const CSS = `
.ck{--u:calc(min(100vw,1920px)/1920);font-family:Inter,system-ui,sans-serif;color:${INK};background:#fff;overflow-x:hidden}
.ck .disp{font-family:'Krona One',Inter,sans-serif;font-weight:400;letter-spacing:-0.01em}
.ck .px{padding-left:20px;padding-right:20px}
@media(min-width:640px){.ck .px{padding-left:40px;padding-right:40px}}
@media(min-width:1024px){.ck .px{padding-left:calc(160*var(--u));padding-right:calc(160*var(--u))}}
@media(max-width:1023px){.ck .mw{max-width:none!important}}
.ck{--ckTop:300px}@media(min-width:1024px){.ck{--ckTop:110px}}
.ck .logo-blue{filter:brightness(0) saturate(100%) invert(36%) sepia(93%) saturate(2470%) hue-rotate(191deg) brightness(97%) contrast(101%)}
@keyframes ckMq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.ck .mq{animation:ckMq 34s linear infinite}.ck .mq:hover{animation-play-state:paused}
@keyframes ckFloat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-16px) rotate(2deg)}}
.ck .float{animation:ckFloat 6s ease-in-out infinite}
`;
const disp = (n, min, extra = {}) => ({ fontSize: fs(n * 0.74, min), lineHeight: 1.3, ...extra });

function Tag({ children, dark, blue }) {
  return <span className="inline-block rounded-full bg-white" style={{ color: blue ? BLUE : "#121416", fontSize: fs(18, 13), fontWeight: 500, padding: "max(6px, calc(8 * var(--u))) max(14px, calc(22 * var(--u)))", boxShadow: dark ? "none" : "0 2px 10px rgba(0,129,231,.08)" }}>{children}</span>;
}
function ArrowBox({ dark, icon = "arrow", size = 46 }) {
  const c = dark ? "#fff" : "#fff";
  return (
    <span className="grid place-items-center rounded-[10px] transition-transform duration-300 group-hover:rotate-45" style={{ background: dark ? "#1f2327" : BLUE, width: `max(${size * 0.75}px, calc(${size} * var(--u)))`, height: `max(${size * 0.75}px, calc(${size} * var(--u)))` }}>
      {icon === "arrow" ? <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke={c} strokeWidth="2"><path d="M7 17L17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" /></svg>
        : <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#121416" strokeWidth="2.2"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" strokeLinecap="round" strokeLinejoin="round" /></svg>}
    </span>
  );
}
function Btn({ children, href = "#contact", variant = "outline", icon }) {
  const styles = {
    solid: { background: BLUE, color: "#fff", border: `1.5px solid ${BLUE}` },
    outline: { background: "transparent", color: INK, border: "1.5px solid #1f2327" },
    blue: { background: "#fff", color: BLUE, border: `1.5px solid ${BLUE}` },
    white: { background: "transparent", color: "#fff", border: "1.5px solid #fff" },
  }[variant];
  return (
    <a href={href} className="group inline-flex items-center rounded-[14px] transition duration-300 hover:-translate-y-0.5 hover:shadow-lg" style={{ ...styles, fontSize: fs(20.1, 14), gap: "max(12px, calc(26 * var(--u)))", padding: "max(4px, calc(6 * var(--u)))", paddingLeft: "max(16px, calc(26 * var(--u)))" }}>
      {children}
      {variant === "white" ? <span className="grid place-items-center rounded-[10px] bg-white transition group-hover:translate-y-0.5" style={{ width: "max(34px, calc(46 * var(--u)))", height: "max(34px, calc(46 * var(--u)))" }}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#121416" strokeWidth="2.2"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        : <span className="grid place-items-center rounded-[10px] transition-transform duration-300 group-hover:rotate-45" style={{ background: variant === "solid" ? "#fff" : variant === "outline" ? "#1f2327" : BLUE, width: "max(34px, calc(46 * var(--u)))", height: "max(34px, calc(46 * var(--u)))" }}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke={variant === "solid" ? BLUE : "#fff"} strokeWidth="2"><path d="M7 17L17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" /></svg></span>}
    </a>
  );
}

const LEFT = [["Home", "#top"], ["About", "#about"], ["Industry", "#industries"], ["Solutions", "#services"]];
const RIGHT = [["Resources", "#journey"], ["Locations", "#contact"]];
function Nav() {
  const [open, setOpen] = useState(false);
  const link = ([l, h]) => <a key={l} href={h} className="relative text-[#111] transition hover:text-[#0081e7]" style={{ fontSize: fs(18, 14) }}>{l}</a>;
  return (
    <header className="px absolute inset-x-0 top-0 z-30" style={{ paddingTop: "max(16px, calc(40 * var(--u)))" }}>
      <div className="flex items-center justify-between">
        <nav className="hidden items-center lg:flex" style={{ gap: u(50) }}>{LEFT.map(link)}</nav>
        <a href="#top" className="lg:absolute lg:left-1/2 lg:-translate-x-1/2"><img src={A("logo.png")} alt="CTEKS" className="logo-blue" style={{ width: "max(110px, calc(158 * var(--u)))" }} /></a>
        <div className="flex items-center" style={{ gap: u(50) }}>
          <nav className="hidden items-center lg:flex" style={{ gap: u(50) }}>{RIGHT.map(link)}</nav>
          <span className="hidden sm:block"><Btn variant="solid">Contact Us</Btn></span>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-[12px] text-white lg:hidden" style={{ background: BLUE }}>{open ? "✕" : "☰"}</button>
        </div>
      </div>
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 grid gap-1 rounded-2xl bg-white p-3 shadow-xl lg:hidden">
          {[...LEFT, ...RIGHT, ["Contact Us", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-[16px] hover:bg-[#eaf5fe]">{l}</a>)}
        </motion.div>
      )}</AnimatePresence>
    </header>
  );
}

const SLIDES = [
  ["Move to", "Cloud", "with", "Confidence", "Secure, scalable cloud solutions that improve productivity, reduce risk, and support your growing business"],
  ["Lock down", "Every", "single", "Endpoint", "Managed detection and response that watches your devices, users and inboxes around the clock."],
  ["Support that", "Never", "takes a", "Day off", "Help-desk, patching and monitoring from engineers who already know your systems."],
];
function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6500); return () => clearInterval(t); }, []);
  const s = SLIDES[i];
  const go = (d) => setI((v) => (v + d + SLIDES.length) % SLIDES.length);
  return (
    <section id="top" className="relative overflow-hidden" style={{ background: "#c9e5fb" }}>
      <img src={A("hero-bg.jpg")} alt="" className="absolute inset-0 h-full w-full object-cover object-left-top" />
      <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#d3eafc] via-[#d3eafc]/85 to-transparent lg:hidden" />
      <Nav />
      <div className="px relative" style={{ minHeight: "max(640px, calc(1060 * var(--u)))", paddingTop: "max(var(--ckTop), calc(235 * var(--u)))" }}>
        <div className="relative lg:ml-[calc(647*var(--u))]">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.6 }}>
              <h1 className="disp uppercase text-[#111]" style={{ fontSize: fs(96 * 0.74, 30), lineHeight: 1.4 }}>
                <span className="block lg:pl-[calc(10*var(--u))]">{s[0]}</span>
                <span className="flex flex-wrap items-center" style={{ columnGap: u(30) }}>
                  <span className="hidden gap-[calc(60*var(--u))] lg:flex" style={{ fontFamily: "Inter" }}>
                    {[["320", "Business"], ["590K", "Happy Client"]].map(([n, l]) => <span key={l} className="normal-case"><b className="block font-medium" style={{ fontSize: fs(36, 18), lineHeight: 1 }}>{n}<span style={{ color: BLUE }}>+</span></b><span className="block text-[#3d3b39]" style={{ fontSize: fs(16, 12), letterSpacing: 0, lineHeight: 2.2 }}>{l}</span></span>)}
                  </span>
                  <span className="px-[0.1em] text-white" style={{ background: BLUE }}>{s[1]}</span>
                  <span>{s[2]}</span>
                </span>
                <span className="block">{s[3]}</span>
              </h1>
              <p className="mw text-[#3d3b39]" style={{ fontSize: fs(16, 14), maxWidth: u(820), marginTop: "max(10px, calc(20 * var(--u)))" }}>{s[4]}</p>
            </motion.div>
          </AnimatePresence>
          <a href="#services" className="group mt-6 inline-flex items-center overflow-hidden rounded-[10px] border border-[#121416] bg-[#121416] transition hover:shadow-xl" style={{ marginTop: "max(18px, calc(30 * var(--u)))" }}>
            <span className="bg-white text-[#121416]" style={{ fontSize: fs(16, 13), padding: "max(10px, calc(16 * var(--u))) max(14px, calc(16 * var(--u)))" }}>Explore Solution</span>
            <span className="flex items-center" style={{ padding: `0 ${u(14)}` }}>{["h1.jpg", "h2.jpg", "h3.jpg"].map((a, k) => <img key={a} src={A(a)} alt="" className="rounded-full border-2 border-[#121416] object-cover" style={{ width: "max(26px, calc(37 * var(--u)))", height: "max(26px, calc(37 * var(--u)))", marginLeft: k ? -10 : 0 }} />)}</span>
            <span className="pr-3 text-white transition group-hover:translate-x-1">→</span>
          </a>
        </div>
        <div className="mt-8 flex justify-end gap-3 lg:absolute lg:right-[calc(160*var(--u))] lg:top-[calc(790*var(--u))] lg:mt-0" style={{ gap: u(14) }}>
          {[-1, 1].map((d) => <button key={d} aria-label={d < 0 ? "Previous slide" : "Next slide"} onClick={() => go(d)} className="grid place-items-center rounded-full border border-[#1f2327] text-[18px] transition hover:bg-[#121416] hover:text-white" style={{ width: "max(46px, calc(85 * var(--u)))", height: "max(46px, calc(85 * var(--u)))" }}>{d < 0 ? "«" : "»"}</button>)}
        </div>
      </div>
    </section>
  );
}

const IND = [["ind1.jpg", "Enterprise & commercial", "From small deployments to large implementations, we've done it all. Our Team of IT experts can assist with planning,"], ["ind2.jpg", "Small & Medium Businesses", "With our comprehensive monthly IT Support plans for your business, you can have a predictable budget for your IT"], ["ind3.jpg", "HealthCare & Medical Practices", "From overseeing medical software vendors to safeguarding desktops and servers against malware, spyware, and viruses;"]];
function Industries() {
  const [act, setAct] = useState(0);
  return (
    <section id="industries" className="px text-white" style={{ background: DARK, paddingTop: "max(60px, calc(90 * var(--u)))", paddingBottom: "max(40px, calc(60 * var(--u)))" }}>
      <motion.div {...up} className="text-center">
        <Tag dark>Industries</Tag>
        <h2 className="disp mx-auto mt-6 capitalize" style={{ ...disp(55, 24), maxWidth: u(1250) }}>Managed IT and Cybersecurity Services Backed by 25+ Years of Expertise</h2>
        <p className="mx-auto mt-4 text-white/85" style={{ fontSize: fs(16, 14), maxWidth: u(900) }}>Industry-focused Managed IT and Cybersecurity Services designed for performance, compliance, and long-term growth.</p>
      </motion.div>
      <div className="mx-auto mt-10 grid gap-4 md:grid-cols-3 lg:w-[calc(1590*var(--u))]" style={{ gap: u(17), marginTop: "max(30px, calc(50 * var(--u)))" }}>
        {IND.map(([img, t, d], k) => (
          <motion.article key={t} {...up} transition={{ ...up.transition, delay: k * 0.1 }} onMouseEnter={() => setAct(k)} className="group rounded-[14px] border transition duration-300" style={{ borderColor: act === k ? BLUE : "rgba(255,255,255,.75)", padding: "max(8px, calc(9 * var(--u)))", paddingBottom: "max(18px, calc(28 * var(--u)))" }}>
            <div className="overflow-hidden rounded-[8px]"><img src={A(img)} alt={t} className="w-full object-cover transition duration-700 group-hover:scale-105" style={{ aspectRatio: "501/243" }} /></div>
            <div style={{ padding: `${u(16)} max(8px, calc(9 * var(--u))) 0` }}>
              <h3 style={{ fontSize: fs(26.5, 19), marginTop: "max(8px, calc(4 * var(--u)))" }}>{t}</h3>
              <p className="mt-3 leading-[1.45] text-white/90" style={{ fontSize: fs(16, 14) }}>{d}</p>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="mt-8 flex justify-center gap-1.5" style={{ marginTop: "max(24px, calc(50 * var(--u)))" }}>
        {IND.map((_, k) => <button key={k} aria-label={`Show ${IND[k][1]}`} onClick={() => setAct(k)} className="h-[7px] rounded-full transition-all" style={{ width: act === k ? 46 : 8, background: act === k ? BLUE : "#55585d" }} />)}
      </div>
    </section>
  );
}

function Counter({ to, pre = "", suf = "" }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const st = (t) => { const p = Math.min(1, (t - t0) / 1500); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(st); };
      requestAnimationFrame(st);
    }, { threshold: 0.6 });
    io.observe(el); return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{pre}{v}{suf}<span style={{ color: BLUE }}>+</span></span>;
}

function About() {
  return (
    <section id="about" className="relative overflow-hidden">
      <img src={A("about-bg.jpg")} alt="" className="absolute inset-x-0 top-0 hidden w-full lg:block" style={{ marginTop: u(-140) }} />
      <div className="px relative" style={{ paddingTop: "max(60px, calc(70 * var(--u)))", paddingBottom: "max(60px, calc(80 * var(--u)))" }}>
        <motion.div {...up} className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Tag blue>About us</Tag>
            <h2 className="disp mw mt-5" style={{ ...disp(55, 23), maxWidth: u(1349), lineHeight: 1.35 }}>CTEKS provides Managed IT and Cybersecurity services in the U.S. with expert support and proactive protection.</h2>
          </div>
          <span className="shrink-0 lg:mb-[calc(70*var(--u))]"><Btn variant="outline">Get Started</Btn></span>
        </motion.div>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[calc(516*var(--u))_calc(501*var(--u))_1fr]" style={{ columnGap: u(62), marginTop: "max(28px, calc(38 * var(--u)))" }}>
          <motion.img {...up} src={A("feature.jpg")} alt="IT specialist working behind security overlays" className="w-full rounded-[20px] object-cover" style={{ aspectRatio: "516/489" }} />
          <motion.div {...up} className="lg:pt-[calc(75*var(--u))]">
            <p className="leading-[1.6] text-[#3d3b39]" style={{ fontSize: fs(18, 15) }}>CTEKS delivers Managed IT and Cybersecurity Services designed to help modern businesses stay secure, productive, and scalable. We provide proactive MSP and MSSP support services that are specifically designed to meet the evolving needs of small to medium-sized businesses. Additionally, our comprehensive IT support solutions include identifying the best technologies, as well as offering day-to-day maintenance and assistance. Backed by extensive experience, our team is fully equipped to deliver reliable and effective IT support.</p>
            <a href="#contact" className="mt-6 inline-flex items-center gap-3 font-semibold transition hover:gap-4" style={{ color: BLUE, fontSize: fs(25.1, 18) }}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill={BLUE}><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1l-2.2 2.23z" /></svg>Contact Us
            </a>
          </motion.div>
          <motion.p {...up} className="leading-[1.6] text-[#3d3b39] lg:pt-[calc(160*var(--u))]" style={{ fontSize: fs(18, 15) }}>Furthermore, our clients span various industries, including businesses, healthcare practices, and hospitality establishments such as hotels and motels across the United States. In addition to managed IT support and business IT services, we also specialize in cloud security, information security, and IT consulting.</motion.p>
        </div>
        <div className="mt-12 flex flex-wrap items-center" style={{ marginTop: "max(40px, calc(74 * var(--u)))", gap: "max(20px, calc(56 * var(--u)))" }}>
          {[[120, "", "Business"], [590, "", "Happy Client"], [438, "$", "Revenue", "K"]].map(([n, p, l, s], k) => (
            <div key={l} className="flex items-center" style={{ gap: "max(20px, calc(56 * var(--u)))" }}>
              {k > 0 && <span className="hidden h-10 w-[2px] sm:block" style={{ background: BLUE }} />}
              <div><p style={{ fontSize: fs(50.2, 30) }}><Counter to={n} pre={p} suf={s || ""} /></p><p className="mt-2 font-medium text-[#5a5a5a]" style={{ fontSize: fs(20.1, 14) }}>{l}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERV = [["ic1.png", "Managed IT Services (MSP)"], ["ic2.png", "Managed Security Services (MSSP)"], ["ic3.png", "Virtualization"], ["ic4.png", "Backup & Disaster Recovery"]];
function Services() {
  return (
    <section id="services" className="px relative overflow-hidden" style={{ background: SKY, paddingTop: "max(60px, calc(88 * var(--u)))", paddingBottom: "max(60px, calc(86 * var(--u)))" }}>
      <img src={A("services-bg.jpg")} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative lg:px-[calc(4*var(--u))]">
        <motion.div {...up}>
          <Tag blue>Services</Tag>
          <h2 className="disp mw mt-5" style={{ ...disp(55, 23), maxWidth: u(1250) }}>Proactive IT, cybersecurity, and cloud solutions for secure, productive businesses.</h2>
        </motion.div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:w-[calc(1520*var(--u))]" style={{ gap: u(48), marginTop: "max(30px, calc(54 * var(--u)))" }}>
          {SERV.map(([ic, t], k) => (
            <motion.article key={t} {...up} transition={{ ...up.transition, delay: k * 0.08 }} className="group flex flex-col rounded-[18px] border border-[#a9cde9] bg-white/10 backdrop-blur-[2px] transition duration-300 hover:-translate-y-1.5 hover:border-[#0081e7] hover:bg-white/60" style={{ padding: "max(18px, calc(24 * var(--u)))", minHeight: "max(260px, calc(430 * var(--u)))" }}>
              <span className="grid place-items-center rounded-full bg-[#dbeefc] transition group-hover:bg-white" style={{ width: "max(48px, calc(64 * var(--u)))", height: "max(48px, calc(64 * var(--u)))" }}><img src={A(ic)} alt="" className="logo-blue" style={{ width: "52%" }} /></span>
              <h3 className="disp mt-6" style={{ fontSize: fs(24 * 0.72, 15), lineHeight: 1.35, minHeight: "2.7em", color: "#0d0d0d" }}>{t}</h3>
              <p className="mt-4 leading-[1.7] text-[#0d0d0d]/80" style={{ fontSize: fs(16, 14) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
              <a href="#contact" className="disp mt-auto inline-flex items-center gap-2 pt-8 text-[#0d0d0d] transition group-hover:text-[#0081e7]" style={{ fontSize: fs(16 * 0.8, 12) }}>Learn More <span className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">→</span></a>
            </motion.article>
          ))}
        </div>
        <div className="mt-10 flex justify-center" style={{ marginTop: "max(30px, calc(70 * var(--u)))" }}><Btn variant="blue" href="#services">View All Services</Btn></div>
      </div>
    </section>
  );
}

function Checklist() {
  return (
    <section className="px relative overflow-hidden text-white" style={{ background: DARK, paddingTop: "max(60px, calc(60 * var(--u)))", paddingBottom: "max(40px, calc(60 * var(--u)))" }}>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_calc(725*var(--u))]" style={{ columnGap: u(40) }}>
        <motion.div {...up} className="lg:pl-[calc(0*var(--u))]">
          <Tag dark>Industries</Tag>
          <h2 className="disp mt-5 capitalize" style={{ ...disp(55, 24), maxWidth: "max(300px, calc(880 * var(--u)))" }}>Your Checklist for Choosing the Right IT partner</h2>
          <p className="mw mt-5 leading-[1.4] text-white/90" style={{ fontSize: fs(16, 14), maxWidth: u(920) }}>Not all IT providers deliver the same level of service. Asking the right questions helps you find a partner that improves productivity, strengthens security, and supports your business growth.</p>
          <p className="mw mt-4 leading-[1.4] text-white/90" style={{ fontSize: fs(16, 14), maxWidth: u(920) }}>Download our IT Partner Checklist to learn what to look for, what to avoid, and how to choose a provider that delivers real value and reliable results.</p>
          <div className="mt-8"><Btn variant="white" href="#contact">Get Checklist</Btn></div>
        </motion.div>
        <motion.img initial={{ opacity: 0, scale: 0.85, rotate: -6 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} src={A("shield.png")} alt="Blue security shield with a check mark" className="float mx-auto w-[70%] max-w-[420px] lg:w-full lg:max-w-none" />
      </div>
    </section>
  );
}

function Journey() {
  const items = [["Our History", "Founded in 2002 by Chet Katrodia, CTEKS started as a small computer repair business and grew into a trusted provider of Managed IT and Cybersecurity services, now supporting businesses across the U.S. with reliable, scalable solutions.", "M12 8v5l3 2M3.5 12a8.5 8.5 0 102.5-6M3 3v4h4"], ["Our Mission", "CTEKS aims to help businesses grow with secure, reliable IT solutions through proactive support, strong cybersecurity, and scalable technology aligned with long-term goals.", "M6 21V4a1 1 0 011-1h10a1 1 0 011 1v17M3 21h18M10 7h1M13 7h1M10 11h1M13 11h1M10 15h1M13 15h1"]];
  return (
    <section id="journey" className="px relative overflow-hidden" style={{ background: SKY, paddingTop: "max(56px, calc(58 * var(--u)))", paddingBottom: "max(56px, calc(52 * var(--u)))" }}>
      <img src={A("journey-bg.jpg")} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
      <div className="relative lg:pl-[calc(25*var(--u))]">
        <motion.div {...up}><Tag blue>Journey</Tag><h2 className="disp mt-4" style={disp(50, 22)}>Built on Experience, Driven by Purpose</h2></motion.div>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[calc(529*var(--u))_1fr_1fr]" style={{ columnGap: u(60), marginTop: "max(24px, calc(45 * var(--u)))" }}>
          <motion.img {...up} src={A("journey.jpg")} alt="IT team reviewing data on a monitor" className="w-full rounded-[22px] object-cover" style={{ aspectRatio: "1/1" }} />
          {items.map(([t, d, path], k) => (
            <motion.div key={t} {...up} transition={{ ...up.transition, delay: 0.1 + k * 0.1 }} className="lg:pt-[calc(80*var(--u))]">
              <svg viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="2.2" style={{ width: "max(44px, calc(62 * var(--u)))", height: "max(44px, calc(62 * var(--u)))" }}><path d={path} strokeLinecap="round" strokeLinejoin="round" /></svg>
              <h3 className="mt-6 font-medium text-[#121212]" style={{ fontSize: fs(28, 20) }}>{t}</h3>
              <p className="mt-6 leading-[1.6] text-[#121212]" style={{ fontSize: fs(18, 15), maxWidth: "max(260px, calc(430 * var(--u)))" }}>{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const QUOTES = [
  ["t1.jpg", "Sebastian Moreau", "@seb_moreau", "We use @cteks on a daily basis for several internal processes, and I cannot rave enough about them. Incredible flexibility and features combined with super intuitive UI", "10:01 PM · Apr 7, 2022"],
  ["t3.jpg", "Alan Brooks", "@alanbrooks", "As an early stage startup I’m really loving using @cteks - great balance of flexibility and prescriptiveness", "6:57 PM · Dec 1, 2022"],
  ["t5.jpg", "Daniel Hartley", "@d_hartley", "We use our CRM @cteks for sales, fundraising, and recruiting. It's awesome", "1:32 PM · Jan 4, 2023"],
  ["t2.jpg", "Kiran Patel", "@kiranp", "Honestly, @cteks is beautiful 😍 I've run my CRM on Notion to date. Hubspot & Salesforce too clunky. Sleek and simple, just what I need", "1:03 PM · Mar 3, 2023"],
  ["t4.jpg", "Jordan Blake", "@jordanblake", "Let's be honest, most CRMs suck. Overcomplicated, expensive, and you have to bend to their will...not the other way around. I am a huge fan of @cteks - their product is rock-solid, customer support is AAA, and it is *very* flexible and simple.", "4:05 PM · Jan 9, 2023"],
  ["t6.jpg", "Sam Rivera", "@samrivera", "I've been using @cteks to track applicants, manage my deal pipeline and manage the associated notes/tasks. The use-cases are unlimited; it truly feels like the Notion of CRM.", "10:17 PM · Jan 3, 2023"],
];
function G() {
  return <svg viewBox="0 0 48 48" width="22" height="22"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.5z" /><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" /><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.5z" /></svg>;
}
function Testimonials() {
  const cols = [[QUOTES[0], QUOTES[3]], [QUOTES[1], QUOTES[4]], [QUOTES[2], QUOTES[5]]];
  return (
    <section className="px relative overflow-hidden" style={{ paddingTop: "max(60px, calc(94 * var(--u)))", paddingBottom: "max(50px, calc(60 * var(--u)))" }}>
      <img src={A("testi-bg.jpg")} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
      <div className="relative">
        <motion.div {...up} className="text-center">
          <p className="font-medium" style={{ color: BLUE, fontSize: fs(20, 14) }}>Testimonials</p>
          <h2 className="disp mx-auto mt-5" style={{ ...disp(60, 22), maxWidth: u(1320) }}>Trusted Managed IT, Cybersecurity, and Cloud Solutions for Businesses Nationwide</h2>
        </motion.div>
        <div className="mx-auto mt-10 grid gap-4 md:grid-cols-3 lg:w-[calc(1374*var(--u))]" style={{ gap: u(26), marginTop: "max(30px, calc(70 * var(--u)))" }}>
          {cols.map((col, c) => (
            <div key={c} className="grid content-start" style={{ gap: u(26) }}>
              {col.map(([av, name, h, q, time], k) => (
                <motion.figure key={name} {...up} transition={{ ...up.transition, delay: (c + k) * 0.07 }} className="rounded-[18px] border border-[#e3e8ef] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,129,231,.12)]" style={{ padding: "max(16px, calc(31 * var(--u)))" }}>
                  <figcaption className="flex items-start justify-between">
                    <span className="flex items-center gap-3"><img src={A(av)} alt={name} className="rounded-full object-cover" style={{ width: "max(34px, calc(41 * var(--u)))", height: "max(34px, calc(41 * var(--u)))" }} /><span className="font-medium leading-tight" style={{ fontSize: fs(14.5, 12) }}><span className="block text-[#99a2af]">{name}</span><span className="text-[#505967]">{h}</span></span></span>
                    <G />
                  </figcaption>
                  <blockquote className="mt-5 font-medium leading-[1.55] text-[#2f2f2f]" style={{ fontSize: fs(19.4, 15) }}>{q}</blockquote>
                  <p className="mt-5 font-medium text-[#505967]" style={{ fontSize: fs(14.5, 12) }}>{time}</p>
                </motion.figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  const logos = Array.from({ length: 10 }, (_, k) => `p${k + 1}.png`);
  return (
    <section className="overflow-hidden bg-white" style={{ paddingTop: "max(40px, calc(40 * var(--u)))", paddingBottom: "max(40px, calc(80 * var(--u)))" }}>
      <motion.h2 {...up} className="disp px mx-auto text-center" style={{ ...disp(55, 22), maxWidth: u(1360) }}>We partner with trusted industry leaders known for reliability and proven results.</motion.h2>
      <div className="mq mt-10 flex w-max items-center" style={{ marginTop: "max(24px, calc(80 * var(--u)))" }}>
        {[...logos, ...logos].map((l, k) => <img key={k} src={A(l)} alt="Partner logo" className="shrink-0 object-contain" style={{ width: "max(130px, calc(192 * var(--u)))", height: "max(80px, calc(120 * var(--u)))", marginRight: "max(30px, calc(95 * var(--u)))" }} />)}
      </div>
    </section>
  );
}

function Footer() {
  const [mail, setMail] = useState(""), [ok, setOk] = useState(false);
  const cols = [["Company", [["Home", "#top"], ["About", "#about"], ["Industry", "#industries"], ["Solutions", "#services"], ["Resources", "#journey"], ["Locations", "#contact"], ["Contact Us", "#contact"], ["Get A Quote", "#contact"]]], ["Support", [["Privacy Policies", "#top"], ["Terms & Conditions", "#top"]]]];
  return (
    <footer id="contact" className="relative overflow-hidden" style={{ background: SKY }}>
      <div className="px lg:px-[calc(133*var(--u))]" style={{ paddingTop: "max(50px, calc(94 * var(--u)))" }}>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[calc(500*var(--u))_calc(375*var(--u))_calc(313*var(--u))_1fr]">
          <div>
            <img src={A("logo.png")} alt="CTEKS" className="logo-blue" style={{ width: "max(160px, calc(233 * var(--u)))" }} />
            <p className="mt-8" style={{ fontSize: fs(26.7, 18), marginTop: "max(24px, calc(42 * var(--u)))" }}>Subscribe to Newsletter</p>
            <form onSubmit={(e) => { e.preventDefault(); if (mail) setOk(true); }} className="mt-4 flex items-center rounded-full border border-[#93b3cc]" style={{ maxWidth: 420, padding: "max(5px, calc(7 * var(--u)))", paddingLeft: "max(16px, calc(20 * var(--u)))" }}>
              <input type="email" required value={mail} onChange={(e) => setMail(e.target.value)} placeholder={ok ? "Subscribed — thanks!" : "Email Address"} className="min-w-0 flex-1 bg-transparent font-medium outline-none placeholder:text-[#111]" style={{ fontSize: fs(21.3, 15) }} />
              <button className="rounded-full font-medium text-white transition hover:brightness-110" style={{ background: BLUE, fontSize: fs(21.3, 15), padding: "max(8px, calc(10 * var(--u))) max(18px, calc(28 * var(--u)))" }}>Submit</button>
            </form>
          </div>
          {cols.map(([h, items]) => (
            <div key={h}>
              <p style={{ fontSize: fs(26.7, 18) }}>{h}</p>
              <ul className={`mt-5 grid gap-x-10 ${items.length > 4 ? "grid-flow-col grid-rows-4" : ""}`} style={{ rowGap: "max(10px, calc(20 * var(--u)))" }}>
                {items.map(([l, href]) => <li key={l}><a href={href} className="text-black/85 transition hover:text-[#0081e7]" style={{ fontSize: fs(20, 14) }}>{l}</a></li>)}
              </ul>
            </div>
          ))}
          <div>
            <p style={{ fontSize: fs(26.7, 18) }}>Contact Info</p>
            <ul className="mt-5 grid" style={{ gap: "max(12px, calc(26 * var(--u)))", fontSize: fs(20, 14) }}>
              <li><a href="tel:8472003666" className="flex items-center gap-3 hover:text-[#0081e7]"><svg viewBox="0 0 24 24" width="20" height="20" fill={BLUE}><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1l-2.2 2.23z" /></svg>(847) 200-3666</a></li>
              <li><a href="mailto:support@cteks.com" className="flex items-center gap-3 hover:text-[#0081e7]"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={BLUE} strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>support@cteks.com</a></li>
              <li className="flex items-start gap-3"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={BLUE} strokeWidth="1.8" className="mt-0.5 shrink-0"><path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></svg><span>Headquarters – Schaumburg, IL<br />10 N Martingale Rd, Schaumburg, IL 60173</span></li>
            </ul>
          </div>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none select-none text-center leading-none" style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: "max(90px, calc(354.7 * var(--u)))", backgroundImage: `linear-gradient(180deg, #4aa8f0 0%, rgba(74,168,240,.55) 55%, rgba(199,230,250,0) 100%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", marginTop: "max(20px, calc(30 * var(--u)))" }}>CTEKS</p>
      <div className="px flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center lg:px-[calc(139*var(--u))]" style={{ paddingTop: "max(16px, calc(20 * var(--u)))", paddingBottom: "max(24px, calc(48 * var(--u)))" }}>
        <p className="text-[#141414]" style={{ fontSize: fs(20, 13) }}>© 2026 Cteks. All Rights Reserved.</p>
        <div className="flex gap-4">
          {["M4 4l16 16M20 4L4 20", "M14 8h3V4h-3a4 4 0 00-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z", "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8z"].map((d, k) => (
            <a key={k} href="#top" aria-label={["X", "Facebook", "Instagram"][k]} className="grid h-8 w-8 place-items-center rounded-[7px] transition hover:-translate-y-0.5" style={{ background: BLUE }}><svg viewBox="0 0 24 24" width="15" height="15" fill={k ? "#fff" : "none"} stroke={k ? "none" : "#fff"} strokeWidth="2.6"><path d={d} /></svg></a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function Cteks() {
  return (
    <div className="ck">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Hero />
      <Industries />
      <About />
      <Services />
      <Checklist />
      <Journey />
      <Testimonials />
      <Partners />
      <Footer />
    </div>
  );
}
