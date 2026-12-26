"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/krona-one/400.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

// Vaultline — the "Slide 16:9 - 1" variant of the CTEKS design, renamed with its own logo.
// The Figma frame stops after "Our Mission", so the testimonials, contact band and footer
// are my own, built in the same bordered-grid style. Imagery (video still, shields, team
// photos, partner logos, grid texture) comes from the design file. Phone layout is mine.
const A = (f) => `/live/vaultline/${f}`;
const BLUE = "#0081e7", DARK = "#0a0a0c", INK = "#1f2327", LINE = "#e4e6ea";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const up = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } };
const CSS = `
.vl{--u:calc(min(100vw,1920px)/1920);font-family:Inter,system-ui,sans-serif;color:${INK};background:#fff;overflow-x:hidden}
.vl .disp{font-family:'Krona One',Inter,sans-serif;font-weight:400;letter-spacing:-0.01em}
.vl .box{margin-left:auto;margin-right:auto;width:100%}
@media(min-width:1024px){.vl .box{width:calc(1600*var(--u));border-left:1px solid ${LINE};border-right:1px solid ${LINE}}}
.vl .dk .box{border-color:#26282d}
.vl .pad{padding-left:20px;padding-right:20px}
@media(min-width:640px){.vl .pad{padding-left:40px;padding-right:40px}}
@media(min-width:1024px){.vl .pad{padding-left:calc(42*var(--u));padding-right:calc(42*var(--u))}}
.vl .gridbg{background-image:url(/live/vaultline/grid.jpg);background-size:cover;background-position:center}
.vl .hatch{background:repeating-linear-gradient(135deg,#fff 0 6px,#e9ebee 6px 7px)}
@keyframes vlMq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.vl .mq{animation:vlMq 32s linear infinite}
@keyframes vlFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
.vl .float{animation:vlFloat 6s ease-in-out infinite}
.vl .corner{position:relative}.vl .corner:before,.vl .corner:after{content:"";position:absolute;width:10px;height:10px;border-color:#8fc3f3}
.vl .corner:before{left:-5px;top:-5px;border-left:2px solid;border-top:2px solid}.vl .corner:after{right:-5px;bottom:-5px;border-right:2px solid;border-bottom:2px solid}
`;
const disp = (n, min) => ({ fontSize: fs(n * 0.74, min), lineHeight: 1.35 });

function Btn({ children, href = "#contact", tone = "dark" }) {
  const t = { dark: ["transparent", INK, "#1f2327", "#fff", "#1f2327"], blue: ["#fff", BLUE, BLUE, "#fff", BLUE], white: ["transparent", "#fff", "#fff", "#121416", "#fff"] }[tone];
  return (
    <a href={href} className="group inline-flex items-center rounded-[14px] transition duration-300 hover:-translate-y-0.5 hover:shadow-lg" style={{ background: t[0], color: t[1], border: `1.5px solid ${t[2]}`, fontSize: fs(20.1, 14), gap: "max(12px, calc(26 * var(--u)))", padding: "max(4px, calc(6 * var(--u)))", paddingLeft: "max(16px, calc(26 * var(--u)))" }}>
      {children}
      <span className="grid place-items-center rounded-[10px] transition-transform duration-300 group-hover:rotate-45" style={{ background: t[4], width: "max(34px, calc(46 * var(--u)))", height: "max(34px, calc(46 * var(--u)))" }}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke={t[3]} strokeWidth="2"><path d="M7 17L17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
    </a>
  );
}
function Dot({ children, href = "#contact" }) {
  return <a href={href} className="inline-flex items-center gap-3 text-white transition hover:brightness-110" style={{ background: BLUE, fontSize: fs(20.1, 14), padding: "max(10px, calc(16 * var(--u))) max(18px, calc(30 * var(--u)))" }}><span className="h-2 w-2 rounded-full bg-white" />{children}</a>;
}

const LINKS = [["Home", "#top"], ["About", "#about"], ["Industry", "#industries"], ["Solutions", "#services"], ["Resources", "#journey"], ["Locations", "#contact"]];
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-30 border-b" style={{ borderColor: LINE }}>
      <div className="box flex items-stretch justify-between" style={{ height: "max(64px, calc(105 * var(--u)))" }}>
        <a href="#top" className="flex items-center border-r px-5 lg:px-[calc(40*var(--u))]" style={{ borderColor: LINE }}><img src={A("logo.svg")} alt="Vaultline" style={{ width: "max(120px, calc(180 * var(--u)))" }} /></a>
        <nav className="hidden flex-1 items-center lg:flex" style={{ gap: u(52), paddingLeft: u(48) }}>{LINKS.map(([l, h]) => <a key={l} href={h} className="transition hover:text-[#0081e7]" style={{ fontSize: fs(18, 14) }}>{l}</a>)}</nav>
        <div className="hatch hidden w-[calc(340*var(--u))] lg:block" />
        <div className="flex items-center gap-2 px-4 lg:px-[calc(24*var(--u))]">
          <span className="hidden sm:block"><Dot>Contact Us</Dot></span>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center text-white lg:hidden" style={{ background: BLUE }}>{open ? "✕" : "☰"}</button>
        </div>
      </div>
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute inset-x-4 top-full z-40 mt-2 grid gap-1 border bg-white p-3 shadow-xl lg:hidden" style={{ borderColor: LINE }}>
          {[...LINKS, ["Contact Us", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="px-3 py-3 text-[16px] hover:bg-[#eef6fe]">{l}</a>)}
        </motion.div>
      )}</AnimatePresence>
    </header>
  );
}

const HEAD = [["Move to", "Cloud", "with", "Confidence"], ["Protect", "Every", "single", "Endpoint"], ["Support", "That", "never", "Sleeps"]];
function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % HEAD.length), 6500); return () => clearInterval(t); }, []);
  const go = (d) => setI((v) => (v + d + HEAD.length) % HEAD.length);
  const h = HEAD[i];
  const arrow = (d) => <button aria-label={d < 0 ? "Previous" : "Next"} onClick={() => go(d)} className="grid shrink-0 place-items-center rounded-full border border-[#1f2327] bg-white/70 text-[18px] transition hover:bg-[#121416] hover:text-white" style={{ width: "max(44px, calc(85 * var(--u)))", height: "max(44px, calc(85 * var(--u)))" }}>{d < 0 ? "«" : "»"}</button>;
  return (
    <section id="top">
      <div className="box gridbg relative overflow-hidden text-center" style={{ paddingTop: "max(48px, calc(130 * var(--u)))" }}>
        <div className="pad relative">
          <div className="flex items-center justify-between gap-3">
            <span className="hidden sm:block">{arrow(-1)}</span>
            <AnimatePresence mode="wait">
              <motion.h1 key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.55 }} className="disp mx-auto uppercase text-[#111]" style={{ fontSize: fs(96 * 0.74, 30), lineHeight: 1.45 }}>
                {h[0]} <span className="px-[0.12em] text-[#0081e7]" style={{ background: "rgba(0,129,231,.12)", outline: "1.5px solid rgba(0,129,231,.5)" }}>{h[1]}</span> {h[2]}<br />{h[3]} <img src={A("chip.png")} alt="" className="inline-block align-middle" style={{ width: "max(36px, calc(80 * var(--u)))" }} />
              </motion.h1>
            </AnimatePresence>
            <span className="hidden sm:block">{arrow(1)}</span>
          </div>
          <p className="mx-auto mt-4 text-[#3d3b39]" style={{ fontSize: fs(16, 14), maxWidth: 640 }}>Secure, scalable cloud solutions that improve productivity, reduce risk, and support your growing business</p>
          <a href="#services" className="group mx-auto mt-6 inline-flex items-center overflow-hidden rounded-[10px] border border-[#121416] bg-[#121416] transition hover:shadow-xl">
            <span className="bg-white text-[#121416]" style={{ fontSize: fs(16, 13), padding: "max(10px, calc(16 * var(--u))) 16px" }}>Explore Solution</span>
            <span className="flex items-center px-3">{["h1.jpg", "h2.jpg", "h3.jpg"].map((a, k) => <img key={a} src={A(a)} alt="" className="rounded-full border-2 border-[#121416] object-cover" style={{ width: "max(26px, calc(37 * var(--u)))", height: "max(26px, calc(37 * var(--u)))", marginLeft: k ? -10 : 0 }} />)}</span>
            <span className="pr-3 text-white transition group-hover:translate-x-1">→</span>
          </a>
          <div className="mt-6 flex justify-center gap-3 sm:hidden">{arrow(-1)}{arrow(1)}</div>
          <motion.img initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.2 }} src={A("hero-shield.jpg")} alt="Chrome security shield with a keyhole" className="float mx-auto mix-blend-multiply" style={{ width: "max(300px, calc(740 * var(--u)))", marginTop: "max(10px, calc(10 * var(--u)))" }} />
        </div>
        <div className="flex items-stretch border-t" style={{ borderColor: LINE }}>
          <div className="shrink-0 border-r bg-white text-center" style={{ borderColor: LINE, padding: "max(14px, calc(22 * var(--u))) max(16px, calc(46 * var(--u)))", fontSize: fs(18, 13) }}>Trusted By<br /><b style={{ color: BLUE }}>100+</b> Brands</div>
          <div className="min-w-0 flex-1 overflow-hidden bg-white">
            <div className="mq flex h-full w-max items-center">{Array.from({ length: 20 }, (_, k) => <img key={k} src={A(`p${(k % 10) + 1}.png`)} alt="Partner logo" className="shrink-0 object-contain" style={{ width: "max(90px, calc(126 * var(--u)))", height: "max(56px, calc(79 * var(--u)))", marginRight: "max(24px, calc(62 * var(--u)))" }} />)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

const IND = [["Enterprise & Commercial", "From small deployments to large implementations, we've done it all. Our Team of IT experts can assist with planning,"], ["Small & Medium Businesses", "Monthly IT support plans with a predictable budget, proactive monitoring and a help-desk that answers."], ["HealthCare & Medical Practices", "From medical software vendors to desktops and servers — protected against malware, spyware and viruses."], ["Hospitality & Hotels", "Guest Wi-Fi, front-desk systems and point-of-sale networks that stay online through peak season."]];
function Industries() {
  const cell = ([t, d], k) => (
    <motion.div key={t} {...up} transition={{ ...up.transition, delay: k * 0.06 }} className="group border-t border-[#26282d] transition hover:bg-[#111317]" style={{ padding: "max(24px, calc(44 * var(--u)))" }}>
      <span className="grid place-items-center bg-[#1b1d22] transition group-hover:bg-[#0081e7]/20" style={{ width: "max(44px, calc(52 * var(--u)))", height: "max(44px, calc(52 * var(--u)))" }}><img src={A("chip.png")} alt="" className="w-[70%]" /></span>
      <h3 className="mt-8" style={{ fontSize: fs(26.5 * 0.74, 17), marginTop: "max(22px, calc(32 * var(--u)))" }}>{t}</h3>
      <p className="mt-3 leading-[1.5] text-white/85" style={{ fontSize: fs(16 * 0.9, 13), maxWidth: 520 }}>{d}</p>
    </motion.div>
  );
  return (
    <section id="industries" className="dk text-white" style={{ background: DARK }}>
      <div className="box">
        <div className="pad flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between" style={{ paddingTop: "max(50px, calc(70 * var(--u)))", paddingBottom: "max(30px, calc(46 * var(--u)))" }}>
          <motion.h2 {...up} className="disp capitalize" style={{ ...disp(55, 22), maxWidth: "max(300px, calc(900 * var(--u)))" }}>Managed IT and Cybersecurity Services Backed by 25+ Years of Expertise</motion.h2>
          <p className="text-white/80" style={{ fontSize: fs(16, 14), maxWidth: 440 }}>Industry-focused Managed IT and Cybersecurity Services designed for performance, compliance, and long-term growth.</p>
        </div>
        <div className="grid lg:grid-cols-2">
          <div className="lg:border-r lg:border-[#26282d]">{IND.slice(0, 2).map(cell)}</div>
          <div className="relative grid place-items-center border-t border-[#26282d] overflow-hidden" style={{ background: "radial-gradient(circle at 50% 50%, #1b2a3d 0%, #0a0a0c 70%)", minHeight: 320 }}>
            <motion.img initial={{ opacity: 0, rotate: -8, scale: 0.9 }} whileInView={{ opacity: 1, rotate: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.1 }} src={A("ind-shield.png")} alt="Digital shield with a keyhole" className="float" style={{ width: "max(220px, calc(540 * var(--u)))" }} />
          </div>
          <div className="lg:border-r lg:border-[#26282d]">{cell(IND[2], 2)}</div>
          <div>{cell(IND[3], 3)}</div>
        </div>
        <div className="flex justify-center border-t border-[#26282d]" style={{ padding: "max(20px, calc(24 * var(--u))) 0" }}><Dot href="#services">View All</Dot></div>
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
    <section id="about">
      <div className="box">
        <div className="pad" style={{ paddingTop: "max(50px, calc(110 * var(--u)))", paddingBottom: "max(40px, calc(64 * var(--u)))" }}>
          <motion.div {...up} className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center lg:pl-[calc(10*var(--u))]">
            <h2 className="disp" style={{ ...disp(55, 22), maxWidth: "max(300px, calc(1250 * var(--u)))" }}>Vaultline provides Managed IT and Cybersecurity services in the U.S. with expert support and proactive protection.</h2>
            <span className="shrink-0"><Btn>Get Started</Btn></span>
          </motion.div>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[calc(484*var(--u))_1fr_1fr] lg:pl-[calc(10*var(--u))]" style={{ columnGap: u(58), marginTop: "max(28px, calc(46 * var(--u)))" }}>
            <motion.img {...up} src={A("feature.jpg")} alt="IT specialist working behind security overlays" className="w-full object-cover" style={{ aspectRatio: "484/489" }} />
            <motion.div {...up} className="lg:pt-[calc(75*var(--u))]">
              <p className="leading-[1.6] text-[#3d3b39]" style={{ fontSize: fs(18, 15) }}>Vaultline delivers Managed IT and Cybersecurity Services designed to help modern businesses stay secure, productive, and scalable. We provide proactive MSP and MSSP support services that are specifically designed to meet the evolving needs of small to medium-sized businesses. Additionally, our comprehensive IT support solutions include identifying the best technologies, as well as offering day-to-day maintenance and assistance. Backed by extensive experience, our team is fully equipped to deliver reliable and effective IT support.</p>
              <a href="#contact" className="mt-6 inline-flex items-center gap-3 font-semibold" style={{ color: BLUE, fontSize: fs(25.1, 18) }}><svg viewBox="0 0 24 24" width="22" height="22" fill={BLUE}><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1l-2.2 2.23z" /></svg>Contact Us</a>
            </motion.div>
            <motion.p {...up} className="leading-[1.6] text-[#3d3b39] lg:pt-[calc(160*var(--u))]" style={{ fontSize: fs(18, 15) }}>Furthermore, our clients span various industries, including businesses, healthcare practices, and hospitality establishments such as hotels and motels across the United States. In addition to managed IT support and business IT services, we also specialize in cloud security, information security, and IT consulting.</motion.p>
          </div>
        </div>
        <div className="grid grid-cols-3 border-y text-center" style={{ borderColor: LINE }}>
          {[[120, "", "Business"], [590, "", "Happy Client"], [438, "$", "Revenue", "K"]].map(([n, p, l, s], k) => (
            <div key={l} className={k ? "border-l" : ""} style={{ borderColor: LINE, padding: "max(18px, calc(28 * var(--u))) 8px" }}>
              <p style={{ fontSize: fs(50.2 * 0.85, 24) }}><Counter to={n} pre={p} suf={s || ""} /></p>
              <p className="mt-2 font-medium text-[#5a5a5a]" style={{ fontSize: fs(20.1, 13) }}>{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SvcCell({ n, tone, t, d }) {
  const dark = tone === "black", blue = tone === "blue";
  return (
    <motion.article {...up} className="group flex flex-col transition duration-300" style={{ background: dark ? DARK : blue ? BLUE : tone === "grey" ? "#f3f3f3" : "#fff", color: dark || blue ? "#fff" : "#0d0d0d", padding: "max(22px, calc(58 * var(--u)))", minHeight: "max(260px, calc(533 * var(--u)))" }}>
      <span className="corner grid place-items-center disp transition-transform duration-300 group-hover:-translate-y-1" style={{ background: blue ? "#fff" : dark ? "#fff" : BLUE, color: blue ? BLUE : dark ? "#09090b" : "#fff", width: "max(46px, calc(88 * var(--u)))", height: "max(46px, calc(88 * var(--u)))", fontSize: fs(45 * 0.74, 20) }}>{n}</span>
      <h3 className="disp mt-auto pt-10" style={{ fontSize: fs(24 * 0.74, 15) }}>{t}</h3>
      <p className="mt-4 leading-[1.7] opacity-80" style={{ fontSize: fs(16 * 0.9, 13) }}>{d}</p>
      <a href="#contact" className="disp mt-8 inline-flex items-center gap-2" style={{ fontSize: fs(16 * 0.74, 11) }}>Learn More <span className="transition group-hover:translate-x-1">→</span></a>
    </motion.article>
  );
}
function Services() {
  return (
    <section id="services">
      <div className="box">
        <motion.h2 {...up} className="disp pad mx-auto text-center" style={{ ...disp(55, 22), maxWidth: "max(300px, calc(1100 * var(--u)))", paddingTop: "max(70px, calc(270 * var(--u)))", paddingBottom: "max(36px, calc(80 * var(--u)))" }}>Proactive IT, cybersecurity, and cloud solutions for secure, productive businesses.</motion.h2>
        <div className="grid border-t sm:grid-cols-2 lg:grid-cols-3" style={{ borderColor: LINE }}>
          <SvcCell n="1" tone="white" t="Managed IT Services (MSP)" d="Help-desk, patching, monitoring and vendor management handled for you." />
          <SvcCell n="2" tone="grey" t="Managed Security (MSSP)" d="24/7 threat detection, endpoint protection and security awareness training." />
          <div className="gridbg hidden lg:block" />
          <div className="gridbg grid place-items-center p-10 sm:col-span-2 lg:col-span-1"><Btn tone="blue" href="#contact">View All Services</Btn></div>
          <SvcCell n="3" tone="blue" t="Virtualization" d="Consolidate servers and run workloads on resilient, right-sized infrastructure." />
          <SvcCell n="4" tone="black" t="Backup & Disaster Recovery" d="Encrypted backups and tested recovery plans so a bad day stays a short one." />
        </div>
      </div>
    </section>
  );
}

function Checklist() {
  return (
    <section className="pad text-white lg:px-[calc(160*var(--u))]" style={{ background: DARK, paddingTop: "max(56px, calc(90 * var(--u)))", paddingBottom: "max(40px, calc(90 * var(--u)))" }}>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_calc(560*var(--u))]">
        <motion.div {...up}>
          <span className="inline-block rounded-full bg-white text-[#121416]" style={{ fontSize: fs(16, 13), padding: "6px 22px" }}>Industries</span>
          <h2 className="disp mt-5 capitalize" style={{ ...disp(55, 22), maxWidth: "max(300px, calc(880 * var(--u)))" }}>Your Checklist for Choosing the Right IT partner</h2>
          <p className="mt-5 leading-[1.4] text-white/90" style={{ fontSize: fs(16, 14), maxWidth: 900 }}>Not all IT providers deliver the same level of service. Asking the right questions helps you find a partner that improves productivity, strengthens security, and supports your business growth.</p>
          <p className="mt-4 leading-[1.4] text-white/90" style={{ fontSize: fs(16, 14), maxWidth: 900 }}>Download our IT Partner Checklist to learn what to look for, what to avoid, and how to choose a provider that delivers real value and reliable results.</p>
          <div className="mt-8"><Btn tone="white" href="#contact">Get Checklist</Btn></div>
        </motion.div>
        <motion.img initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} src={A("shield.png")} alt="Blue shield with a check mark" className="float mx-auto w-[70%] max-w-[380px] lg:w-full lg:max-w-none" />
      </div>
    </section>
  );
}

function Journey() {
  const ring = <svg aria-hidden viewBox="0 0 200 200" className="pointer-events-none absolute -bottom-[20%] left-[8%] w-[60%] opacity-[0.06]" fill="none" stroke={BLUE} strokeWidth="26"><path d="M100 20a80 80 0 1 0 80 80" /></svg>;
  const text = (t, d, path) => (
    <div className="relative overflow-hidden" style={{ padding: "max(28px, calc(68 * var(--u)))", minHeight: "max(260px, calc(400 * var(--u)))" }}>
      {ring}
      <div className="relative flex h-full flex-col justify-center">
        <svg viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="2.2" style={{ width: "max(42px, calc(46 * var(--u)))", height: "max(42px, calc(46 * var(--u)))" }}><path d={path} strokeLinecap="round" strokeLinejoin="round" /></svg>
        <h3 className="mt-5 font-medium text-[#121212]" style={{ fontSize: fs(28, 20) }}>{t}</h3>
        <p className="mt-5 leading-[1.6] text-[#121212]" style={{ fontSize: fs(18, 15), maxWidth: 520 }}>{d}</p>
      </div>
    </div>
  );
  return (
    <section id="journey">
      <div className="box">
        <motion.h2 {...up} className="disp pad text-center" style={{ ...disp(50, 22), paddingTop: "max(60px, calc(200 * var(--u)))", paddingBottom: "max(30px, calc(60 * var(--u)))" }}>Built on Experience, Driven by Purpose</motion.h2>
        <div className="grid border-t lg:grid-cols-2" style={{ borderColor: LINE }}>
          <motion.div {...up}>{text("Our History", "Founded in 2002 as a small computer repair business, Vaultline grew into a trusted provider of Managed IT and Cybersecurity services, now supporting businesses across the U.S. with reliable, scalable solutions.", "M12 8v5l3 2M3.5 12a8.5 8.5 0 102.5-6M3 3v4h4")}</motion.div>
          <div className="grid place-items-center bg-[#f3f3f3] lg:border-l" style={{ borderColor: LINE, padding: "max(20px, calc(40 * var(--u)))" }}><motion.img {...up} src={A("journey.jpg")} alt="IT team reviewing data on a monitor" className="w-full max-w-[640px] object-cover" style={{ aspectRatio: "1/1", maxWidth: "max(260px, calc(322 * var(--u) * 2))" }} /></div>
          <div className="order-last grid place-items-center border-t bg-[#f3f3f3] lg:order-none" style={{ borderColor: LINE, minHeight: "max(220px, calc(400 * var(--u)))" }}><motion.img initial={{ rotate: -90, opacity: 0 }} whileInView={{ rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} src={A("mark.svg")} alt="Vaultline mark" style={{ width: "max(80px, calc(110 * var(--u)))" }} /></div>
          <motion.div {...up} className="border-t lg:border-l" style={{ borderColor: LINE }}>{text("Our Mission", "Vaultline aims to help businesses grow with secure, reliable IT solutions through proactive support, strong cybersecurity, and scalable technology aligned with long-term goals.", "M6 21V4a1 1 0 011-1h10a1 1 0 011 1v17M3 21h18M10 7h1M13 7h1M10 11h1M13 11h1M10 15h1M13 15h1")}</motion.div>
        </div>
      </div>
    </section>
  );
}

const QUOTES = [["t1.jpg", "Sebastian Moreau", "Operations Lead, Brightline Logistics", "Our ticket backlog disappeared in the first month. The team patches everything overnight and we never notice."], ["t3.jpg", "Alan Brooks", "Founder, Northfield Dental", "They moved our practice to the cloud over a weekend and walked every hygienist through the new setup on Monday."], ["t5.jpg", "Daniel Hartley", "GM, Harbor Point Hotel", "Guest Wi-Fi, front desk and POS — one call fixes all of it. Uptime has been close to perfect since we switched."]];
function Testimonials() {
  const [i, setI] = useState(0);
  return (
    <section>
      <div className="box">
        <div className="pad flex flex-col items-start justify-between gap-5 border-t sm:flex-row sm:items-end" style={{ borderColor: LINE, paddingTop: "max(60px, calc(200 * var(--u)))", paddingBottom: "max(30px, calc(60 * var(--u)))" }}>
          <motion.h2 {...up} className="disp" style={{ ...disp(50, 22), maxWidth: "max(300px, calc(900 * var(--u)))" }}>What clients say after the switch</motion.h2>
          <div className="flex gap-2">{QUOTES.map((_, k) => <button key={k} aria-label={`Show review ${k + 1}`} onClick={() => setI(k)} className="h-[7px] rounded-full transition-all" style={{ width: i === k ? 40 : 8, background: i === k ? BLUE : "#cfd4da" }} />)}</div>
        </div>
        <div className="grid border-t md:grid-cols-3" style={{ borderColor: LINE }}>
          {QUOTES.map(([av, n, r, q], k) => (
            <motion.figure key={n} {...up} onMouseEnter={() => setI(k)} className={`flex flex-col transition duration-300 ${k ? "border-t md:border-l md:border-t-0" : ""}`} style={{ borderColor: LINE, background: i === k ? "#f3f8fe" : "#fff", padding: "max(24px, calc(52 * var(--u)))", minHeight: "max(240px, calc(420 * var(--u)))" }}>
              <span className="disp text-[#0081e7]" style={{ fontSize: fs(70, 44), lineHeight: 0.6 }}>“</span>
              <blockquote className="mt-6 leading-[1.6]" style={{ fontSize: fs(21, 16) }}>{q}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-8"><img src={A(av)} alt={n} className="h-11 w-11 rounded-full object-cover" /><span className="leading-tight"><b className="block font-medium" style={{ fontSize: fs(18, 15) }}>{n}</b><span className="text-[#6b7480]" style={{ fontSize: fs(15, 13) }}>{r}</span></span></figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [sent, setSent] = useState(false);
  return (
    <footer id="contact">
      <div className="box">
        <div className="grid border-t lg:grid-cols-2" style={{ borderColor: LINE }}>
          <div className="pad text-white" style={{ background: BLUE, paddingTop: "max(44px, calc(80 * var(--u)))", paddingBottom: "max(44px, calc(80 * var(--u)))" }}>
            <h2 className="disp" style={disp(50, 22)}>Book a free IT &amp; security assessment</h2>
            <p className="mt-5 leading-[1.5] text-white/90" style={{ fontSize: fs(18, 15), maxWidth: 560 }}>A 30-minute review of your devices, backups and accounts — with a written plan you keep, whether you hire us or not.</p>
            <ul className="mt-8 grid gap-3" style={{ fontSize: fs(18, 15) }}>
              <li><a href="tel:8472003666" className="hover:underline">(847) 200-3666</a></li>
              <li><a href="mailto:hello@vaultline.io" className="hover:underline">hello@vaultline.io</a></li>
              <li>Schaumburg, IL · Remote across the U.S.</li>
            </ul>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="pad grid content-center gap-4 bg-white lg:border-l" style={{ borderColor: LINE, paddingTop: "max(40px, calc(80 * var(--u)))", paddingBottom: "max(40px, calc(80 * var(--u)))" }}>
            {sent ? <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="disp" style={{ ...disp(34, 18), color: BLUE }}>Thanks — we&apos;ll be in touch within one business day.</motion.p> : (<>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required aria-label="Full name" placeholder="Full name" className="border-b border-[#cfd4da] bg-transparent py-3 outline-none transition focus:border-[#0081e7]" style={{ fontSize: fs(18, 15) }} />
                <input required type="email" aria-label="Work email" placeholder="Work email" className="border-b border-[#cfd4da] bg-transparent py-3 outline-none transition focus:border-[#0081e7]" style={{ fontSize: fs(18, 15) }} />
              </div>
              <select aria-label="Company size" defaultValue="" className="border-b border-[#cfd4da] bg-transparent py-3 outline-none focus:border-[#0081e7]" style={{ fontSize: fs(18, 15) }}><option value="" disabled>Company size</option><option>1–10 people</option><option>11–50 people</option><option>51–200 people</option><option>200+ people</option></select>
              <textarea rows={3} aria-label="What do you need help with?" placeholder="What do you need help with?" className="border-b border-[#cfd4da] bg-transparent py-3 outline-none transition focus:border-[#0081e7]" style={{ fontSize: fs(18, 15) }} />
              <button className="mt-2 inline-flex items-center gap-3 justify-self-start text-white transition hover:brightness-110" style={{ background: BLUE, fontSize: fs(20, 15), padding: "max(12px, calc(16 * var(--u))) max(22px, calc(30 * var(--u)))" }}><span className="h-2 w-2 rounded-full bg-white" />Request Assessment</button>
            </>)}
          </form>
        </div>
        <div className="pad grid gap-8 border-t sm:grid-cols-3" style={{ borderColor: LINE, paddingTop: "max(36px, calc(60 * var(--u)))" }}>
          <div><img src={A("logo.svg")} alt="Vaultline" style={{ width: "max(150px, calc(200 * var(--u)))" }} /><p className="mt-4 text-[#5a5f66]" style={{ fontSize: fs(17, 14), maxWidth: 360 }}>Managed IT, cybersecurity and cloud for growing businesses.</p></div>
          <ul className="grid grid-cols-2 gap-y-3" style={{ fontSize: fs(18, 14) }}>{LINKS.map(([l, h]) => <li key={l}><a href={h} className="hover:text-[#0081e7]">{l}</a></li>)}</ul>
          <ul className="grid gap-3" style={{ fontSize: fs(18, 14) }}><li><a href="#top" className="hover:text-[#0081e7]">Privacy Policy</a></li><li><a href="#top" className="hover:text-[#0081e7]">Terms &amp; Conditions</a></li><li><a href="#contact" className="hover:text-[#0081e7]">Get a Quote</a></li></ul>
        </div>
        <p aria-hidden className="select-none overflow-hidden text-center leading-[0.9]" style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: "max(54px, calc(258 * var(--u)))", backgroundImage: "linear-gradient(180deg,#0081e7 0%,rgba(0,129,231,.15) 85%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", marginTop: "max(24px, calc(40 * var(--u)))" }}>VAULTLINE</p>
        <div className="pad flex flex-col-reverse items-start justify-between gap-3 border-t py-6 sm:flex-row sm:items-center" style={{ borderColor: LINE, fontSize: fs(18, 13) }}>
          <p>© 2026 Vaultline. All Rights Reserved.</p>
          <div className="flex gap-3">{["X", "LinkedIn", "Instagram"].map((s) => <a key={s} href="#top" className="border px-3 py-1.5 transition hover:border-[#0081e7] hover:text-[#0081e7]" style={{ borderColor: LINE }}>{s}</a>)}</div>
        </div>
      </div>
    </footer>
  );
}

export default function Vaultline() {
  return (
    <div className="vl">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Nav />
      <Hero />
      <Industries />
      <About />
      <Services />
      <Checklist />
      <Journey />
      <Testimonials />
      <Footer />
    </div>
  );
}
