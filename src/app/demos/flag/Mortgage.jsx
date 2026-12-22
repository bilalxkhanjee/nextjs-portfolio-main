"use client";
import { useState } from "react";
import "@fontsource/bebas-neue/400.css";
import "@fontsource-variable/inter-tight";
import { img } from "../../work/data/photos";
import { In, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Marquee, Sec, Heading, Services, Story, Steps, Team, Plans, Prices, Bento, Cards, Gallery, Reviews, Faq, Contact } from "./pro";

const C = { bg: "#111214", ink: "#EDEDEA", mute: "rgba(237,237,234,.55)", line: "rgba(237,237,234,.14)", gold: "#C9A46A" };
const tall = { fontFamily: '"Bebas Neue", Impact, sans-serif', letterSpacing: "0.02em" };

const T = { r: 22, frame: false, page: "#111214", paper: "#111214", ink: "#EDEDEA", mute: "rgba(237,237,234,.55)", soft: "#1B1C1F", line: "rgba(237,237,234,.14)", a: "#C9A46A", a2: "#C9A46A", dark: "#1B1C1F", on: "#111214", hf: '"Bebas Neue", Impact, sans-serif', hw: 400, up: true, ls: "0.01em", lh: 0.86, bf: '"Inter Tight Variable", system-ui, sans-serif', darkPill: true, btnDark: true, panel: "radial-gradient(ellipse at 85% 0%, rgba(201,164,106,.25), transparent 55%), #1B1C1F" };

function Top() {
  const [price, setPrice] = useState(420000);
  const [down, setDown] = useState(10);
  const [score, setScore] = useState(1);
  const [term, setTerm] = useState(30);
  const rate = [7.35, 6.62, 6.18][score] - (term === 15 ? 0.6 : 0);
  const loan = price * (1 - down / 100), r = rate / 1200, n = term * 12;
  const pi = (loan * r) / (1 - Math.pow(1 + r, -n));
  const tax = (price * 0.0105) / 12, ins = 140, pmi = down < 20 ? (loan * 0.006) / 12 : 0;
  const total = Math.round(pi + tax + ins + pmi);
return (
<> (
    <div className="" style={{ background: C.bg, color: C.ink, fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}>
      <section id="top" className="relative min-h-[100svh] overflow-hidden">
        <motion.img initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }} src={img("1613490493576-7fde63acd811", 2400)} alt="A new home in Myers Park at dusk" className="absolute inset-0 h-full w-full object-cover" style={{ filter: "brightness(.55) contrast(1.1) saturate(.8)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(17,18,20,.85) 20%, transparent 70%)" }} />
        <header className="relative z-10 mx-auto flex max-w-[1340px] items-center justify-between px-5 py-6 text-[12px] uppercase tracking-[0.2em] sm:px-10"><a href="#top" className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center border" style={{ borderColor: C.ink }}>◫</span>ClearPath<span className="hidden opacity-60 sm:inline">Mortgage</span></a><nav className="hidden gap-8 md:flex"><a href="#calc">Rates</a><a href="#steps">Process</a><a href="#team">Loan officers</a></nav><a href="#calc">Get pre-approved</a></header>
        <div className="relative z-10 mx-auto max-w-[1340px] px-5 pb-20 pt-[16vh] sm:px-10">
          <p className="text-[12px] uppercase tracking-[0.25em]" style={{ color: C.mute }}>Independent mortgage broker · Charlotte, NC</p>
          <In><h1 className="mt-5 text-[22vw] uppercase leading-[0.85] sm:text-[140px]" style={tall}>Keys,<br />not jargon.</h1></In>
          <div className="mt-6 h-px w-16" style={{ background: C.ink }} />
          <p className="mt-6 max-w-md text-[16px]" style={{ color: C.mute }}>We shop 40 lenders for your rate, and we explain every line of the Loan Estimate on a call before you sign anything.</p>
          <a href="#calc" className="mt-8 inline-flex items-center gap-4 border px-6 py-3.5 text-[12px] uppercase tracking-[0.2em]" style={{ borderColor: C.ink }}>See what you&rsquo;d pay <span>→</span></a>
        </div>
      </section>

      {/* calculator — signature */}
      <section id="calc" className="mx-auto max-w-[1340px] px-5 py-24 sm:px-10">
        <div className="flex items-center gap-4 text-[12px] uppercase tracking-[0.2em]" style={{ color: C.mute }}><span>Your monthly payment</span><span className="h-px flex-1" style={{ background: C.line }} /><span>Rates as of this week</span></div>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-8 text-[14px]">
            <label className="block">Home price: ${price.toLocaleString()}<input type="range" min={180000} max={1200000} step={5000} value={price} onChange={(e) => setPrice(+e.target.value)} className="mt-3 w-full accent-[#C9A46A]" /></label>
            <label className="block">Down payment: {down}% · ${Math.round(price * down / 100).toLocaleString()}<input type="range" min={3} max={30} value={down} onChange={(e) => setDown(+e.target.value)} className="mt-3 w-full accent-[#C9A46A]" /></label>
            <div><p>Credit score</p><div className="mt-3 grid grid-cols-3 border" style={{ borderColor: C.line }}>{["620–679", "680–739", "740+"].map((x, i) => <button key={x} type="button" onClick={() => setScore(i)} className="border-r py-3 last:border-r-0" style={{ borderColor: C.line, ...(score === i ? { background: C.ink, color: C.bg } : {}) }}>{x}</button>)}</div></div>
            <div><p>Term</p><div className="mt-3 grid grid-cols-2 border" style={{ borderColor: C.line }}>{[30, 15].map((t) => <button key={t} type="button" onClick={() => setTerm(t)} className="border-r py-3 last:border-r-0" style={{ borderColor: C.line, ...(term === t ? { background: C.ink, color: C.bg } : {}) }}>{t}-year fixed</button>)}</div></div>
          </div>
          <div className="border p-8" style={{ borderColor: C.line }}>
            <AnimatePresence mode="wait"><motion.p key={total} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[110px] leading-none" style={tall}>${total.toLocaleString()}</motion.p></AnimatePresence>
            <p className="text-[13px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>per month · {rate.toFixed(2)}% rate</p>
            <ul className="mt-8 text-[15px]">{[["Principal & interest", pi], ["Property tax (Mecklenburg)", tax], ["Home insurance", ins], ["Mortgage insurance", pmi]].map(([l, v]) => <li key={l} className="flex justify-between border-t py-3" style={{ borderColor: C.line }}><span style={{ color: C.mute }}>{l}</span><span>${Math.round(v).toLocaleString()}</span></li>)}</ul>
            {pmi > 0 && <p className="mt-4 text-[13px]" style={{ color: C.gold }}>Put 20% down and mortgage insurance disappears.</p>}
            <p className="mt-6 text-[12px]" style={{ color: C.mute }}>Example only, not an offer of credit. Your rate depends on your full application. NMLS #1984220.</p>
          </div>
        </div>
      </section>
</div></>
  );
}

export default function Mortgage({ site }) {
  return (
    <Pro theme={T} site={site} nav={false}>
      <Top />

      <Marquee items={["First-time buyers", "Refinance", "VA loans", "FHA", "Jumbo", "Self-employed", "Charlotte"]} dark />
      <Steps id="process" h={{ a: "Keys in", b: "five steps" }} items={[["Day 1", "Talk", "A 20-minute call. Plain English, no credit pull."], ["Day 2", "Pre-approval", "A letter you can show sellers, usually the next day."], ["Offer", "Lock", "We compare 30 lenders and lock the best rate."], ["30 days", "Close", "We chase the paperwork. You get the keys."]]} />
      <Bento h={{ a: "Why a broker,", b: "not a bank" }} items={[
        { t: "30 lenders, one application", d: "Banks offer their own rate. We shop yours.", img: "1497366754035-f200968a6e72" },
        { t: "average closing time", v: "26 days" },
        { t: "saved vs. bank offers, on average", v: "$11k" },
        { t: "Text us your questions", d: "A real loan officer replies, usually within the hour.", img: "1573164574572-cb89e39749b4" },
        { t: "families housed since 2015", v: { to: 2400 } },
      ]} />
      <Team h={{ a: "Loan officers", b: "with NMLS numbers", cta: "Talk to" }} items={[
        { n: "Danielle Brooks", r: "Founder", y: "NMLS #1184025", k: "First-time buyers. Turns jargon into a one-page plan.", id: "1585240975858-7264fd020798", x: ["Loans closed", "1,100+"] },
        { n: "Andre Watkins", r: "VA & FHA specialist", y: "NMLS #1622931", k: "Army veteran. VA loans are his whole thing.", id: "1600878459138-e1123b37cb30", x: ["Loans closed", "640"] },
        { n: "Mei Lin", r: "Self-employed & jumbo", y: "NMLS #1901184", k: "Bank-statement loans for founders and freelancers.", id: "1609436132311-e4b0c9370469", x: ["Loans closed", "420"] },
      ]} />
      <Reviews h={{ a: "Homeowners", b: "now" }} items={[
        ["Danielle explained everything on one page. We closed in 24 days.", "The Harpers", "first home"],
        ["Andre got our VA loan through when the bank said no.", "Sgt. Lewis", "VA loan"],
        ["Saved 0.4% versus our bank. That's $31,000 over the loan.", "Ravi & Neha", "refinance"],
        ["Self-employed and they made it easy.", "Jess T.", "bank-statement loan"],
      ]} />
      <Faq h={{ a: "Mortgage", b: "questions" }} items={[
        ["Does a pre-approval hurt my credit?", "One soft pull for pre-approval. A hard pull only when you apply for a specific home."],
        ["How much do I need for a down payment?", "From 0% (VA), 3.5% (FHA) or 3% (conventional). We'll show you the trade-offs."],
        ["What do you charge?", "Usually nothing — the lender pays us. If not, it's on the first page of your estimate."],
        ["Can you help if I'm self-employed?", "Yes, with bank-statement loans. Two years of statements, no tax returns."],
      ]} />
      <Contact title={["Get pre-approved", "this week"]} places={[["Office", "525 N Tryon St, Suite 1600\nCharlotte, NC 28202"], ["Call", "(704) 555-0190\nMon–Sat 8–7"]]} fields={[["Name"], ["Phone", "tel"]]} select={["Buying my first home", "Moving home", "Refinance", "VA loan"]} button="Start pre-approval" done="A loan officer will call within the hour." legal="ClearPath Mortgage LLC · NMLS #2041190 · Equal housing lender" socials={["in", "FB", "G"]} />
    </Pro>
  );
}
