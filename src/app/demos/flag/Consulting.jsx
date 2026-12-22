"use client";
import { useState } from "react";
import "@fontsource-variable/archivo";
import "@fontsource/geist-mono/400.css";
import { motion, AnimatePresence } from "framer-motion";
import { Scene3D } from "../three";
import { Pro, Logos, Sec, Heading, Services, Steps, Team, Bento, Reviews, Faq, Contact, Btn, useT } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#DCDCE0", paper: "#F3F3F5", ink: "#121214", mute: "#6E6E76", soft: "#E8E8EC", line: "rgba(18,18,20,.12)",
  a: "#FF4D1A", a2: "#FF8A3D", dark: "#121214", hf: '"Archivo Variable", system-ui, sans-serif', hw: 800, ls: "-0.03em", lh: 0.92,
  bf: '"Archivo Variable", system-ui, sans-serif', r: 6, pill: false, navDark: true, star: "✦",
  panel: "radial-gradient(ellipse at 90% 110%, rgba(255,77,26,.45), transparent 55%), #121214",
};
const mono = { fontFamily: '"Geist Mono", ui-monospace, monospace' };
const CASES = [
  { c: "Regional grocery chain, 41 stores", p: "Ops", r: "−18%", m: "food waste in 9 months", d: "Rebuilt ordering around store-level sales data instead of a central forecast. Store managers got their own dashboard and the authority to change orders." },
  { c: "Specialty manufacturer, $220M", p: "Pricing", r: "+3.4 pts", m: "gross margin in one year", d: "Found 1,900 SKUs sold below cost to their ten biggest customers. Repriced half, retired the rest, lost one account." },
  { c: "Home-care provider, 2,600 staff", p: "People", r: "−31%", m: "caregiver turnover", d: "Scheduling was the problem, not pay. We moved to fixed routes and a two-week rota published in advance." },
  { c: "Industrial distributor, 9 warehouses", p: "Ops", r: "−2.1 days", m: "order-to-ship time", d: "Moved pick paths to velocity slotting and killed a nightly batch job that held orders until 2 am." },
];

function WireHero() {
  const T = useT();
  return (
    <section id="top" className="relative h-[100svh] min-h-[720px] overflow-hidden">
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: `linear-gradient(${T.line} 1px, transparent 1px), linear-gradient(90deg, ${T.line} 1px, transparent 1px)`, backgroundSize: "calc(100%/6) calc(100%/5)" }} />
      <div className="absolute right-0 top-0 h-full w-1/2" style={{ background: "linear-gradient(90deg, transparent, #E9E6F7)" }} />
      <Scene3D kind="wire" colors={["#FF4D1A", "#FF8A3D"]} intensity={1.1} className="absolute -left-[10%] top-[2%] h-[78%] w-[70%] sm:-left-[4%] sm:w-[55%]" />
      <div className="relative grid h-full px-4 pt-24 sm:px-8 lg:grid-cols-2 lg:px-12">
        <div />
        <div className="self-center pb-40">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }} className="text-[36px] font-medium uppercase leading-[1.05] tracking-[0.03em] sm:text-[52px]">Operators who<br />fix the boring parts</motion.h1>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed" style={{ color: T.mute }}>A consulting firm of 22 former COOs, plant managers and CFOs. We work inside mid-sized companies for 3 to 9 months and leave when the numbers have moved.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Btn href="#work">See results</Btn><Btn href="#how" solid={false}>Our fee model</Btn></div>
        </div>
      </div>
      <motion.p initial={{ y: "40%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} transition={{ duration: 1.2, ease, delay: 0.2 }} className="pointer-events-none absolute inset-x-0 bottom-[-0.12em] px-3 text-[17.5vw] font-black uppercase leading-[0.8] tracking-[-0.04em] sm:px-8">Northstar<span className="align-top text-[2vw]">™</span></motion.p>
    </section>
  );
}
function Cases() {
  const T = useT(); const [open, setOpen] = useState(0);
  return (
    <Sec id="work">
      <div className="flex flex-wrap items-end justify-between gap-4"><Heading center={false} a="Recent work," b="in numbers" /><p className="text-[12px]" style={{ ...mono, color: T.mute }}>CLIENTS NAMED WITH PERMISSION ONLY</p></div>
      <div className="mt-12 border-t" style={{ borderColor: T.ink }}>{CASES.map((x, i) => (
        <div key={x.c} className="border-b" style={{ borderColor: T.ink }}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="grid w-full grid-cols-[48px_1fr_auto] items-center gap-4 py-6 text-left sm:grid-cols-[80px_1fr_160px_auto]">
            <span className="text-[13px]" style={{ ...mono, color: T.mute }}>0{i + 1}</span><span className="text-[20px] font-medium sm:text-[30px]">{x.c}</span><span className="hidden text-[13px] sm:block" style={mono}>{x.p}</span>
            <span className="text-[30px] font-black tracking-tight sm:text-[52px]" style={{ color: open === i ? T.a : T.ink }}>{x.r}</span>
          </button>
          <AnimatePresence initial={false}>{open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden"><div className="grid gap-4 pb-8 sm:grid-cols-[80px_1fr_1fr]"><span /><p className="max-w-lg text-[17px] leading-relaxed">{x.d}</p><p className="text-[15px]" style={{ color: T.mute }}>Result: {x.r} {x.m}.</p></div></motion.div>}</AnimatePresence>
        </div>))}</div>
    </Sec>
  );
}
function FeeCalc() {
  const T = useT(); const [rev, setRev] = useState(150); const [moved, setMoved] = useState(true);
  const diag = 60, monthly = Math.round(Math.min(95, 35 + rev * 0.18)), months = 6, success = Math.round(monthly * months * 0.8);
  const total = diag + monthly * months + (moved ? success : 0);
  return (
    <section id="how" className="px-2 py-2 sm:px-3">
      <div className="relative grid gap-10 overflow-hidden px-5 py-20 text-[#F3F3F5] sm:px-12 lg:grid-cols-2" style={{ background: T.panel, borderRadius: 16 }}>
        <Scene3D kind="wire" colors={["#3A3A44", "#55555F"]} intensity={0.7} className="pointer-events-none absolute -right-[15%] top-[-10%] h-[130%] w-[60%] opacity-60" />
        <div className="relative"><Heading light center={false} a="Half our fee" b="depends on the result" sub="Diagnose for a fixed fee. Fix for a capped monthly fee. The rest is paid only if the agreed number moves." />
          <label className="mt-10 block text-[14px]" style={mono}>Your annual revenue: ${rev}M<input type="range" min={30} max={400} step={10} value={rev} onChange={(e) => setRev(+e.target.value)} className="mt-3 w-full accent-[#FF4D1A]" /></label>
          <label className="mt-6 flex cursor-pointer items-center gap-3 text-[15px]"><input type="checkbox" checked={moved} onChange={(e) => setMoved(e.target.checked)} className="h-5 w-5 accent-[#FF4D1A]" />The number moved six months after we left</label>
        </div>
        <div className="relative grid content-end gap-2">{[["Diagnose · 4 weeks", `$${diag}K`, "fixed"], [`Fix · ${months} months`, `$${monthly}K / mo`, "capped"], ["Success fee", moved ? `$${success}K` : "$0", moved ? "earned" : "not owed"]].map(([a, b, c], i) => (
          <div key={a} className="flex items-center justify-between p-5" style={{ background: i === 2 && moved ? T.a : "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", borderRadius: 10 }}><span><span className="block text-[13px] opacity-70" style={mono}>{a}</span><span className="text-[12px] opacity-60">{c}</span></span><span className="text-[28px] font-black">{b}</span></div>))}
          <p className="mt-4 text-right"><span className="text-[13px] opacity-70" style={mono}>Illustrative total</span><br /><span className="text-[56px] font-black tracking-tight">${total.toLocaleString()}K</span></p>
        </div>
      </div>
    </section>
  );
}

export default function Consulting({ site }) {
  return (
    <Pro theme={T} site={site} logo={<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8Z" fill="#121214" /></svg>} brand="NORTHSTAR" nav={[["Work", "#work"], ["Fees", "#how"], ["Partners", "#team"], ["Notes", "#notes"]]} cta="Talk to us">
      <WireHero />
      <Logos label="Clients named with permission" items={["Halvorsen Foods", "Rexmark", "Kindred Care", "Bayline Supply", "Ortega Packaging"]} />
      <Cases />
      <FeeCalc />
      <Services v="light" h={{ a: "Three things", b: "we fix", sub: "We turn down anything else. Narrow is how we stay good." }} items={[
        { t: "Operations", d: "Waste, throughput, scheduling, warehouse flow. Most of our work.", p: "Owen Brady" },
        { t: "Pricing", d: "Margin by SKU and customer. Usually the fastest money on the table.", p: "Amara Nwosu" },
        { t: "People", d: "Turnover, rotas, frontline management. Scheduling before salaries.", p: "Felix Moreau" },
      ]} />
      <Steps h={{ a: "On the floor,", b: "not in the boardroom" }} items={[["Week 1–4", "Diagnose", "On the floor with your shift leads. A written diagnosis and one number we'll be judged on."], ["Month 2–9", "Fix", "A partner and two operators inside your team, three days a week."], ["Handover", "Teach", "Your people run the new way for a month while we watch."], ["+6 months", "Check", "We measure the number again. That's when the second half of the fee is due."]]} />
      <Team h={{ a: "Partners who've", b: "run the thing", cta: "Talk to" }} items={[
        { n: "Grace Liu", r: "Managing partner", y: "ex-COO", k: "COO, Pinnacle Foods 2014–2021. Has closed and reopened a plant.", id: "1573497019940-1c28c88b4f3e", x: ["Focus", "Food & consumer"] },
        { n: "Owen Brady", r: "Partner, operations", y: "plant manager", k: "Ran three plants for Rexnord. Thinks in takt time.", id: "1600878459138-e1123b37cb30", x: ["Focus", "Manufacturing"] },
        { n: "Amara Nwosu", r: "Partner, pricing", y: "ex-CFO", k: "CFO at two PE-backed manufacturers. Finds the SKUs losing money.", id: "1585240975858-7264fd020798", x: ["Focus", "Pricing & margin"] },
        { n: "Felix Moreau", r: "Partner, people", y: "workforce lead", k: "Head of workforce, Kindred Health. Fixes rotas before pay.", id: "1771594836586-837aa05be563", x: ["Focus", "Healthcare & services"] },
      ]} />
      <Bento id="notes" h={{ a: "2026 field", b: "notes" }} items={[
        { t: "The forecast isn't the problem. The authority to ignore it is.", d: "What 41 store managers taught us about food waste.", img: "1497366754035-f200968a6e72" },
        { t: "of engagements hit the number", v: { to: 87, s: "%" } },
        { t: "average engagement", v: "5.5 mo" },
        { t: "Your ten biggest customers are probably your least profitable", d: "A pricing teardown, with the spreadsheet.", img: "1517048676732-d65bc937f952" },
        { t: "former operators", v: { to: 22 } },
      ]} />
      <Reviews h={{ a: "Clients,", b: "after we left" }} items={[
        ["They were on the night shift in week one. Nobody from a consultancy had ever done that.", "COO", "grocery chain"],
        ["We lost one customer and gained 3.4 points of margin. I'd do it again.", "CEO", "specialty manufacturer"],
        ["The success fee made it easy to say yes. They earned it.", "CFO", "home-care provider"],
        ["No 200-slide deck. Just a number and a plan.", "President", "distributor"],
      ]} />
      <Faq h={{ a: "Before we", b: "talk" }} items={[
        ["What size of company do you work with?", "Usually $50M–$500M revenue, 200–5,000 people. Big enough to have the problem, small enough to move."],
        ["Who actually does the work?", "A partner and two operators, on site three days a week. No analysts flown in on Monday."],
        ["What if the number doesn't move?", "You don't pay the second half of the fee. It's happened twice in nine years."],
        ["Do you work with private equity?", "Yes, often post-acquisition — but we work for the operating company, not the fund."],
      ]} />
      <Contact title={["Tell us the number", "that keeps you up"]} places={[["Office", "311 W Monroe St, 14th fl\nChicago, IL 60606"], ["Write", "hello@northstar.co\n(312) 555-0142"]]} fields={[["Name & company"], ["Email", "email"], ["The number (and why)"]]} button="Start a conversation" done="A partner will reply within two working days." legal="Northstar Operating Partners LLC" socials={["in", "X", "RSS"]} />
    </Pro>
  );
}
