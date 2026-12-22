"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/instrument-sans/700.css";

// Coded from the "Inciter Sigma" Figma design; all images are taken from the design file.
const A = (f) => `/live/inciter-sigma/${f}`;
const TEAL = "#0E5A52", MINT = "#7FD8B8";
const up = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } };
const W = ({ children, className = "" }) => <div className={`mx-auto w-full max-w-[1920px] px-5 sm:px-10 lg:px-[8.33vw] ${className}`}>{children}</div>;

function Logo({ dark, size = 20 }) {
  return <span className="inline-flex items-center gap-1.5 font-semibold" style={{ fontSize: size, color: dark ? "#111" : "#fff" }}><svg viewBox="0 0 20 28" style={{ height: size * 1.15 }} fill="currentColor"><path d="M14 0 3 11.5 9 13 4 26l12-13-6-1.5z" /></svg>Inciter Sigma</span>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = ["Home", "Services", "Work", "About", "Contact"];
  return (
    <div className="absolute inset-x-0 top-5 z-30 px-4 sm:top-10">
      <nav className="mx-auto flex max-w-[1100px] items-center justify-between rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md sm:px-6">
        <Logo />
        <div className="hidden items-center gap-8 text-[16px] font-medium text-white/90 md:flex">{links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-white">{l}</a>)}</div>
        <a href="#services" className="hidden rounded-xl bg-white px-5 py-2.5 text-[16px] font-bold text-[#111] md:block">Explore Solution</a>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="text-2xl text-white md:hidden">{open ? "✕" : "☰"}</button>
      </nav>
      <AnimatePresence>{open && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto mt-2 grid max-w-[1100px] gap-1 rounded-2xl bg-[#0b2c28]/95 p-3 text-white md:hidden">{links.map((l) => <a key={l} onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`} className="rounded-lg px-3 py-2.5">{l}</a>)}<a href="#services" className="mt-1 rounded-lg bg-white px-3 py-2.5 text-center font-bold text-[#111]">Explore Solution</a></motion.div>}</AnimatePresence>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden" style={{ background: "linear-gradient(115deg,#050f0e 0%,#0d3b35 35%,#2f8f7d 62%,#bfe9dc 85%,#ffffff 100%)" }}>
      <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.18) 1px,transparent 1px)", backgroundSize: "64px 64px", maskImage: "linear-gradient(180deg,#000 30%,transparent 80%)" }} />
      <motion.img src={A("banner.jpg")} alt="Robotic hand holding Earth" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4 }} className="pointer-events-none absolute bottom-[-2%] right-[-30%] h-[40%] w-auto max-w-none mix-blend-screen sm:bottom-auto sm:left-[57.5%] sm:right-auto sm:top-0 sm:h-auto sm:w-[58.7vw]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-white" />
      <Nav />
      <W className="relative z-10 pb-[300px] pt-36 sm:pb-40 sm:pt-[260px] lg:pb-[16vw] lg:pt-[20vw]">
        <motion.h1 {...up} className="h1x max-w-[640px] text-[40px] font-semibold leading-[1.05] text-white sm:text-[56px] lg:max-w-[50vw]">We Build Intelligent Software &amp; AI Automation Systems.</motion.h1>
        <motion.p {...up} className="px mt-6 max-w-[640px] text-[16px] font-medium sm:text-[18px] lg:max-w-[47vw]" style={{ color: "rgba(255,255,255,.88)" }}>We offer tailored services to meet diverse client needs, from mobile app development and full-stack web platforms to cloud transformation, AI-driven products, and connected-device</motion.p>
        <motion.div {...up} className="mt-10 flex flex-wrap gap-4"><a href="#services" className="rounded-full bg-white px-8 py-3.5 text-[18px] text-[#111]">Explore Solution</a><a href="#products" className="rounded-full border border-white/50 px-8 py-3.5 text-[18px] text-white/90 backdrop-blur">View Our Product</a></motion.div>
      </W>
    </section>
  );
}

function Quote() {
  return <W className="py-20 text-center lg:py-28"><motion.p {...up} className="mx-auto max-w-[1400px] text-[24px] leading-[1.3] text-[#3d3d3d] sm:text-[36px] lg:text-[45px]">“ Inciter Sigma is a multidisciplinary team of designers, developers, and AI specialists committed to delivering high-performance software solutions. From custom websites and mobile applications to AI-driven automation and SaaS products, we develop tools that optimize workflows, accelerate growth, and generate sustainable impact. ”</motion.p></W>;
}

const SERV = ["UI/UX Design", "Web Development", "Mobile Development", "DevOps & Automation", "AI & Machine Learning", "Cloud Solutions"];
function Services() {
  const [a, setA] = useState(0);
  return (
    <section id="services" className="overflow-hidden py-12 lg:py-20">
      <div className="mx-auto grid max-w-[1920px] gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,36.5vw)_1fr] lg:pl-[8.33vw] lg:pr-0">
        <ul className="border-b border-black/15">
          {SERV.map((s, i) => (
            <li key={s} className="border-t border-black/15 first:border-t-0">
              <button onClick={() => setA(i)} className="flex w-full items-baseline gap-6 py-6 text-left lg:py-[2.3vw]"><span className="text-[26px] font-bold sm:text-[35px]">{String(i + 1).padStart(2, "0")}/</span><span className="text-[26px] font-medium sm:text-[35px]">{s}</span></button>
              <AnimatePresence>{a === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><div className="pb-7 pl-0 sm:pl-[106px]"><p className="max-w-[520px] text-[18px] text-black/70">We offer tailored services to meet diverse client needs, from mobile app development and full-stack web platforms to cloud transformation, AI-driven products, and connected-device</p><a href="#contact" className="mt-5 inline-block rounded-full border border-black/40 px-6 py-2.5 text-[18px]">Learn More</a></div></motion.div>}</AnimatePresence>
            </li>
          ))}
        </ul>
        <motion.div {...up} className="relative hidden self-start overflow-hidden rounded-l-[28px] bg-[#0a0e16] p-3 shadow-2xl lg:block"><img src={A("dashboard.jpg")} alt="Portfolio dashboard UI" className="w-[61.4vw] max-w-none rounded-[20px]" /></motion.div>
        <div className="-mx-5 overflow-x-auto pl-5 sm:-mx-10 sm:pl-10 lg:hidden"><img src={A("dashboard.jpg")} alt="Portfolio dashboard UI" className="w-[760px] max-w-none rounded-2xl" /></div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className="relative overflow-hidden pt-24 text-white" style={{ background: "radial-gradient(120% 90% at 50% 100%,#7FD8B8 0%,#2d8f7b 35%,#0f4d45 70%,#06211e 100%)" }}>
      <W>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start"><motion.h2 {...up} className="text-[40px] leading-tight sm:text-[56px] lg:text-[70px]">Our SaaS Based Products</motion.h2><motion.p {...up} className="max-w-[580px] text-[18px] text-white/85 lg:text-right">We offer tailored services to meet diverse client needs, from mobile app development and full-stack web platforms to cloud transformation, AI-driven products, and connected-device</motion.p></div>
        <motion.div {...up} className="relative -mx-5 mt-14 overflow-x-auto px-5 sm:mx-auto sm:max-w-[1124px] sm:px-0"><div className="w-[720px] overflow-hidden rounded-t-[22px] border-[8px] border-b-0 border-white/90 shadow-2xl sm:w-full sm:border-[10px] sm:border-b-0"><img src={A("craftui.jpg")} alt="CRAFTUI SaaS dashboard" className="w-full" /></div></motion.div>
      </W>
      <div className="relative border-t border-white/20 bg-[#0d5a50]/40 py-14 backdrop-blur-sm">
        <W className="grid gap-10 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <motion.div key={i} {...up} transition={{ delay: i * 0.1, duration: 0.6 }}>
              <div className="h-[3px] w-full bg-white/30"><motion.div className="h-full bg-white" initial={{ width: "0%" }} whileInView={{ width: i === 0 ? "45%" : "100%" }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.2 + i * 0.2 }} /></div>
              <p className="mt-6 text-[22px] sm:text-[28px]">Lorem ipsum dolor sit amet</p>
              <p className="mt-3 text-[16px] leading-snug text-white/80 sm:text-[20px]">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            </motion.div>
          ))}
        </W>
      </div>
    </section>
  );
}

const MGMT = ["Time Of Management", "Onboarding", "Opportunity Management", "Purchase Order Management", "Expertise Management", "Contact Renewal Management", "Incident Management", "Opportunity Management"];
function Row({ kicker, title, cta, children }) {
  return (
    <div className="grid gap-10 border-t border-white/15 py-16 first:border-t-0 lg:py-[3vw] lg:grid-cols-[minmax(300px,1fr)_minmax(0,1.7fr)] lg:items-center">
      <motion.div {...up}><p className="text-[18px] uppercase text-white/55">{kicker}</p><p className="mt-4 max-w-[420px] text-[26px] leading-snug text-white sm:text-[30px]">{title}</p><a href="#contact" className="mt-8 inline-block rounded-full border border-white/50 px-8 py-4 text-[22px] text-white">{cta}</a></motion.div>
      <motion.div {...up}>{children}</motion.div>
    </div>
  );
}
function Enterprise() {
  const [m, setM] = useState(2);
  return (
    <section id="work" className="bg-black py-20 text-white lg:py-28">
      <W>
        <motion.h2 {...up} className="text-center text-[30px] sm:text-[42px] lg:text-[50px]">Enterprise AI Systems - Built Around Your Business.</motion.h2>
        <div className="mt-14">
          <Row kicker="AI Automation Systems" title="Intelligent workflows that automate repetitive operations." cta="Explore Automation"><div className="-mx-5 overflow-hidden sm:mx-0" style={{ maskImage: "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)" }}><motion.img src={A("tech-stack.jpg")} alt="Tech stack" className="w-[150%] max-w-none sm:w-full" animate={{ x: [0, -18, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} /></div></Row>
          <Row kicker="AI Agents Marketplace" title="1000+ AI Agents to uplevel all your business application" cta="Browse all agent marketplace"><div className="-mx-5 overflow-hidden sm:mx-0" style={{ maskImage: "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)" }}><motion.img src={A("agents.jpg")} alt="AI agents marketplace" className="w-[150%] max-w-none sm:w-full" animate={{ x: [0, 18, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} /></div></Row>
          <Row kicker="Business Initiatives" title="Curated sets of AI agents to power enterprise demands" cta="See All Initiatives">
            <div className="grid gap-4 sm:grid-cols-[300px_1fr] sm:items-center">
              <ul className="flex gap-2 overflow-x-auto pb-2 sm:block sm:space-y-1 sm:overflow-visible">{MGMT.map((x, i) => <li key={i}><button onClick={() => setM(i)} className={`w-max whitespace-nowrap rounded-full px-4 py-2 text-left text-[15px] transition sm:w-full sm:whitespace-normal sm:rounded-none sm:px-3 sm:text-[18px] ${m === i ? "bg-white font-semibold text-black" : i === 0 || i === MGMT.length - 1 ? "text-white/35" : "text-white/80 hover:text-white"}`}>{x}</button></li>)}</ul>
              <AnimatePresence mode="wait"><motion.div key={m} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="overflow-hidden rounded-[18px] bg-white p-5 text-black" style={{ maskImage: "linear-gradient(90deg,#000 70%,transparent)" }}><p className="text-[26px] font-semibold">{MGMT[m]}</p><p className="mt-3 text-[18px] font-semibold">System:</p><div className="mt-3 h-[60px] overflow-hidden sm:h-[80px]"><img src={A("opportunity.jpg")} alt="Connected systems" className="w-[600px] max-w-none sm:w-[790px]" style={{ marginTop: "-38px" }} /></div><p className="mt-3 text-[18px] font-semibold">AI Agents</p><span className="mt-2 inline-block rounded-full bg-[#eee] px-6 py-2.5 text-[18px] font-semibold">Sales</span></motion.div></AnimatePresence>
            </div>
          </Row>
        </div>
      </W>
    </section>
  );
}

const FLOW = [["Data Collection", "We connect with your apps, databases, CRMs, forms, and internal tools to gather structured business data automatically.", "⛁"], ["AI Processing", "Our AI models analyze requests, generate outputs, understand workflows, and automate repetitive decision-making tasks.", "◎"], ["Automation Execution", "Tasks are executed automatically across connected systems — reducing manual effort and increasing operational speed.", "⇆"], ["Insights & Reports", "Get actionable analytics, workflow visibility, and real-time performance insights to make smarter decisions.", "⌁"], ["Continuous Optimization", "We continuously improve workflows, optimize AI models, and fine-tune automation systems for maximum efficiency.", "⟳"], ["Human-In-The-Loop", "Critical decisions remain under your control with approval systems, manual review options, and transparent AI operations.", "☺"]];
function FlowCard({ t, d, ic, side }) {
  return (
    <motion.div {...up} className="relative rounded-[16px] border border-white/50 bg-white/10 p-5 text-white backdrop-blur">
      <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-white/90 text-[#0E5A52]">{ic}</span><p className="text-[20px] font-semibold">{t}</p></div>
      <p className="mt-3 text-[16px] leading-snug text-white/85">{d}</p>
      <span className={`absolute top-1/2 hidden h-4 w-4 -translate-y-1/2 rounded-full border-[3px] border-white bg-[#2f9b84] lg:block ${side === "l" ? "-right-2" : "-left-2"}`} />
    </motion.div>
  );
}
function Flow() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28" style={{ background: "radial-gradient(80% 70% at 50% 50%,#8fe0c4 0%,#3f9f88 40%,#145e54 100%)" }}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)", backgroundSize: "56px 56px" }} />
      <W className="relative">
        <div className="grid items-center gap-6 lg:grid-cols-[20vw_1fr_20vw]">
          <div className="grid gap-6 lg:gap-[5vw]">{FLOW.slice(0, 3).map(([t, d, ic]) => <FlowCard key={t} t={t} d={d} ic={ic} side="l" />)}</div>
          <div className="relative order-first flex h-48 items-center justify-center lg:order-none lg:h-full lg:min-h-[640px]">
            <svg className="absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 400 640" preserveAspectRatio="none" fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="6 6">
              <path d="M0 105 C150 105 120 320 190 320" /><path d="M0 320 H190" /><path d="M0 535 C150 535 120 320 190 320" /><path d="M400 105 C250 105 280 320 210 320" /><path d="M400 320 H210" /><path d="M400 535 C250 535 280 320 210 320" />
            </svg>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} className="relative rounded-[16px] bg-white px-8 py-5 shadow-xl"><Logo dark size={34} /></motion.div>
          </div>
          <div className="grid gap-6 lg:gap-[5vw]">{FLOW.slice(3).map(([t, d, ic]) => <FlowCard key={t} t={t} d={d} ic={ic} side="r" />)}</div>
        </div>
        <motion.div {...up} className="mx-auto mt-16 grid max-w-[1180px] grid-cols-2 gap-4 rounded-[16px] bg-white/20 p-5 backdrop-blur md:grid-cols-4">
          {[["48+", "AI Automation Built"], ["70%", "Average Time Saved"], ["95%", "Process Accuracy"], ["24/7", "Automated Operations"]].map(([n, l]) => <div key={l} className="flex items-center gap-3 text-white"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-white/70">◷</span><div><p className="text-[24px] font-semibold">{n}</p><p className="text-[14px] text-white/80 sm:text-[16px]">{l}</p></div></div>)}
        </motion.div>
      </W>
    </section>
  );
}

function Experts() {
  return (
    <section id="about" className="bg-white pt-20 text-center lg:pt-28">
      <W><motion.h2 {...up} className="text-[38px] leading-tight text-[#111] sm:text-[56px] lg:text-[70px]">Meet the Experts Behind Our Success</motion.h2><motion.p {...up} className="mx-auto mt-4 max-w-[960px] text-[18px] text-black/60 sm:text-[21px]">Our diverse team of engineers, designers, and AI specialists bring deep expertise across modern tech stacks, automation, and SAAS product development.</motion.p></W>
      <motion.img {...up} src={A("people.jpg")} alt="Inciter Sigma team illustration" className="mx-auto mt-10 w-full max-w-[1874px]" />
    </section>
  );
}

const AV = [["av5.jpg", 139, 453, 135], ["av8.jpg", 959, 500, 59], ["av3.jpg", 1755, 521, 78], ["av7.jpg", 1234, 599, 113], ["av1.jpg", 486, 687, 204], ["av2.jpg", 1676, 933, 158], ["av6.jpg", 85, 1025, 177], ["av4.jpg", 1006, 1045, 135]];
function Reviews() {
  return (
    <section className="relative overflow-hidden" style={{ background: "radial-gradient(70% 80% at 50% 45%,#7FD8B8 0%,#2f8f7b 45%,#0d4a42 100%)" }}>
      <svg className="absolute left-1/2 top-[10%] h-[80%] -translate-x-1/2 opacity-10" viewBox="0 0 20 28" fill="white"><path d="M14 0 3 11.5 9 13 4 26l12-13-6-1.5z" /></svg>
      <div className="relative mx-auto hidden max-w-[1920px] lg:block" style={{ aspectRatio: "1920/1230" }}>
        <motion.h2 {...up} className="absolute inset-x-0 top-[9%] text-center text-[70px] text-white">/What People Say.</motion.h2>
        {AV.map(([f, x, y, s], i) => <motion.img key={f} src={A(f)} alt="" className="absolute rounded-full object-cover shadow-xl" style={{ left: `${(x / 1920) * 100}%`, top: `${(y / 1230) * 100}%`, width: `${(s / 1920) * 100}%` }} animate={{ y: [0, i % 2 ? 10 : -10, 0] }} transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }} />)}
        <motion.div {...up} className="absolute rounded-[16px] bg-white/80 p-7 text-center backdrop-blur" style={{ left: "39.6%", top: "52%", width: "21%" }}><p className="text-[17px] leading-snug text-black/80">Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p><p className="mt-4 text-[21px] text-black">~ John Doe</p></motion.div>
      </div>
      <div className="px-5 py-16 text-center lg:hidden"><h2 className="text-[40px] text-white">/What People Say.</h2><div className="mt-8 flex justify-center -space-x-4">{AV.slice(0, 6).map(([f]) => <img key={f} src={A(f)} alt="" className="h-16 w-16 rounded-full border-2 border-white object-cover" />)}</div><div className="mx-auto mt-8 max-w-md rounded-[16px] bg-white/80 p-6"><p className="text-[16px] text-black/80">Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p><p className="mt-3 text-lg">~ John Doe</p></div></div>
    </section>
  );
}

const FAQ = [["How long does a typical project take?", "Most websites ship in 3–5 weeks. Mobile apps and custom AI agent builds usually run 6–12 weeks. We start with a paid 1-week discovery sprint so the timeline is grounded in real scope, not a guess."], ["Do you work with small businesses?", "Yes. Around half of our clients are founders and small teams; we scope projects to fit your stage and budget."], ["Can I customise things later?", "Everything we build is yours, documented and easy to extend, whether by our team or yours."], ["How do you handle data and GDPR?", "We follow privacy-by-design, sign DPAs, host in-region and only process the data a feature needs."], ["Which AI models do you build with?", "OpenAI, Anthropic, Google and open-source models, picked per task for accuracy, cost and privacy."], ["What does ongoing support look like?", "Monthly retainers cover monitoring, updates, model tuning and new features, with a guaranteed response time."], ["Lorem Ipsum has been the industry", "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."], ["Lorem Ipsum has been the industry", "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."]];
function Contact() {
  const [o, setO] = useState(0); const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <W className="grid gap-8 lg:grid-cols-2">
        <motion.form {...up} onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="relative overflow-hidden rounded-[22px] p-8 text-white sm:p-10" style={{ background: "linear-gradient(160deg,#2b9b86,#0f5a50 55%,#0a3d37)" }}>
          <div className="absolute inset-0 opacity-15" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
          <div className="relative"><p className="max-w-[520px] text-[28px] font-semibold leading-tight sm:text-[40px]">Just fill out a form - we&apos;re here to help with your questions!</p>
            {["Full Name*", "Email*", "Phone No.*"].map((l) => <label key={l} className="mt-6 block text-[18px]">{l}<input required className="mt-2 w-full rounded-lg border border-white/50 bg-white/10 px-4 py-3 outline-none focus:border-white" /></label>)}
            <label className="mt-6 block text-[18px]">Message*<textarea rows={4} className="mt-2 w-full rounded-lg border border-white/50 bg-white/10 px-4 py-3 outline-none focus:border-white" /></label>
            <button className="mt-8 rounded-full border border-white px-10 py-3 text-[18px]">{sent ? "Sent ✓" : "Submit"}</button></div>
        </motion.form>
        <motion.div {...up} className="rounded-[22px] bg-[#f4f4f4] p-6 sm:p-8">
          {FAQ.map(([q, a], i) => (
            <div key={i} className="border-b border-black/10 last:border-0">
              <button onClick={() => setO(o === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 py-5 text-left text-[18px] font-medium sm:text-[24px]">{q}<span className="text-2xl">{o === i ? "−" : "+"}</span></button>
              <AnimatePresence>{o === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-5 text-[16px] text-black/65 sm:text-[20px]">{a}</motion.p>}</AnimatePresence>
            </div>
          ))}
        </motion.div>
      </W>
    </section>
  );
}

function Footer() {
  return (
    <footer className="overflow-hidden bg-black text-white">
      <W className="grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div><div className="flex flex-wrap items-center gap-5"><Logo size={30} /><div className="flex gap-3">{["𝕏", "◎", "in"].map((s) => <span key={s} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-sm">{s}</span>)}</div></div><p className="mt-8 text-[20px]">Subscribe to Inciter Sigma</p><form onSubmit={(e) => e.preventDefault()} className="mt-4 flex max-w-[420px] rounded-full border border-white/20 p-1.5"><input placeholder="Enter your Email" className="min-w-0 flex-1 bg-transparent px-4 text-[18px] outline-none" /><button className="rounded-full bg-white px-6 py-2.5 text-[18px] text-black">Sign up</button></form></div>
        <div><p className="text-[24px]">Quick Links</p><ul className="mt-5 space-y-3 text-[20px] text-white/70">{["Home", "Services", "Work", "About", "Contact"].map((l) => <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>)}</ul></div>
        <div><p className="text-[24px]">Resources</p><ul className="mt-5 space-y-3 text-[20px] text-white/70"><li>Help Center</li><li>FAQs</li><li>Terms of Service</li><li>Privacy Policy</li></ul></div>
        <div><p className="text-[24px]">Contact Info</p><ul className="mt-5 space-y-3 text-[20px] text-white/70"><li>27 Division St, New York, NY 10002, USA</li><li>+123 324 2653</li><li>username@mail.com</li></ul></div>
      </W>
      <W className="flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-[16px] text-white/60 sm:text-[21px]"><span>Terms &amp; Condition</span><span>©2026 Inciter Sigma. All Rights Reserved.</span></W>
      <p className="select-none whitespace-nowrap text-center text-[17vw] font-bold leading-[0.8] text-transparent" style={{ backgroundImage: "linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 75%)", WebkitBackgroundClip: "text", backgroundClip: "text" }}>INCITER SIGMA</p>
    </footer>
  );
}

export default function InciterSigma() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#111]" style={{ fontFamily: '"Instrument Sans", system-ui, sans-serif' }}>
      <style>{`@media (min-width:1024px){.h1x{font-size:clamp(52px,4.17vw,80px)}.px{font-size:clamp(16px,1.15vw,22px)}}`}</style><Hero /><Quote /><Services /><Products /><Enterprise /><Flow /><Experts /><Reviews /><Contact /><Footer />
    </div>
  );
}
