"use client";
import { useState } from "react";
import "@fontsource/newsreader/300.css";
import "@fontsource/newsreader/300-italic.css";
import "@fontsource/newsreader/400.css";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/500.css";
import "@fontsource/hanken-grotesk/600.css";
import { img } from "../../work/data/photos";
import { glass, Float } from "./fx";
import { In, Unmask, useClock, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { bone: "#F3EFE7", paper: "#FBF9F5", ink: "#1D2321", mute: "#6B716D", sage: "#7E9A8B", line: "rgba(29,35,33,.14)", clay: "#C46F4E" };
const serif = { fontFamily: '"Newsreader", Georgia, serif' };

const PRICES = [
  ["New patient exam, X-rays & clean", "$145", "60 min", "Most insurance covers this in full."],
  ["Hygiene visit (returning)", "$95", "45 min", "Every six months for most people."],
  ["Tooth-coloured filling", "$160–$240", "30–50 min", "Price depends on size, we confirm before we start."],
  ["In-chair whitening", "$420", "90 min", "Includes a top-up kit to take home."],
  ["Clear aligners, full case", "from $3,900", "6–14 months", "Free 20-minute scan and plan."],
  ["Single implant & crown", "from $3,450", "3 visits", "Interest-free plans over 12 months."],
  ["Emergency appointment", "$95", "30 min", "Held every weekday at 8:00 and 13:30."],
];

const TEAM = [
  ["Dr. Elena Ruiz", "Founder, general dentist", "Nervous patients, and explaining X-rays so they make sense.", "1662837775286-7e6258c7c595"],
  ["Dr. Marcus Hale", "Implants & restorative", "Replacing a missing tooth so nobody can tell.", "1667133295308-9ef24f71952e"],
  ["Dr. Priya Natarajan", "Orthodontics", "Aligners for adults who never had braces.", "1588776813941-dcf9c55e84d2"],
  ["Jo Whitaker, RDH", "Lead hygienist", "Gum health. She will ask about your flossing.", "1663185551550-f8f56529ac5e"],
];

const FIRST = [
  ["0:00", "Coffee, or not", "Check in on the tablet you already filled in at home. No clipboard."],
  ["0:05", "Photos & X-rays", "Low-dose digital X-rays. You see them on the ceiling screen as we take them."],
  ["0:20", "The exam", "Your dentist talks you through what they see, tooth by tooth."],
  ["0:40", "Clean", "Scale and polish with Jo or one of the team. Headphones on if you like."],
  ["0:55", "A written plan", "Anything you need, in order of priority, with prices. No pressure to book."],
];

const NEEDS = [
  { k: "check", t: "A check-up", time: "60 min", cost: "$0 with most plans", bring: "Insurance card, list of medication" },
  { k: "pain", t: "Something hurts", time: "30 min", cost: "$95 + any treatment", bring: "Nothing, just come in" },
  { k: "smile", t: "Straighter teeth", time: "20 min scan", cost: "Free consultation", bring: "Photos of the smile you want, if you have them" },
  { k: "gap", t: "A missing tooth", time: "45 min", cost: "$120 consult, credited if you go ahead", bring: "Any previous X-rays" },
];

export default function Dental({ site }) {
  const time = useClock("America/Chicago");
  const [need, setNeed] = useState(NEEDS[0]);
  const [person, setPerson] = useState(0);
  return (
    <div className="min-h-screen" style={{ background: C.bone, color: C.ink, fontFamily: '"Hanken Grotesk", system-ui, sans-serif' }}>
      {/* utility bar */}
      <div className="border-b text-[13px]" style={{ borderColor: C.line, color: C.mute }}>
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-2 px-5 py-2.5 sm:px-8">
          <span>1408 South Lamar Blvd, Austin, TX 78704</span>
          <span className="hidden sm:inline">Open today 7:30 am – 6:00 pm{time ? ` · It's ${time} here` : ""}</span>
          <a href="tel:+15124470192" className="underline decoration-1 underline-offset-4">(512) 447-0192</a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b backdrop-blur" style={{ borderColor: C.line, background: "rgba(243,239,231,.86)" }}>
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Brightline Dental">
            <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M3 18c3-9 17-9 20 0" fill="none" stroke={C.ink} strokeWidth="1.6" /><circle cx="13" cy="18" r="1.6" fill={C.sage} /></svg>
            <span className="text-[22px] tracking-tight" style={serif}>Brightline</span>
          </a>
          <nav className="hidden gap-8 text-[14px] md:flex"><a href="#prices">Prices</a><a href="#first-visit">First visit</a><a href="#team">Team</a><a href="#find-us">Find us</a></nav>
          <a href="#book" className="rounded-full px-5 py-2.5 text-[14px] font-medium" style={{ background: C.ink, color: C.bone }}>Book online</a>
        </div>
      </header>

      {/* hero */}
      <section id="top" className="mx-auto max-w-[1320px] px-3 pb-16 pt-4 sm:px-6">
        <div className="relative grid overflow-hidden rounded-[32px] lg:grid-cols-[1.05fr_1fr]" style={{ background: "linear-gradient(180deg,#DCDDD8,#ECEBE6)" }}>
          <div className="relative z-10 p-6 pb-10 sm:p-12">
            <span className="rounded-full bg-white/70 px-3 py-1 text-[12px]">General, cosmetic & family dentistry · since 2016</span>
            <In d={0.08}><h1 className="mt-6 text-[12vw] font-light leading-[0.95] tracking-[-0.03em] sm:text-[76px] lg:text-[88px]" style={serif}><span style={{ color: "#A3A69E" }}>A calmer practice</span><br />on <em className="italic" style={{ color: C.sage }}>South Lamar.</em></h1></In>
            <In d={0.16}><p className="mt-6 max-w-[460px] text-[17px] leading-relaxed" style={{ color: C.mute }}>Four dentists, one rule: you get the price before we pick up an instrument. Appointments start on time.</p></In>
            <In d={0.24} className="mt-8 flex flex-wrap items-center gap-3"><a href="#book" className="flex items-center gap-2 rounded-full py-2 pl-6 pr-2 text-[15px] font-medium" style={{ background: "#CFE6A0", color: C.ink }}>Book a check-up <span className="grid h-8 w-8 place-items-center rounded-full bg-white">+</span></a><span className="rounded-full bg-white/70 px-4 py-2.5 text-[13px]">Next free: Tue 9:40 am</span></In>
            <div className="mt-12 flex gap-10"><p><span className="block text-[40px] leading-none" style={{ ...serif, color: C.sage }}>10+</span><span className="text-[13px]" style={{ color: C.mute }}>years in Austin</span></p><p><span className="block text-[40px] leading-none" style={{ ...serif, color: C.sage }}>612</span><span className="text-[13px]" style={{ color: C.mute }}>Google reviews, 4.9</span></p></div>
          </div>
          <div className="relative min-h-[440px]">
            <img src={img("1662837775286-7e6258c7c595", 1400)} alt="Dr. Elena Ruiz, founder of Brightline Dental" className="absolute inset-0 h-full w-full object-cover [mask-image:linear-gradient(90deg,transparent,black_22%)]" />
            <Float d={0.6} amp={6} className="absolute right-5 top-8"><div className="rounded-full px-4 py-2.5 text-[13px]" style={glass(false)}>Invisalign Gold provider</div></Float>
            <Float d={0.8} amp={9} className="absolute bottom-8 left-[12%]"><div className="rounded-[18px] px-4 py-3 text-[13px]" style={glass(false)}><p style={{ ...serif, fontSize: 18 }} className="italic">&ldquo;Room 3 has the window.&rdquo;</p><p style={{ color: C.mute }}>— Jo, lead hygienist</p></div></Float>
          </div>
        </div>
      </section>

      {/* facts strip */}
      <section className="border-y" style={{ borderColor: C.line }}>
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 px-5 sm:px-8 md:grid-cols-4">
          {[["4.9", "from 612 Google reviews"], ["6 min", "average time in the waiting room"], ["Same week", "for most new patients"], ["11", "insurance plans accepted"]].map(([n, l], i) => (
            <div key={l} className={`py-8 ${i ? "md:border-l md:pl-8" : ""} ${i % 2 ? "border-l pl-6 md:pl-8" : ""}`} style={{ borderColor: C.line }}>
              <p className="text-[40px] font-light leading-none" style={serif}>{n}</p>
              <p className="mt-2 text-[14px]" style={{ color: C.mute }}>{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* planner — signature interaction */}
      <section className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <In><p className="text-[13px] uppercase tracking-[0.18em]" style={{ color: C.mute }}>Before you book</p></In>
            <In d={0.06}><h2 className="mt-4 text-[44px] font-light leading-[1.02] tracking-[-0.02em] sm:text-[56px]" style={serif}>What are you coming in for?</h2></In>
          </div>
          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2">
              {NEEDS.map((n) => (
                <button key={n.k} type="button" onClick={() => setNeed(n)} className="rounded-full border px-5 py-3 text-[15px] transition" style={need.k === n.k ? { background: C.ink, color: C.bone, borderColor: C.ink } : { borderColor: C.line }}>{n.t}</button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.dl key={need.k} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease }} className="mt-8 grid border-t sm:grid-cols-3" style={{ borderColor: C.line }}>
                {[["How long", need.time], ["What it costs", need.cost], ["What to bring", need.bring]].map(([k, v], i) => (
                  <div key={k} className={`py-6 ${i ? "sm:border-l sm:pl-6" : ""}`} style={{ borderColor: C.line }}>
                    <dt className="text-[13px]" style={{ color: C.mute }}>{k}</dt>
                    <dd className="mt-2 text-[22px] leading-snug" style={serif}>{v}</dd>
                  </div>
                ))}
              </motion.dl>
            </AnimatePresence>
            <a href="#book" className="mt-4 inline-block text-[15px] underline decoration-1 underline-offset-[6px]">Book this →</a>
          </div>
        </div>
      </section>

      {/* prices */}
      <section id="prices" className="py-24" style={{ background: C.paper }}>
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <In><h2 className="text-[44px] font-light leading-[1.02] tracking-[-0.02em] sm:text-[56px]" style={serif}>Prices, <em className="italic">in writing.</em></h2></In>
            <In d={0.06}><p className="mt-6 max-w-sm text-[16px] leading-relaxed" style={{ color: C.mute }}>These are self-pay prices. If you have insurance we check your benefits before the visit and text you what you will owe.</p></In>
          </div>
          <div className="lg:col-span-8">
            {PRICES.map(([t, p, d, n], i) => (
              <In key={t} d={i * 0.03}>
                <div className="group grid grid-cols-[1fr_auto] gap-x-6 border-t py-5 sm:grid-cols-[1fr_120px_130px]" style={{ borderColor: C.line }}>
                  <div>
                    <p className="text-[19px]">{t}</p>
                    <p className="mt-1 text-[14px]" style={{ color: C.mute }}>{n}</p>
                  </div>
                  <p className="hidden text-[14px] sm:block" style={{ color: C.mute }}>{d}</p>
                  <p className="text-right text-[22px]" style={serif}>{p}</p>
                </div>
              </In>
            ))}
            <p className="border-t pt-5 text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Prices updated December 2026. Payment plans through Sunbit and CareCredit.</p>
          </div>
        </div>
      </section>

      {/* first visit */}
      <section id="first-visit" className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8">
        <In><h2 className="max-w-3xl text-[44px] font-light leading-[1.02] tracking-[-0.02em] sm:text-[56px]" style={serif}>Your first visit, minute by minute.</h2></In>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2px] md:grid-cols-5" style={{ background: C.line }}>
          {FIRST.map(([m, t, d], i) => (
            <In key={m} d={i * 0.06} className="h-full" >
              <div className="h-full p-6" style={{ background: C.bone }}>
                <p className="font-mono text-[13px]" style={{ color: C.clay }}>{m}</p>
                <p className="mt-8 text-[24px] leading-tight" style={serif}>{t}</p>
                <p className="mt-3 text-[14px] leading-relaxed" style={{ color: C.mute }}>{d}</p>
              </div>
            </In>
          ))}
        </div>
      </section>

      {/* team */}
      <section id="team" className="border-t py-24" style={{ borderColor: C.line }}>
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <In><h2 className="text-[44px] font-light leading-[1.02] tracking-[-0.02em] sm:text-[56px]" style={serif}>The people you&rsquo;ll actually see.</h2></In>
            <ul className="mt-10">
              {TEAM.map(([n, r, a], i) => (
                <li key={n}>
                  <button type="button" onMouseEnter={() => setPerson(i)} onFocus={() => setPerson(i)} onClick={() => setPerson(i)} className="grid w-full grid-cols-[1fr_auto] items-baseline gap-4 border-t py-5 text-left" style={{ borderColor: C.line }}>
                    <span>
                      <span className="block text-[24px] transition-colors" style={{ ...serif, color: person === i ? C.ink : C.mute }}>{n}</span>
                      <AnimatePresence initial={false}>{person === i && <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="block overflow-hidden text-[14px]" style={{ color: C.mute }}><span className="block pt-2">Ask about: {a}</span></motion.span>}</AnimatePresence>
                    </span>
                    <span className="text-[13px]" style={{ color: C.mute }}>{r}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px]">
              <AnimatePresence mode="popLayout">
                <motion.img key={person} src={img(TEAM[person][3], 1100)} alt={TEAM[person][0]} className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease }} />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* insurance + reviews */}
      <section className="py-24" style={{ background: C.ink, color: C.bone }}>
        <div className="mx-auto grid max-w-[1320px] gap-16 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="text-[13px] uppercase tracking-[0.18em] opacity-60">In network with</p>
            <ul className="mt-6 grid grid-cols-2 gap-y-3 text-[19px]" style={serif}>
              {["Delta Dental PPO", "Cigna DPPO", "Aetna PPO", "MetLife", "Guardian", "United Concordia", "Ameritas", "Humana", "Principal", "Sun Life", "BCBS Texas"].map((x) => <li key={x}>{x}</li>)}
            </ul>
            <p className="mt-6 text-[14px] opacity-60">Not on the list? We file out-of-network claims for you.</p>
          </div>
          <div className="space-y-10">
            {[["I hadn't been to a dentist in nine years. Nobody made me feel bad about it, and the plan they gave me fit my budget over six months.", "Daniel K., Bouldin Creek"], ["They were running two minutes early. Two minutes early! At a dentist.", "Hannah M., Zilker"]].map(([q, n]) => (
              <In key={n}><figure><blockquote className="text-[26px] font-light leading-snug sm:text-[30px]" style={serif}>&ldquo;{q}&rdquo;</blockquote><figcaption className="mt-4 text-[14px] opacity-60">{n} · Google review</figcaption></figure></In>
            ))}
          </div>
        </div>
      </section>

      {/* find us + book */}
      <section id="find-us" className="mx-auto grid max-w-[1320px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <In><h2 className="text-[44px] font-light leading-[1.02] tracking-[-0.02em] sm:text-[56px]" style={serif}>Find us</h2></In>
          <p className="mt-6 text-[17px] leading-relaxed">1408 South Lamar Blvd<br />Austin, TX 78704</p>
          <p className="mt-4 text-[15px] leading-relaxed" style={{ color: C.mute }}>Free parking behind the building, enter from Treadwell St. The 3 bus stops right outside.</p>
          <table className="mt-8 w-full text-[15px]">
            <tbody>{[["Mon – Thu", "7:30 – 18:00"], ["Friday", "7:30 – 15:00"], ["Saturday", "9:00 – 13:00, twice a month"], ["Sunday", "Closed"]].map(([d, h]) => <tr key={d} className="border-t" style={{ borderColor: C.line }}><td className="py-3">{d}</td><td className="py-3 text-right" style={{ color: C.mute }}>{h}</td></tr>)}</tbody>
          </table>
          <svg viewBox="0 0 400 220" className="mt-8 w-full" aria-label="Map of the area around the practice">
            <rect width="400" height="220" fill={C.paper} />
            {[[0, 60, 400, 40], [0, 150, 400, 175], [120, 0, 150, 220], [300, 0, 270, 220]].map(([a, b, c2, d], i) => <line key={i} x1={a} y1={b} x2={c2} y2={d} stroke={C.line} strokeWidth="10" />)}
            <line x1="0" y1="110" x2="400" y2="95" stroke={C.ink} strokeOpacity=".25" strokeWidth="14" />
            <text x="12" y="90" fontSize="10" fill={C.mute}>S LAMAR BLVD</text>
            <text x="160" y="214" fontSize="10" fill={C.mute}>TREADWELL ST</text>
            <circle cx="215" cy="102" r="7" fill={C.clay} /><circle cx="215" cy="102" r="14" fill="none" stroke={C.clay} strokeOpacity=".4" />
          </svg>
        </div>
        <div id="book" className="lg:col-span-6 lg:col-start-7">
          <div className="p-8 sm:p-10" style={{ background: C.paper }}>
            <h3 className="text-[32px] font-light" style={serif}>Request an appointment</h3>
            <p className="mt-2 text-[14px]" style={{ color: C.mute }}>We reply within one working hour. For pain today, call us.</p>
            <BookForm />
          </div>
        </div>
      </section>

      <footer className="border-t" style={{ borderColor: C.line }}>
        <div className="mx-auto max-w-[1320px] px-5 py-12 sm:px-8">
          <p className="text-[18vw] font-light leading-[0.8] tracking-[-0.04em] sm:text-[180px]" style={serif}>Brightline</p>
          <div className="mt-10 flex flex-wrap justify-between gap-4 text-[13px]" style={{ color: C.mute }}>
            <span>© 2026 Brightline Dental PLLC · Patient privacy · Accessibility</span>
            <span>Concept project · Designed & built by Muhammad Bilal</span>
          </div>
        </div>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}

function BookForm() {
  const [sent, setSent] = useState(false);
  const [kind, setKind] = useState("New patient");
  const field = "mt-1.5 w-full border-b bg-transparent py-2.5 text-[16px] outline-none focus:border-current";
  if (sent) return <p className="mt-10 text-[22px]" style={serif}>Thanks. We&rsquo;ll text you within the hour to confirm a time.</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-8 grid gap-6">
      <div className="flex flex-wrap gap-2">{["New patient", "Returning", "Emergency"].map((k) => <button key={k} type="button" onClick={() => setKind(k)} className="rounded-full border px-4 py-2 text-[14px]" style={kind === k ? { background: C.ink, color: C.bone, borderColor: C.ink } : { borderColor: C.line }}>{k}</button>)}</div>
      <label className="text-[13px]" style={{ color: C.mute }}>Full name<input required className={field} style={{ borderColor: C.line, color: C.ink }} /></label>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="text-[13px]" style={{ color: C.mute }}>Mobile<input required type="tel" className={field} style={{ borderColor: C.line, color: C.ink }} /></label>
        <label className="text-[13px]" style={{ color: C.mute }}>Best day<select className={field} style={{ borderColor: C.line, color: C.ink }}>{["Any day", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((d) => <option key={d}>{d}</option>)}</select></label>
      </div>
      <label className="text-[13px]" style={{ color: C.mute }}>Anything we should know? <span className="opacity-60">(optional)</span><textarea rows={2} className={field} style={{ borderColor: C.line, color: C.ink }} /></label>
      <button className="mt-2 rounded-full py-4 text-[15px] font-medium" style={{ background: C.ink, color: C.bone }}>Send request</button>
    </form>
  );
}
