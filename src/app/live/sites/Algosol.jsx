"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/barlow-condensed/300.css";
import "@fontsource/barlow-condensed/400.css";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/anton/400.css";
import "@fontsource-variable/plus-jakarta-sans";

const u = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
const C = { font: '"Barlow Condensed", sans-serif', ink: "#1d1d1f", mute: "#6b6b70" };
const up = { initial: { opacity: 0, y: 26 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } };
const H2 = ({ children, className = "" }) => <h2 className={`text-[38px] font-light uppercase leading-[1.05] tracking-tight sm:text-[52px] ${className}`} style={{ fontFamily: C.font }}>{children}</h2>;
const OFFICE = ["1517048676732-d65bc937f952", "1606836591695-4d58a73eba1e", "1573164574572-cb89e39749b4"];
const TEAM = [["Meicca Dena", "Chief Creative Officer", "1573497019940-1c28c88b4f3e"], ["Jonathan Leon", "Chief Talent Officer", "1600878459138-e1123b37cb30"], ["Dean Johaness", "Chief Marketing Officer", "1585240975858-7264fd020798"]];

function Blobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f2f2f2]">
      <motion.div className="absolute -left-40 top-[10%] h-[620px] w-[620px] rounded-full opacity-60 blur-[120px]" style={{ background: "#ffc9a8" }} animate={{ x: [0, 80, 0], y: [0, 60, 0] }} transition={{ duration: 18, repeat: Infinity }} />
      <motion.div className="absolute right-[-10%] top-[5%] h-[560px] w-[560px] rounded-full opacity-60 blur-[120px]" style={{ background: "#e7c3f2" }} animate={{ x: [0, -60, 0], y: [0, 90, 0] }} transition={{ duration: 22, repeat: Infinity }} />
      <motion.div className="absolute bottom-[-10%] left-[30%] h-[640px] w-[640px] rounded-full opacity-60 blur-[130px]" style={{ background: "#9fdbe8" }} animate={{ x: [0, 70, 0], y: [0, -50, 0] }} transition={{ duration: 20, repeat: Infinity }} />
    </div>
  );
}

function Logo() {
  return <a href="#top" className="text-[26px] font-medium tracking-wide" style={{ fontFamily: C.font }}>ALGO<span className="relative">S<span className="absolute -top-1 left-0 right-0 h-px bg-current" /></span>OL<sup className="ml-0.5 text-[10px]">®</sup></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const nav = ["Home", "About Us", "Services", "FAQ"];
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[#f2f2f2]/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-10"><Logo /><nav className="hidden gap-8 text-[15px] uppercase tracking-wide md:flex" style={{ fontFamily: C.font }}>{nav.map((n) => <a key={n} href={`#${n.split(" ")[0].toLowerCase()}`} className="hover:opacity-60">{n}</a>)}</nav></div>
        <a href="#contact" className="hidden text-[15px] uppercase tracking-wide underline underline-offset-4 md:block" style={{ fontFamily: C.font }}>Book a meeting</a>
        <button onClick={() => setOpen(!open)} aria-label="Menu" className="text-2xl md:hidden">{open ? "✕" : "☰"}</button>
      </div>
      <AnimatePresence>{open && <motion.nav initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden md:hidden"><div className="grid gap-1 px-5 pb-4 text-xl uppercase" style={{ fontFamily: C.font }}>{[...nav, "Book a meeting"].map((n) => <a key={n} onClick={() => setOpen(false)} href="#services" className="py-2">{n}</a>)}</div></motion.nav>}</AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative mx-auto max-w-[1320px] overflow-hidden px-5 pb-10 pt-14 sm:px-8">
      <div className="flex flex-col gap-1 text-[22px] font-light sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:text-[34px]" style={{ fontFamily: C.font }}><motion.span {...up}>Unleash the Power of</motion.span><motion.span {...up} className="font-medium uppercase">AI Automation</motion.span></div>
      <motion.h1 initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="mt-2 text-center text-[26vw] sm:-mt-1 leading-[0.82] text-[#1d1d1f] md:text-[19vw] xl:text-[270px]" style={{ fontFamily: "Anton, sans-serif" }}>TECH</motion.h1>
      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <motion.div {...up}>
          <p className="max-w-sm text-[15px] leading-relaxed text-[#46464b]">Unleash the true potential of your business through our advanced AI-driven solutions. Streamline workflows, optimise decision-making and enhance customer experiences like never before.</p>
          <a href="#contact" className="mt-6 inline-block border-b-2 border-black pb-1 text-xl uppercase tracking-wide" style={{ fontFamily: C.font }}>Get started now!</a>
        </motion.div>
        <motion.a {...up} href="#about" className="flex flex-col items-start gap-3 md:items-end"><span className="text-sm">Discover more about us!</span><motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="grid h-14 w-14 place-items-center bg-[#1d1d1f] text-white">↓</motion.span></motion.a>
      </div>
      <div className="pointer-events-none mt-6 overflow-hidden"><motion.p className="whitespace-nowrap text-[18vw] font-medium leading-none text-white/80 md:text-[12vw]" style={{ fontFamily: C.font }} animate={{ x: ["0%", "-50%"] }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }}>AI AUTOMATION · AI AUTOMATION · AI AUTOMATION · AI AUTOMATION ·</motion.p></div>
    </section>
  );
}

function Logos() {
  const L = ["Reed Elsevier", "VUORI", "VERSED", "Matrixian", "MANSCAPED", "klippa", "Brightline", "Northwind"];
  return (
    <section className="bg-white py-10">
      <p className="text-center text-2xl uppercase" style={{ fontFamily: C.font }}>Collaborating for success</p>
      <p className="mt-1 text-center text-sm text-[#6b6b70]">Powering progress through strategic partnerships</p>
      <div className="mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"><motion.div className="flex w-max gap-16 text-[28px] font-semibold text-[#8a8a90]" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 26, repeat: Infinity, ease: "linear" }}>{[...L, ...L].map((l, i) => <span key={i} style={{ fontFamily: i % 2 ? C.font : "Georgia, serif" }}>{l}</span>)}</motion.div></div>
    </section>
  );
}

function Count({ to }) {
  const [n, setN] = useState(0);
  return <motion.span onViewportEnter={() => { let s = 0; const t = setInterval(() => { s += Math.ceil(to / 30); if (s >= to) { s = to; clearInterval(t); } setN(s); }, 30); }} viewport={{ once: true }}>{n}%</motion.span>;
}
function Impact() {
  const S = [[20, "Reduction in operational costs", "Substantial savings as AI-driven automation optimises resources and minimises waste."], [51, "Customer satisfaction", "Personalised interactions and solutions that lift satisfaction and loyalty."], [44, "Rise in revenue generation", "New revenue streams unlocked with data-driven insight and predictive analytics."]];
  return (
    <section id="about" className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8">
      <div className="grid gap-10 lg:grid-cols-3">
        <motion.div {...up} className="lg:col-span-2"><H2>Elevate your business with AI automation&apos;s proven impact</H2><p className="mt-5 max-w-2xl text-[15px] text-[#46464b]">Join the league of forward-thinking businesses that have transformed with our AI automation. Our commitment to innovation delivers results that speak for themselves.</p></motion.div>
        <motion.div {...up}><p className="text-[96px] font-bold leading-none text-black/25" style={{ fontFamily: C.font }}><Count to={96} /></p><p className="text-2xl uppercase" style={{ fontFamily: C.font }}>Increase in efficiency</p><p className="mt-2 text-sm text-[#6b6b70]">Say goodbye to manual, time-consuming tasks and focus on strategic work.</p></motion.div>
      </div>
      <div className="mt-14 grid gap-10 sm:grid-cols-3">
        {S.map(([n, t, d], i) => <motion.div key={t} {...up} transition={{ delay: i * 0.08, duration: 0.6 }}><p className="text-[96px] font-bold leading-none text-black/25" style={{ fontFamily: C.font }}><Count to={n} /></p><p className="text-2xl uppercase" style={{ fontFamily: C.font }}>{t}</p><p className="mt-2 text-sm text-[#6b6b70]">{d}</p></motion.div>)}
      </div>
    </section>
  );
}

const SERV = [["Smart process enhancements", "We map your workflows and automate the repetitive steps so teams spend time on decisions, not data entry."], ["Insightful data mastery", "Dashboards and models that turn scattered data into clear, actionable answers for every department."], ["Tailored customer journeys", "AI-personalised onboarding, support and offers that adapt to each customer in real time."], ["Future-proof decisions", "Forecasting and scenario planning that keeps your strategy ahead of the market."]];
function Services() {
  const [a, setA] = useState(1);
  return (
    <section id="services" className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
      <motion.div {...up}><H2>Our expert AI automation services</H2><p className="mt-4 max-w-2xl text-[15px] text-[#46464b]">Discover the pinnacle of efficiency through our expert services. Our professionals craft tailored solutions that integrate cutting-edge AI with how you already work.</p></motion.div>
      <ul className="mt-10 border-t border-black/15">
        {SERV.map(([t, d], i) => (
          <li key={t} onMouseEnter={() => setA(i)} onClick={() => setA(i)} className="relative cursor-pointer border-b border-black/15 py-6">
            <div className="flex items-center justify-between gap-4"><span className={`uppercase transition-all ${a === i ? "text-[30px] font-medium text-[#1d1d1f] sm:text-[40px]" : "text-[24px] text-black/35 sm:text-[30px]"}`} style={{ fontFamily: C.font }}>{t}</span><span className={`grid h-11 w-11 shrink-0 place-items-center transition ${a === i ? "bg-[#1d1d1f] text-white" : "text-black/40"}`}>↗</span></div>
            <AnimatePresence>{a === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><div className="flex flex-col gap-4 pt-4 sm:flex-row sm:items-center"><p className="max-w-lg text-[15px] text-[#46464b]">{d}</p><img src={u(OFFICE[i % 3], 500)} alt="" className="h-28 w-48 rounded-[18px] object-cover shadow-lg sm:ml-auto" /></div></motion.div>}</AnimatePresence>
          </li>
        ))}
      </ul>
    </section>
  );
}

const AWARDS = [["Most innovative agency of the year"], ["Social media agency of the year"], ["Company of the year | advertising & PR"], ["Global content marketing agency of the year"]];
function Awards() {
  return (
    <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-center">
        {AWARDS.map(([t], i) => (
          <motion.div key={t} {...up} transition={{ delay: i * 0.07, duration: 0.6 }} whileHover={{ y: -8 }} className={`flex flex-col justify-between rounded-[6px] border p-6 ${i === 1 ? "min-h-[320px] border-white bg-white shadow-xl" : "min-h-[260px] border-black/20 bg-white/20 backdrop-blur"}`}>
            <p className="text-right text-xs text-[#6b6b70]">18 June 2024</p>
            <div><p className={`uppercase ${i === 1 ? "text-[26px]" : "text-[20px]"}`} style={{ fontFamily: C.font }}>{t}</p><p className="mt-4 text-[13px] uppercase text-[#6b6b70]">Global Digital Excellence Awards</p><p className="mt-3 text-black/40">〰〰</p><p className="mt-3 text-[13px] uppercase text-[#6b6b70]">United States</p></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const FEAT = [["Advanced machine learning algorithms", "Experience the frontier of innovation with our machine learning suite. These models sit at the heart of modern data analysis, extracting meaningful insight, improving predictive accuracy and driving automation."], ["Customisable automation workflows", "Drag-and-drop workflow builders that fit your exact process, with approvals, branching and alerts built in."], ["Real-time data analytics dashboard", "Live KPIs across sales, ops and support, refreshed by the minute and shareable with one link."], ["Seamless integration with existing systems", "Connectors for your CRM, ERP and help desk, so automation runs where your team already works."]];
function Features() {
  const [a, setA] = useState(0);
  return (
    <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
      <motion.div {...up}><H2>Discover the key features of our AI automation services</H2><p className="mt-4 max-w-3xl text-[15px] text-[#46464b]">Groundbreaking automation that streamlines tasks, provides actionable insight from data and delivers personalised customer experiences, securely and at scale.</p></motion.div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_380px] lg:items-center">
        <AnimatePresence mode="wait"><motion.div key={a} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="order-2 rounded-[18px] bg-white p-7 text-center shadow-lg lg:order-1 lg:ml-auto lg:max-w-sm"><p className="text-[16px] leading-relaxed text-[#46464b]">{FEAT[a][1]}</p></motion.div></AnimatePresence>
        <div className="order-1 grid gap-3 lg:order-2">{FEAT.map(([t], i) => <button key={t} onClick={() => setA(i)} className={`rounded-[18px] border px-6 py-5 text-center text-[22px] uppercase leading-tight transition ${a === i ? "border-white bg-white text-[#1d1d1f] shadow-md" : "border-black/20 text-black/45 hover:text-black"}`} style={{ fontFamily: C.font }}>{t}</button>)}</div>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
      <motion.div {...up} className="border-b border-black/15 pb-6"><H2>Empowering businesses through innovation</H2></motion.div>
      <motion.div {...up} className="mt-10 ml-auto max-w-2xl"><p className="text-[40px] font-medium uppercase leading-[1.05] sm:text-[52px]" style={{ fontFamily: C.font }}>At Algosol, we&apos;re on a mission to drive business growth through</p><p className="mt-6 text-[22px] leading-snug text-[#46464b] sm:text-[26px]" style={{ fontFamily: C.font }}>cutting-edge AI automation. With a team of AI experts and a proven track record, we&apos;re here to transform the way you operate.</p></motion.div>
    </section>
  );
}

function CTA() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 md:items-center">
        <motion.div {...up}><H2>Supercharge your business with AI automation!</H2><p className="mt-5 text-[15px] uppercase tracking-wide text-[#46464b]">Unlock efficiency, insights and growth today.</p><a href="#contact" className="mt-6 inline-block bg-[#dcdcde] px-7 py-3 text-lg uppercase hover:bg-[#1d1d1f] hover:text-white" style={{ fontFamily: C.font }}>Get started</a></motion.div>
        <motion.div {...up} className="grid grid-cols-2 gap-3"><img src={u(OFFICE[0], 600)} alt="Team planning" className="h-56 w-full rounded-[18px] object-cover" /><img src={u(OFFICE[2], 600)} alt="Engineer at screen" className="mt-10 h-56 w-full rounded-[18px] object-cover" /></motion.div>
      </div>
    </section>
  );
}

const REV = [["Kashan Bhatti", "Owner", "We automated invoice matching in three weeks. Month-end close went from five days to one."], ["Abdul Rehman", "Co-owner", "The dashboard is the first thing our ops team opens every morning. Clear, fast and accurate."], ["Hammad Siddiqui", "CTO", "They integrated with our legacy ERP without a single outage. Rare to see that done so cleanly."]];
function Reviews() {
  const [i, setI] = useState(1);
  return (
    <section className="mx-auto max-w-[1320px] px-5 py-20 text-center sm:px-8">
      <motion.div {...up}><H2>What people are saying</H2><p className="mt-2 text-[17px] uppercase tracking-wide text-[#6b6b70]" style={{ fontFamily: C.font }}>Testimonials from our satisfied customers</p></motion.div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {REV.map(([n, r, t], k) => (
          <motion.button key={n} onClick={() => setI(k)} animate={{ scale: i === k ? 1 : 0.95, opacity: i === k ? 1 : 0.55 }} className="rounded-[18px] bg-white p-6 text-left shadow-sm">
            <p className="text-[15px] leading-relaxed text-[#46464b]">{t}</p>
            <div className="mt-5 flex items-end justify-between"><div><p className="text-sm font-semibold uppercase">{n}</p><p className="text-xs text-[#6b6b70]">{r}</p></div><span className="text-4xl leading-none">❞</span></div>
          </motion.button>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-2">{REV.map((_, k) => <button key={k} aria-label={`Review ${k + 1}`} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${i === k ? "w-6 bg-black" : "w-2 bg-black/25"}`} />)}</div>
    </section>
  );
}

function Different() {
  return (
    <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
      <motion.div {...up}><H2>There are so many AI agencies out there</H2><p className="mt-2 text-sm text-[#6b6b70]">So, we bet you&apos;re wondering what makes us different…</p></motion.div>
      <div className="mt-10 grid gap-4 md:grid-cols-[1.4fr_1fr_1fr]">
        <motion.div {...up} className="relative h-80 overflow-hidden rounded-[18px]"><img src={u(OFFICE[1], 900)} alt="Client workshop" className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" /><div className="absolute bottom-6 left-6 max-w-xs text-white"><p className="text-xl uppercase" style={{ fontFamily: C.font }}>⌂ Fintech client</p><p className="mt-2 text-sm">“Automation finally made our money work for us, not the other way round.”</p><p className="mt-2 text-xs opacity-70">Jessica, client since 2022</p></div></motion.div>
        {[["2–6 wks", "Typical time from kickoff to first automation live in production."], ["0 lock-in", "You own every model, workflow and line of code we build for you."]].map(([n, d], i) => <motion.div key={n} {...up} transition={{ delay: 0.1 * (i + 1), duration: 0.6 }} className="flex flex-col justify-end rounded-[18px] bg-white/60 p-6 backdrop-blur"><p className="text-6xl font-bold" style={{ fontFamily: C.font }}>{n}</p><p className="mt-3 text-sm text-[#46464b]">{d}</p></motion.div>)}
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
      <motion.div {...up}><H2>Meet our best team</H2><p className="mt-3 max-w-2xl text-sm text-[#6b6b70]">Engineers, designers and strategists who have shipped automation for finance, retail and healthcare teams worldwide.</p></motion.div>
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {TEAM.map(([n, r, id], i) => <motion.div key={n} {...up} transition={{ delay: i * 0.08, duration: 0.6 }} className="group rounded-[16px] bg-white p-3 text-center shadow-sm"><div className="aspect-square overflow-hidden rounded-[12px]"><img src={u(id, 500)} alt={n} className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" /></div><p className="mt-4 text-xl font-semibold" style={{ fontFamily: C.font }}>{n}</p><p className="pb-2 text-sm text-[#6b6b70]">{r}</p></motion.div>)}
      </div>
    </section>
  );
}

function Contact() {
  const [s, setS] = useState(0); const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
      <div className="grid gap-8 rounded-[18px] bg-white/70 p-3 backdrop-blur md:grid-cols-[400px_1fr]">
        <motion.div {...up} className="relative overflow-hidden rounded-[14px] bg-[#1d1d1f] p-8 text-white">
          <p className="text-3xl" style={{ fontFamily: C.font }}>Contact Information</p><p className="mt-1 text-sm text-white/60">Say something to start a live chat!</p>
          <ul className="mt-10 space-y-6 text-sm"><li>☎ +1 012 3456 789</li><li>✉ hello@algosol.ai</li><li>⌖ 132 Dartmouth Street, Boston, Massachusetts 02156</li></ul>
          <div className="absolute -bottom-16 -right-16 h-44 w-44 rounded-full bg-white/10" /><div className="absolute bottom-16 right-16 h-20 w-20 rounded-full bg-white/10" />
        </motion.div>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-6 p-4 sm:grid-cols-2 sm:p-6">
          {["First Name", "Last Name", "Email", "Phone Number"].map((l) => <label key={l} className="text-xs text-[#6b6b70]">{l}<input required={l !== "Phone Number"} className="mt-2 w-full border-b border-black/30 bg-transparent py-2 text-[15px] text-black outline-none focus:border-black" /></label>)}
          <div className="sm:col-span-2"><p className="text-sm font-semibold">Select subject?</p><div className="mt-3 flex flex-wrap gap-4">{["General inquiry", "Automation project", "Partnership", "Careers"].map((t, i) => <button type="button" key={t} onClick={() => setS(i)} className="flex items-center gap-2 text-sm"><span className={`grid h-4 w-4 place-items-center rounded-full ${s === i ? "bg-black" : "bg-black/15"}`}>{s === i && <span className="text-[9px] text-white">✓</span>}</span>{t}</button>)}</div></div>
          <label className="text-xs text-[#6b6b70] sm:col-span-2">Message<input placeholder="Write your message.." className="mt-2 w-full border-b border-black/30 bg-transparent py-2 text-[15px] text-black outline-none focus:border-black" /></label>
          <button className="justify-self-end bg-[#1d1d1f] px-10 py-3 text-lg uppercase text-white sm:col-span-2" style={{ fontFamily: C.font }}>{sent ? "Sent ✓" : "Send"}</button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto max-w-[1320px] px-5 pb-8 sm:px-8">
      <div className="grid gap-8 border-t border-black/15 pt-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div><Logo /><p className="mt-4 max-w-sm text-sm text-[#6b6b70]">Futuristic, dynamic AI automation for teams who want to move faster, with gradients from vibrant blues to deep purples to match.</p></div>
        <div><p className="text-lg uppercase" style={{ fontFamily: C.font }}>Quick links</p><ul className="mt-3 space-y-1.5 text-sm text-[#46464b]">{["Home", "About us", "Services", "FAQ", "Contact us"].map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul></div>
        <div><p className="text-lg uppercase" style={{ fontFamily: C.font }}>Contact</p><p className="mt-3 text-sm text-[#46464b]">hello@algosol.ai<br />(123) 456 - 7890</p><div className="mt-4 flex gap-2">{["in", "▶", "𝕏"].map((s) => <span key={s} className="grid h-8 w-8 place-items-center rounded bg-[#1d1d1f] text-xs text-white">{s}</span>)}</div></div>
      </div>
      <div className="mt-8 flex flex-wrap justify-between gap-2 border-t border-black/15 pt-5 text-xs text-[#6b6b70]"><span>© 2026 ALGOSOL. All rights reserved.</span><span>Privacy Policy | Terms of Service</span></div>
    </footer>
  );
}

export default function Algosol() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-[#1d1d1f]" style={{ fontFamily: '"Plus Jakarta Sans Variable", system-ui, sans-serif' }}>
      <Blobs /><Header /><Hero /><Logos /><Impact /><Services /><Awards /><Features /><Mission /><CTA /><Reviews /><Different /><Team /><Contact /><Footer />
    </div>
  );
}
