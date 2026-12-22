"use client";
import { useEffect, useState } from "react";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/karla/400.css";
import "@fontsource/karla/500.css";
import { motion, AnimatePresence } from "framer-motion";
import { img } from "../../work/data/photos";
import { DepthHero } from "./fx";
import { Pro, Marquee, Sec, Heading, Cards, Story, Plans, Steps, Team, Gallery, Reviews, Faq, Contact, useT } from "./pro";

const T = {
  page: "#E6DECF", paper: "#F5F0E6", ink: "#2C2A22", mute: "#7D7766", soft: "#FFFDF8", line: "rgba(44,42,34,.14)",
  a: "#7C8A6A", a2: "#D7B98A", a3: "#5D6A4E", dark: "#2C2A22", hl: "#B48A4E", em: true,
  hf: '"Cormorant Garamond", Georgia, serif', hw: 300, up: false, ls: "-0.01em", lh: 0.92, bf: '"Karla", system-ui, sans-serif',
  r: 22, star: "❦", logoF: '"Cormorant Garamond", Georgia, serif',
  panel: "radial-gradient(ellipse at 85% 0%, rgba(180,138,78,.35), transparent 55%), #2C2A22",
};
const serif = { fontFamily: T.hf };

function DateFinder() {
  const T = useT(); const [months, setMonths] = useState([]); const [m, setM] = useState(0); const [pick, setPick] = useState(null); const [guests, setGuests] = useState(120);
  useEffect(() => { const out = []; const d = new Date(); for (let i = 0; i < 12; i++) out.push(new Date(d.getFullYear(), d.getMonth() + 4 + i, 1)); setMonths(out); }, []);
  const month = months[m];
  const days = month ? Array.from({ length: 31 }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)).filter((x) => x.getMonth() === month.getMonth() && [5, 6, 0].includes(x.getDay())) : [];
  const booked = (x) => (x.getDate() * 7 + x.getMonth() * 3) % 5 < 3;
  const peak = month && [4, 5, 8, 9].includes(month.getMonth());
  const fee = (pick && pick.getDay() === 6 ? (peak ? 18500 : 14500) : peak ? 12500 : 9800) + Math.max(0, guests - 100) * 42;
  return (
    <Sec id="dates">
      <Heading kicker="Live availability" a="Is your date" b="free?" sub="Fridays, Saturdays and Sundays for the next year. Pick one to see the price." />
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2">{months.map((x, i) => <button key={i} type="button" onClick={() => { setM(i); setPick(null); }} className="shrink-0 rounded-full border px-4 py-2 text-[14px]" style={m === i ? { background: T.ink, color: T.paper, borderColor: T.ink } : { borderColor: T.line }}>{x.toLocaleDateString("en-US", { month: "short", year: "2-digit" })}</button>)}</div>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="grid grid-cols-3 content-start gap-2 sm:grid-cols-4">{days.map((x) => { const b = booked(x); const on = pick && +pick === +x; return (
          <button key={+x} type="button" disabled={b} onClick={() => setPick(x)} className="rounded-[14px] border p-4 text-left transition disabled:cursor-not-allowed" style={on ? { background: T.a, color: "#fff", borderColor: T.a } : b ? { borderColor: T.line, opacity: 0.35, textDecoration: "line-through" } : { borderColor: T.line, background: "#fff" }}>
            <span className="block text-[12px] uppercase tracking-[0.15em]">{x.toLocaleDateString("en-US", { weekday: "short" })}</span><span className="text-[34px] font-light leading-none" style={serif}>{x.getDate()}</span><span className="block text-[12px]">{b ? "Booked" : "Available"}</span>
          </button>); })}</div>
        <div className="self-start p-8 text-[#F5F0E6]" style={{ background: T.panel, borderRadius: 24 }}>
          <p className="text-[12px] uppercase tracking-[0.2em] opacity-60">{pick ? pick.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "Pick a date"}</p>
          <label className="mt-6 block text-[14px]">Guests: {guests}<input type="range" min={40} max={220} step={10} value={guests} onChange={(e) => setGuests(+e.target.value)} className="mt-3 w-full accent-[#B48A4E]" /></label>
          <AnimatePresence mode="wait"><motion.p key={fee} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 text-[60px] font-light leading-none" style={serif}>${fee.toLocaleString()}</motion.p></AnimatePresence>
          <p className="mt-2 text-[14px] opacity-70">Venue for the weekend: Friday rehearsal, Saturday wedding, Sunday brunch. {peak ? "Peak season." : "Off-peak."} Catering separate, from $95 a head.</p>
          <a href="#book" className="mt-8 block w-full rounded-full py-4 text-center text-[14px] uppercase tracking-[0.15em]" style={{ background: T.hl, color: "#fff", opacity: pick ? 1 : 0.4 }}>Hold this date for 7 days</a>
        </div>
      </div>
    </Sec>
  );
}

export default function Venue({ site }) {
  return (
    <Pro theme={T} site={site} brand={<em>The Orchard</em>} nav={[["Dates", "#dates"], ["Grounds", "#grounds"], ["Packages", "#pricing"], ["Visit", "#book"]]} cta="Check a date">
      <DepthHero id="top" src={img("1510076857177-7470076d4098", 2400)} cut={60} className="h-[100svh] min-h-[660px]" textClass="top-[18%] text-center text-white" overlay="linear-gradient(180deg, rgba(30,26,18,.4), transparent 50%)">
        <p className="text-[13px] uppercase tracking-[0.4em]">Napa Valley · est. 1911</p>
        <h1 className="mt-4 text-[22vw] font-light uppercase leading-[0.8] tracking-[0.02em] sm:text-[18vw]" style={serif}>Orchard</h1>
        <p className="mt-4 text-[22px] italic sm:text-[28px]" style={serif}>one wedding a weekend, under 300 apple trees</p>
      </DepthHero>
      <Marquee items={["Gravenstein rows", "1911 packing barn", "Bonfire", "Sunday brunch", "One wedding a weekend", "Rain plan included"]} />
      <DateFinder />
      <Cards id="grounds" h={{ a: "Four places", b: "on the farm", sub: "Ceremony between the trees, dinner in the barn, dancing until 11, then the bonfire." }} items={[
        { t: "The rows", s: "Ceremony for up to 220 under the Gravensteins", id: "1712314947761-a8d718bd8c32", tag: "Ceremony" },
        { t: "The packing barn", s: "Long tables, festoon lights, original 1911 beams", id: "1761114905078-163aa92141c8", tag: "Dinner" },
        { t: "The fire pit", s: "S'mores, blankets and the last song at 11", id: "1510076857177-7470076d4098", tag: "Late" },
      ]} />
      <Story h={{ a: "Four generations,", b: "one wedding a weekend", sub: "\u201CWe only host one wedding a weekend, so it's your farm from Friday to Sunday.\u201D \u2014 Hattie Lund, fourth-generation owner" }} img="1712314947761-a8d718bd8c32" img2="1761114905078-163aa92141c8" stats={[["1911", "family farm"], ["300", "apple trees"], ["1", "wedding a weekend"]]} />
      <Plans h={{ a: "Weekend", b: "packages" }} items={[
        { n: "Off-peak", p: "$9,800", per: "Fri–Sun", d: "Nov–Mar, Sundays year-round.", f: ["Rehearsal, wedding & brunch", "Up to 100 guests", "Tables, chairs, lighting"], cta: "Check dates" },
        { n: "Peak Saturday", p: "$18,500", per: "Fri–Sun", d: "May, June, Sept, Oct.", f: ["Everything in Off-peak", "Bridal cottage for 3 nights", "Day-of coordinator"], hot: true, cta: "Check dates" },
        { n: "Elopement", p: "$3,200", per: "weekday", d: "Up to 20 guests.", f: ["Ceremony in the rows", "Dinner for 20 in the barn", "Photographer for 2 hours"], cta: "Ask us" },
      ]} />
      <Steps h={{ a: "From first visit", b: "to last dance" }} items={[["Any Sunday", "Visit the farm", "Walk the rows with Hattie. Cider in the barn after."], ["7 days", "Hold a date", "Free hold while you think it over."], ["10 months out", "Plan", "Monthly calls with our coordinator, Rosa."], ["The day", "Get married", "We handle set-up, timing and the bonfire."]]} />
      <Team h={{ a: "The family", b: "and Rosa", cta: "Write to" }} items={[
        { n: "Hattie Lund", r: "Owner", y: "4th generation", k: "Grew up in the packing barn. Gives every tour herself.", id: "1780733058439-b8952315e59c", x: ["Tours", "Sundays 11 am"] },
        { n: "Rosa Delgado", r: "Wedding coordinator", y: "240 weddings", k: "Runs every wedding day. Carries safety pins, tissues and a lighter.", id: "1585240975858-7264fd020798", x: ["Replies", "within a day"] },
        { n: "Will Lund", r: "Farm & bonfire", y: "5th generation", k: "Builds the bonfire. Has opinions about apple varieties.", id: "1771594836586-837aa05be563", x: ["Ask about", "Cider"] },
      ]} />
      <Gallery h={{ a: "Real", b: "weddings" }} handle="@theorchardnapa" ids={["1510076857177-7470076d4098", "1712314947761-a8d718bd8c32", "1761114905078-163aa92141c8", "1510076857177-7470076d4098", "1712314947761-a8d718bd8c32", "1761114905078-163aa92141c8", "1558904541-efa843a96f01", "1734079692079-aae7e24a7035"]} />
      <Reviews h={{ a: "Couples,", b: "a year later" }} items={[
        ["Having the whole farm for the weekend made it feel like ours.", "Emma & Josh", "June 2026"],
        ["Rosa noticed my dad was nervous and walked him through his speech.", "Priya & Sam", "September 2025"],
        ["The bonfire at the end was the best part. Everyone still talks about it.", "Liz & Mara", "October 2025"],
        ["It rained. The barn was magic anyway.", "Ben & Tomás", "May 2026"],
      ]} />
      <Faq h={{ a: "Planning", b: "questions" }} items={[
        ["What if it rains?", "The ceremony moves into the barn, which seats 220. We'll decide together at 10 am."],
        ["Can we bring our own caterer?", "Yes, from our list of six, or your own with insurance and a $500 kitchen fee."],
        ["Is there accommodation?", "The bridal cottage sleeps 6. We have a block at two inns in Calistoga, 8 minutes away."],
        ["What's the deposit?", "30% to confirm the date, refundable until 9 months out."],
      ]} />
      <Contact title={["Come and walk", "the rows"]} places={[["Farm", "4410 Petrified Forest Rd\nCalistoga, CA 94515"], ["Tours", "Sundays 11 am & 2 pm\nBy appointment"]]} fields={[["Your names"], ["Email", "email"], ["Rough date"]]} select={["Wedding", "Elopement", "Private event"]} button="Book a tour" done="Hattie will reply to set up your Sunday tour." legal="The Orchard at Lund Farm LLC" socials={["IG", "PI", "G"]} />
    </Pro>
  );
}
