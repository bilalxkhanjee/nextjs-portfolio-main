"use client";
import { useState } from "react";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/karla/400.css";
import "@fontsource/karla/500.css";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Marquee, Sec, Heading, Story, Cards, Team, Plans, Reviews, Faq, Contact, Btn, useT, heading } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#E3D5C2", paper: "#F2EADF", ink: "#2E2620", mute: "#857668", soft: "#F9F4EC", line: "rgba(46,38,32,.14)",
  a: "#A8624A", a2: "#E9B48C", a3: "#7E4433", dark: "#2E2620", hl: "#A8624A", em: true,
  hf: '"Instrument Serif", Georgia, serif', hw: 400, up: false, ls: "-0.02em", lh: 0.92, bf: '"Karla", system-ui, sans-serif',
  r: 28, navDark: true, star: "◌", logoF: '"Instrument Serif", Georgia, serif',
  panel: "radial-gradient(ellipse at 80% 0%, rgba(233,180,140,.45), transparent 55%), #2E2620",
};
const MENU = [
  { k: "soak", t: "Mineral soak", m: 30, p: 45, d: "Magnesium pool at 102 °F, then the cold plunge if you dare." },
  { k: "sauna", t: "Cedar sauna & steam", m: 30, p: 35, d: "Eucalyptus steam room and a dry cedar sauna, towels warmed." },
  { k: "massage", t: "Desert stone massage", m: 75, p: 165, d: "Warm basalt stones and a jojoba oil we press locally." },
  { k: "facial", t: "Sun-repair facial", m: 50, p: 140, d: "For Arizona skin. Vitamin C, a cooling mask, no extractions unless you ask." },
  { k: "wrap", t: "Prickly pear body wrap", m: 45, p: 120, d: "Exfoliate, wrap, rinse in the outdoor shower under the palo verde." },
  { k: "tea", t: "Tea on the terrace", m: 20, p: 0, d: "Included with everything. Sit as long as you like." },
];
const clock = (m) => { const h = Math.floor(m / 60), mm = m % 60; return `${h > 12 ? h - 12 : h}:${String(mm).padStart(2, "0")}`; };

function SunsetHero() {
  const T = useT();
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-16 pt-24 sm:px-8 lg:px-12">
      <div className="relative overflow-hidden" style={{ borderRadius: "999px 999px 32px 32px", background: "linear-gradient(180deg,#E9B48C 0%,#E7C7A6 45%,#F2EADF 100%)" }}>
        <motion.div initial={{ y: 120 }} animate={{ y: 0 }} transition={{ duration: 2.2, ease }} className="absolute left-1/2 top-[32%] h-44 w-44 -translate-x-1/2 rounded-full sm:h-64 sm:w-64" style={{ background: "#F6D9A8", boxShadow: "0 0 120px 40px rgba(246,217,168,.6)" }} />
        <svg viewBox="0 0 1200 300" className="relative mt-[34vh] block w-full sm:mt-[40vh]" preserveAspectRatio="none" aria-hidden="true"><path d="M0 220 L180 140 L300 190 L460 90 L640 200 L800 120 L980 210 L1200 130 L1200 300 L0 300Z" fill="#C98B67" opacity=".55" /><path d="M0 260 L220 200 L420 250 L620 180 L860 250 L1060 200 L1200 240 L1200 300 L0 300Z" fill="#A8624A" opacity=".75" /></svg>
        <div className="absolute inset-x-0 top-[14%] text-center"><p className="text-[12px] uppercase tracking-[0.3em]" style={{ color: T.ink }}>McDowell foothills · Scottsdale</p></div>
      </div>
      <div className="relative -mt-24 grid gap-8 px-2 sm:-mt-36 lg:grid-cols-12">
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.2 }} className="text-[15vw] lg:col-span-8 sm:text-[110px] lg:text-[140px]" style={heading(T)}>An afternoon <em style={{ color: T.a }}>with nowhere</em> to be.</motion.h1>
        <div className="self-end lg:col-span-4"><p className="text-[17px] leading-relaxed" style={{ color: T.mute }}>A day spa with twelve treatment rooms, a mineral pool, and no phones past the front desk. Open daily 9 am – 8 pm.</p><div className="mt-6"><Btn href="#afternoon">Plan my afternoon</Btn></div></div>
      </div>
    </section>
  );
}
function Planner() {
  const T = useT(); const [pick, setPick] = useState(["soak", "massage", "tea"]);
  const chosen = MENU.filter((x) => pick.includes(x.k)); const mins = chosen.reduce((s, x) => s + x.m, 0); const price = chosen.reduce((s, x) => s + x.p, 0);
  const toggle = (k) => setPick(pick.includes(k) ? pick.filter((x) => x !== k) : [...pick, k]); let t = 13 * 60;
  return (
    <Sec id="afternoon">
      <Heading kicker="Build it yourself" a="Plan your" b="afternoon" sub="Pick what you'd like. We'll put it in the right order and tell you when you'll finish." />
      <div className="mx-auto mt-14 grid max-w-[1300px] gap-6 lg:grid-cols-[1.1fr_1fr]">
        <ul className="grid gap-2 sm:grid-cols-2">{MENU.map((x) => { const on = pick.includes(x.k); return (
          <li key={x.k}><button type="button" onClick={() => toggle(x.k)} className="h-full w-full p-5 text-left transition" style={{ borderRadius: T.r - 6, ...(on ? { background: T.ink, color: T.soft } : { background: T.soft }) }}>
            <span className="flex items-baseline justify-between gap-2"><span className="text-[26px]" style={{ fontFamily: T.hf }}>{x.t}</span><span className="text-[13px] opacity-70">{x.m} min</span></span>
            <span className="mt-2 block text-[14px] opacity-75">{x.d}</span><span className="mt-3 block text-[14px] font-medium">{x.p ? `$${x.p}` : "Included"}</span>
          </button></li>); })}</ul>
        <div className="self-start p-8 text-[#F9F4EC] lg:sticky lg:top-8" style={{ background: T.panel, borderRadius: T.r }}>
          <p className="text-[12px] uppercase tracking-[0.2em] opacity-70">Your afternoon, from 1:00 pm</p>
          <ol className="mt-6"><AnimatePresence initial={false}>{chosen.map((x) => { const s = t; t += x.m; return (
            <motion.li key={x.k} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid grid-cols-[64px_1fr] gap-3 border-t py-3" style={{ borderColor: "rgba(255,255,255,.14)" }}><span className="text-[14px]" style={{ color: T.a2 }}>{clock(s)}</span><span className="text-[22px]" style={{ fontFamily: T.hf }}>{x.t}</span></motion.li>); })}</AnimatePresence></ol>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/15"><motion.div className="h-full rounded-full" style={{ background: T.a2 }} animate={{ width: `${Math.min(100, (mins / 240) * 100)}%` }} /></div>
          <div className="mt-6 flex items-end justify-between"><p><span className="text-[52px] leading-none" style={{ fontFamily: T.hf }}>{Math.floor(mins / 60)}h {mins % 60}m</span><span className="block text-[13px] opacity-70">finishing around {clock(13 * 60 + mins)} pm</span></p><p className="text-right"><span className="text-[44px] leading-none" style={{ fontFamily: T.hf }}>${price}</span><span className="block text-[13px] opacity-70">gratuity not included</span></p></div>
          <a href="#book" className="mt-8 block py-4 text-center text-[15px]" style={{ background: T.soft, color: T.ink, borderRadius: 999, opacity: chosen.length ? 1 : 0.4 }}>Request this afternoon</a>
        </div>
      </div>
    </Sec>
  );
}

export default function Spa({ site }) {
  return (
    <Pro theme={T} site={site} brand="Stillwater" nav={[["Afternoon", "#afternoon"], ["The house", "#house"], ["Rooms", "#work"], ["Visit", "#book"]]} cta="Book">
      <SunsetHero />
      <Marquee items={["Mineral pool 102 °F", "Cedar sauna", "Desert stone massage", "Prickly pear wrap", "Tea on the terrace", "No phones"]} />
      <Planner />
      <Story id="house" h={{ a: "Built around", b: "the light", sub: "\u201CEvery room faces east, so the afternoons stay cool and the stone stays warm.\u201D \u2014 Lena Ortiz, founder, licensed massage therapist since 2004" }} img="1544367567-0f2fcb009e0b" img2="1599901860904-17e6ed7083a0" stats={[[{ to: 12 }, "treatment rooms"], ["102 °F", "mineral pool"], ["0", "phones past the desk"]]} />
      <Cards h={{ a: "Three places", b: "to do nothing" }} items={[
        { t: "The mineral pool", s: "Magnesium-rich, 102 °F, open-air under the palo verde", id: "1544367567-0f2fcb009e0b", tag: "Water" },
        { t: "The cedar rooms", s: "Dry sauna, eucalyptus steam, cold plunge at 54 °F", id: "1599901860904-17e6ed7083a0", tag: "Heat" },
        { t: "The terrace", s: "Tea, dates and a view of the McDowells until sunset", id: "1787647089849-d082bb425a4a", tag: "Rest" },
      ]} />
      <Plans h={{ a: "Days, not", b: "just treatments" }} items={[
        { n: "Water day", p: "$80", per: "per person", d: "Pool, sauna, steam and terrace.", f: ["Three hours", "Robe, sandals, locker", "Tea on the terrace"], cta: "Book a water day" },
        { n: "The afternoon", p: "$245", per: "per person", d: "What most guests choose.", f: ["Water day included", "75-min desert stone massage", "Finish by sunset"], hot: true, cta: "Book the afternoon" },
        { n: "For two", p: "$520", per: "per couple", d: "Side-by-side, in the garden suite.", f: ["Private soaking tub", "Two 75-min massages", "Sparkling wine or tea"], cta: "Book for two" },
      ]} />
      <Team h={{ a: "Hands you'll", b: "remember", cta: "Book with" }} items={[
        { n: "Lena Ortiz", r: "Founder · LMT", y: "since 2004", k: "Developed the desert stone massage. Still does four sessions a week.", id: "1780733058439-b8952315e59c", x: ["Next free", "Thu 2:00 pm"] },
        { n: "Ana Ruiz", r: "Esthetician", y: "11 years", k: "Sun-repair facials for Arizona skin. Gentle, no hard sell on products.", id: "1609371497456-3a55a205d5eb", x: ["Next free", "Today 4:30 pm"] },
        { n: "Joel Martin", r: "Massage therapist", y: "8 years", k: "Deep tissue for golfers and hikers. Firm, but asks.", id: "1600878459138-e1123b37cb30", x: ["Next free", "Sat 11:00 am"] },
      ]} />
      <Reviews h={{ a: "Guests who", b: "stayed till sunset" }} items={[
        ["No phones means no phones. I forgot what that felt like.", "Rachel P.", "Phoenix"],
        ["The planner said I'd finish at 4:05. I finished at 4:05.", "David S.", "Scottsdale"],
        ["Lena's stone massage fixed a shoulder three physios couldn't.", "Maria G.", "Tempe"],
        ["Sat on the terrace for an hour after. Nobody rushed us.", "Chris & Jen", "Chicago"],
      ]} />
      <Faq h={{ a: "Before", b: "you come" }} items={[
        ["What should I bring?", "Nothing. Robes, sandals, lockers, toiletries and hair dryers are all here."],
        ["When should I arrive?", "20 minutes early, so you can use the pool before your first treatment."],
        ["Can I bring my phone?", "To the front desk, yes. Beyond that, it stays in your locker. That's the point."],
        ["Do you sell gift cards?", "Any amount, or a whole afternoon. Emailed, and they never expire."],
      ]} />
      <Contact title={["Request an", "afternoon"]} places={[["Find us", "10200 N Scottsdale Rd\nScottsdale, AZ 85253"], ["Open", "Daily 9 am – 8 pm\nFree valet"]]} fields={[["Name"], ["Mobile", "tel"], ["Date"]]} select={["The afternoon", "Water day", "For two", "Gift card"]} button="Request booking" done="We'll text to confirm within the hour." legal="© 2026 Stillwater Day Spa · Massage licence MT-22841" socials={["IG", "G", "FB"]} />
    </Pro>
  );
}
