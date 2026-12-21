"use client";
import { useState } from "react";
import "@fontsource/newsreader/300.css";
import "@fontsource/newsreader/300-italic.css";
import "@fontsource/newsreader/400.css";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/500.css";
import "@fontsource/hanken-grotesk/600.css";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Hero, Marquee, Sec, Heading, Services, Steps, Team, Prices, Reviews, Faq, Contact, Bento, Logos, useT, heading } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#E4E2DB", paper: "#FBF9F5", ink: "#1D2321", mute: "#6B716D", soft: "#EFECE5", line: "rgba(29,35,33,.13)",
  a: "#5E7F6E", a2: "#CFE6A0", a3: "#3F5A4C", dark: "#1D2321", hl: "#7E9A8B", em: true,
  hf: '"Newsreader", Georgia, serif', hw: 300, up: false, ls: "-0.03em", lh: 0.98, bf: '"Hanken Grotesk", system-ui, sans-serif',
  r: 26, navDark: true, kicker: "General, cosmetic & family dentistry · since 2016", star: "·", btnDark: true,
  heroBg: "linear-gradient(180deg,#E3E4DF,#F4F2EC)", panel: "radial-gradient(ellipse at 90% 100%, #5E7F6E99, transparent 55%), #1D2321",
};
const NEEDS = [
  { k: "check", t: "A check-up", time: "60 min", cost: "$0 with most plans", bring: "Insurance card, list of medication" },
  { k: "pain", t: "Something hurts", time: "30 min", cost: "$95 + any treatment", bring: "Nothing, just come in" },
  { k: "smile", t: "Straighter teeth", time: "20 min scan", cost: "Free consultation", bring: "Photos of the smile you want, if you have them" },
  { k: "gap", t: "A missing tooth", time: "45 min", cost: "$120 consult, credited if you go ahead", bring: "Any previous X-rays" },
];
const Logo = () => <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M3 18c3-9 17-9 20 0" fill="none" stroke="#1D2321" strokeWidth="1.6" /><circle cx="13" cy="18" r="1.8" fill="#5E7F6E" /></svg>;

function Planner() {
  const T = useT(); const [need, setNeed] = useState(NEEDS[0]);
  return (
    <Sec id="plan">
      <div className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <Heading center={false} kicker="Before you book" a="What are you" b="coming in for?" sub="Pick one. You'll see how long it takes, what it costs and what to bring — before you ever call." />
        <div className="p-6 sm:p-10" style={{ background: T.soft, borderRadius: T.r + 6 }}>
          <div className="flex flex-wrap gap-2">{NEEDS.map((n) => <button key={n.k} type="button" onClick={() => setNeed(n)} className="px-5 py-3 text-[15px] transition" style={{ borderRadius: 999, ...(need.k === n.k ? { background: T.ink, color: T.paper } : { background: T.paper }) }}>{n.t}</button>)}</div>
          <AnimatePresence mode="wait">
            <motion.dl key={need.k} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease }} className="mt-8 grid gap-3 sm:grid-cols-3">
              {[["How long", need.time], ["What it costs", need.cost], ["What to bring", need.bring]].map(([k, v], i) => (
                <div key={k} className="p-5" style={{ background: i === 1 ? T.a2 : T.paper, borderRadius: T.r - 6 }}><dt className="text-[12px] uppercase tracking-[0.1em]" style={{ color: T.mute }}>{k}</dt><dd className="mt-3 text-[24px] leading-snug" style={heading(T, { lineHeight: 1.1 })}>{v}</dd></div>
              ))}
            </motion.dl>
          </AnimatePresence>
          <a href="#book" className="mt-6 inline-block text-[15px] underline decoration-1 underline-offset-[6px]">Book this →</a>
        </div>
      </div>
    </Sec>
  );
}

export default function Dental({ site }) {
  return (
    <Pro theme={T} site={site} logo={<Logo />} brand="Brightline" nav={[["Prices", "#prices"], ["First visit", "#first-visit"], ["Team", "#team"], ["Find us", "#book"]]} cta="Book online">
      <Hero v="split" title={["A calmer practice", "on South Lamar."]} img="1662837775286-7e6258c7c595" img2="1629909613654-28e377c37b09" pos="top"
        sub="Four dentists, one rule: you get the price before we pick up an instrument. Appointments start on time."
        ctas={[["Book a check-up", "#book"], ["See prices", "#prices"]]}
        stats={[["10+", "years in Austin"], [{ to: 612 }, "Google reviews, 4.9"], ["6 min", "average wait"]]}
        chips={[["✦", "Invisalign Gold", "provider since 2019"], ["☕", "Room 3 has the window", "— Jo, lead hygienist"]]} />
      <Marquee items={["Check-ups", "Whitening", "Clear aligners", "Implants", "Fillings", "Emergencies", "Kids", "Nervous patients"]} />
      <Planner />
      <Services h={{ a: "Care for the", b: "whole mouth", sub: "Everything under one roof on South Lamar. No referrals to a stranger across town." }} items={[
        { t: "General & family", d: "Exams, cleans, fillings and kids from age three.", p: "From $95" },
        { t: "Cosmetic", d: "In-chair whitening, bonding and porcelain veneers planned on a photo first.", p: "From $420" },
        { t: "Clear aligners", d: "Free 20-minute scan. You see the end result before you commit.", p: "From $3,900" },
        { t: "Implants", d: "Single tooth to full arch. Interest-free over 12 months.", p: "From $3,450" },
      ]} />
      <Steps id="first-visit" h={{ a: "Your first visit,", b: "minute by minute" }} items={[
        ["0:00", "Check in", "Tablet forms you already filled in at home. No clipboard, coffee if you want it."],
        ["0:05", "Photos & X-rays", "Low-dose digital. You see them on the ceiling screen as we take them."],
        ["0:20", "The exam", "Your dentist talks you through what they see, tooth by tooth."],
        ["0:55", "A written plan", "In order of priority, with prices. No pressure to book anything."],
      ]} />
      <Prices h={{ a: "Prices,", b: "in writing", sub: "Self-pay prices. With insurance, we check your benefits before the visit and text you what you'll owe." }} note="Updated December 2026 · payment plans via Sunbit and CareCredit" tabs={{
        Everyday: [["New patient exam, X-rays & clean", "$145", "60 min · most insurance covers in full"], ["Hygiene visit", "$95", "45 min"], ["Tooth-coloured filling", "$160–$240", "confirmed before we start"], ["Emergency appointment", "$95", "held daily at 8:00 and 13:30"]],
        Cosmetic: [["In-chair whitening", "$420", "includes top-up kit"], ["Composite bonding, per tooth", "$280"], ["Porcelain veneer, per tooth", "$1,250"]],
        Ortho: [["Aligner scan & plan", "Free", "20 min"], ["Clear aligners, full case", "from $3,900", "6–14 months"], ["Retainers, pair", "$380"]],
        Implants: [["Implant consult", "$120", "credited if you go ahead"], ["Single implant & crown", "from $3,450", "3 visits"], ["Implant-retained denture", "from $9,800"]],
      }} />
      <Team h={{ a: "The people you'll", b: "actually see", cta: "Book with" }} items={[
        { n: "Dr. Elena Ruiz", r: "Founder, general dentist", y: "16 years", k: "Nervous patients, and explaining X-rays so they actually make sense.", id: "1662837775286-7e6258c7c595", x: ["Next free", "Thu 9:10 am"] },
        { n: "Dr. Marcus Hale", r: "Implants & restorative", y: "12 years", k: "Replacing a missing tooth so nobody can tell which one it was.", id: "1667133295308-9ef24f71952e", x: ["Next free", "Mon 2:40 pm"] },
        { n: "Dr. Priya Natarajan", r: "Orthodontics", y: "9 years", k: "Aligners for adults who never had braces as kids.", id: "1588776813941-dcf9c55e84d2", x: ["Next free", "Wed 11:00 am"] },
        { n: "Jo Whitaker, RDH", r: "Lead hygienist", y: "14 years", k: "Gum health. She will ask about your flossing, kindly.", id: "1663185551550-f8f56529ac5e", x: ["Next free", "Tomorrow 8:20 am"] },
      ]} />
      <Bento h={{ a: "Small things", b: "that add up" }} items={[
        { t: "Ceiling screens in every room", d: "Watch Netflix, or watch your X-rays. Your call.", img: "1629909614456-6b1c5c94cecc" },
        { t: "average time in the waiting room", v: "6 min" },
        { t: "new patients seen the same week", v: "92%" },
        { t: "Noise-cancelling headphones", d: "Ask for them at check-in. The drill becomes background.", img: "1643660526741-094639fbe53a" },
        { t: "insurance plans accepted", v: { to: 11 } },
      ]} />
      <Logos label="In network with" items={["Delta Dental", "Cigna", "Aetna", "MetLife", "Guardian", "Humana", "BCBS Texas"]} />
      <Reviews h={{ a: "Patients who", b: "came back" }} items={[
        ["I hadn't been to a dentist in nine years. Nobody made me feel bad about it.", "Daniel K.", "Bouldin Creek"],
        ["They were running two minutes early. Two minutes early! At a dentist.", "Hannah M.", "Zilker"],
        ["The price on the plan was the price I paid. Every time.", "Rosa V.", "Travis Heights"],
        ["Dr. Natarajan showed me the aligner result on screen before I paid a cent.", "Sam P.", "South Congress"],
        ["My six-year-old asks when she can go back. I don't understand it either.", "Megan L.", "Barton Hills"],
      ]} />
      <Faq h={{ a: "Questions people", b: "ask us" }} items={[
        ["Do you take my insurance?", "We're in network with 11 PPO plans and file out-of-network claims for everyone else. Send us your card and we'll check before you book."],
        ["I'm really nervous. What can you do?", "Tell us when you book. You'll get a longer slot, headphones, a stop signal you control, and nitrous if you want it."],
        ["Can I get seen today if something hurts?", "Yes. We hold emergency slots at 8:00 and 13:30 every weekday. Call (512) 447-0192."],
        ["Where do I park?", "Free parking behind the building, enter from Treadwell St. The 3 bus stops right outside."],
      ]} />
      <Contact title={["Book a calmer", "check-up"]} places={[["Find us", "1408 South Lamar Blvd\nAustin, TX 78704"], ["Hours", "Mon–Thu 7:30–18:00\nFri 7:30–15:00 · Sat 9–13"]]} fields={[["Full name"], ["Mobile", "tel"]]} select={["New patient", "Returning patient", "Emergency"]} button="Send request" done="We'll text you within the hour to confirm a time." legal="© 2026 Brightline Dental PLLC" />
    </Pro>
  );
}
