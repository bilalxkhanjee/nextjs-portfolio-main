"use client";
import { useState } from "react";
import "@fontsource/young-serif/400.css";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/600.css";
import { motion, AnimatePresence } from "framer-motion";
import { Float } from "./fx";
import { Pro, Marquee, Sec, Heading, Steps, Story, Team, Gallery, Reviews, Faq, Contact, Btn, Reveal, useT, heading } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#DCCBB1", paper: "#EADDC7", ink: "#3A2318", mute: "#8A7462", soft: "#F2E8D8", line: "rgba(58,35,24,.16)",
  a: "#DF5530", a2: "#F0A23B", dark: "#3A2318", on: "#F6EFE2", hf: '"Young Serif", Georgia, serif', hw: 400, up: false, ls: "-0.02em", lh: 0.98,
  bf: '"Hanken Grotesk", system-ui, sans-serif', r: 22, navDark: true, star: "☕", logoF: '"Young Serif", Georgia, serif',
  panel: "radial-gradient(ellipse at 90% 100%, rgba(223,85,48,.5), transparent 55%), #3A2318",
};
const COFFEES = [
  { n: "Kii", o: "Kirinyaga, Kenya", by: "Kii Factory, 650 smallholders", alt: "1,800 m", pr: "Washed", notes: ["blackcurrant", "grapefruit", "brown sugar"], col: "#C9473A", roast: "Light" },
  { n: "La Esperanza", o: "Huila, Colombia", by: "Familia Peña", alt: "1,750 m", pr: "Honey", notes: ["red apple", "caramel", "cacao"], col: "#E09A3B", roast: "Medium" },
  { n: "Night Shift", o: "Brazil & Sumatra blend", by: "Our house espresso", alt: "1,100–1,500 m", pr: "Natural / Wet-hulled", notes: ["dark chocolate", "molasses", "cedar"], col: "#3A2318", roast: "Dark" },
];
const BREW = [["Filter / pour-over", "Medium-fine"], ["Espresso", "Fine"], ["French press", "Coarse"], ["Whole bean", "I grind myself"]];
const Logo = () => <svg width="28" height="28" viewBox="0 0 30 30" aria-hidden="true"><path d="M15 3c4 6-4 8 0 14 2-3 5-3 5 2a6 6 0 1 1-12 0c0-6 5-9 7-16Z" fill="#DF5530" /></svg>;

function Bag({ c, size = 150 }) {
  return (
    <svg viewBox="0 0 120 174" style={{ width: size }} className="h-auto" aria-label={`${c.n} coffee bag`}>
      <path d="M14 18 L106 18 L112 166 Q60 172 8 166 Z" fill="#F3E9D8" stroke="#3A2318" strokeWidth="2" />
      <path d="M14 18 L22 6 L98 6 L106 18" fill="#E5D6BE" stroke="#3A2318" strokeWidth="2" />
      <rect x="22" y="48" width="76" height="86" rx="4" fill={c.col} />
      <circle cx="60" cy="74" r="14" fill="none" stroke="#F3E9D8" strokeWidth="2" />
      <path d="M60 62c3 5-3 6 0 11 1.5-2 4-2 4 1.5a4 4 0 1 1-8 0c0-4.5 3-6.5 4-12.5Z" fill="#F3E9D8" />
      <text x="60" y="106" textAnchor="middle" fontSize="13" fill="#F3E9D8" fontFamily="Young Serif">{c.n.length > 9 ? c.n.split(" ").slice(-1)[0] : c.n}</text>
      <text x="60" y="122" textAnchor="middle" fontSize="7" fill="#F3E9D8" letterSpacing="1">{c.roast.toUpperCase()} · 340 G</text>
      <text x="60" y="152" textAnchor="middle" fontSize="7" fill="#3A2318" letterSpacing="1.5">EMBER · PORTLAND</text>
    </svg>
  );
}
function BagHero() {
  const T = useT();
  return (
    <section id="top" className="relative grid min-h-[100svh] items-center gap-10 overflow-hidden px-4 pb-14 pt-28 sm:px-8 lg:grid-cols-2 lg:px-12">
      <div>
        <motion.p initial={{ opacity: 0, rotate: -6 }} animate={{ opacity: 1, rotate: -2 }} className="inline-block px-3 py-1 text-[13px] font-semibold" style={{ background: T.a, color: T.on, borderRadius: 6 }}>Roasted Tuesday · shipped Wednesday</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }} className="mt-6 text-[13vw] sm:text-[80px] lg:text-[92px]" style={heading(T)}>Coffee from people we&rsquo;ve met, roasted in a garage in Sellwood.</motion.h1>
        <p className="mt-6 max-w-lg text-[18px] leading-relaxed" style={{ color: T.mute }}>Three coffees a month, bought directly and paid for properly — $5.10 a pound on average last year, published. Delivered the week it was roasted.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Btn href="#subscribe">Build my subscription</Btn><Btn href="#coffees" solid={false}>This month&rsquo;s coffees</Btn></div>
      </div>
      <div className="relative h-[480px] lg:h-[620px]">
        <div className="absolute inset-[8%] rounded-full" style={{ background: `radial-gradient(closest-side, ${T.a2}88, transparent)` }} />
        {COFFEES.map((c, i) => <motion.div key={c.n} initial={{ opacity: 0, y: 80, rotate: [-8, 3, 10][i] * 2 }} animate={{ opacity: 1, y: 0, rotate: [-8, 3, 10][i] }} transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 120, damping: 14 }} className="absolute" style={{ left: ["8%", "34%", "60%"][i], top: ["22%", "8%", "26%"][i] }}><Float amp={8 + i * 2} dur={6 + i}><Bag c={c} size={i === 1 ? 210 : 170} /></Float></motion.div>)}
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-6 px-6 py-4 shadow-xl" style={{ background: T.soft, borderRadius: 999 }}>{[["$5.10", "/lb paid to farms"], ["8 days", "max from roast"], ["3", "coffees a month"]].map(([a, b]) => <div key={a} className="text-center"><p className="text-[22px]" style={heading(T)}>{a}</p><p className="text-[11px]" style={{ color: T.mute }}>{b}</p></div>)}</div>
      </div>
    </section>
  );
}
function Coffees() {
  const T = useT();
  return (
    <Sec id="coffees">
      <Heading kicker="December" a="This month's" b="three coffees" sub="Every bag lists the producer, altitude and process. We visited two of these farms this year." />
      <div className="mx-auto mt-14 grid max-w-[1240px] gap-4 md:grid-cols-3">{COFFEES.map((c, i) => (
        <Reveal key={c.n} d={i * 0.08}><div className="group h-full p-6 transition hover:-translate-y-2" style={{ background: i === 1 ? T.dark : T.soft, color: i === 1 ? T.on : T.ink, borderRadius: T.r + 4 }}>
          <div className="grid place-items-center py-4"><Bag c={c} size={130} /></div>
          <p className="text-[30px]" style={heading(T)}>{c.n}</p><p className="text-[14px] opacity-70">{c.o}</p>
          <dl className="mt-5 grid grid-cols-2 gap-3 text-[13px]">{[["Producer", c.by], ["Altitude", c.alt], ["Process", c.pr], ["Roast", c.roast]].map(([k, v]) => <div key={k}><dt className="opacity-60">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
          <div className="mt-5 flex flex-wrap gap-1.5">{c.notes.map((n) => <span key={n} className="px-3 py-1 text-[12px]" style={{ borderRadius: 999, background: i === 1 ? "rgba(255,255,255,.1)" : T.paper }}>{n}</span>)}</div>
        </div></Reveal>))}</div>
    </Sec>
  );
}
function Builder() {
  const T = useT(); const [brew, setBrew] = useState(0); const [cups, setCups] = useState(2); const [pick, setPick] = useState(0);
  const grams = cups * 15 * 14; const bag = grams <= 340 ? "340 g bag" : grams <= 700 ? "2 × 340 g bags" : "1 kg bag"; const price = grams <= 340 ? 19 : grams <= 700 ? 36 : 48;
  return (
    <section id="subscribe" className="px-2 py-2 sm:px-3">
      <div className="grid gap-10 px-5 py-20 sm:px-12 lg:grid-cols-[1.1fr_.9fr]" style={{ background: T.panel, color: T.on, borderRadius: T.r + 10 }}>
        <div>
          <Heading light center={false} a="How do" b="you drink it?" sub="Three answers. We'll work out the bag, grind and how often." />
          <p className="mt-10 text-[12px] font-semibold uppercase tracking-[0.12em] opacity-70">1 · How you brew</p>
          <div className="mt-3 flex flex-wrap gap-2">{BREW.map(([b], i) => <button key={b} type="button" onClick={() => setBrew(i)} className="px-4 py-2.5 text-[14px]" style={{ borderRadius: 999, ...(brew === i ? { background: T.on, color: T.ink } : { background: "rgba(255,255,255,.1)" }) }}>{b}</button>)}</div>
          <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.12em] opacity-70">2 · Cups a day · {cups}</p>
          <input type="range" min="1" max="5" value={cups} onChange={(e) => setCups(+e.target.value)} className="mt-3 w-full max-w-md accent-[#F0A23B]" />
          <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.12em] opacity-70">3 · Which coffee</p>
          <div className="mt-3 flex flex-wrap gap-2">{[...COFFEES.map((c) => c.n), "Rotate all three"].map((n, i) => <button key={n} type="button" onClick={() => setPick(i)} className="px-4 py-2.5 text-[14px]" style={{ borderRadius: 999, ...(pick === i ? { background: T.on, color: T.ink } : { background: "rgba(255,255,255,.1)" }) }}>{n}</button>)}</div>
        </div>
        <div className="flex flex-col justify-between p-7" style={{ background: T.soft, color: T.ink, borderRadius: T.r + 4 }}>
          <div className="grid place-items-center"><AnimatePresence mode="wait"><motion.div key={pick} initial={{ y: -40, opacity: 0, rotate: -6 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ y: 40, opacity: 0 }} transition={{ type: "spring", stiffness: 200, damping: 16 }}><Bag c={COFFEES[pick % 3]} size={150} /></motion.div></AnimatePresence></div>
          <div className="mt-6">
            <AnimatePresence mode="wait"><motion.p key={price} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[64px]" style={heading(T)}>${price}</motion.p></AnimatePresence>
            <p className="text-[15px]" style={{ color: T.mute }}>{bag}, ground {BREW[brew][1].toLowerCase()}, every 2 weeks. Free shipping. Skip or cancel any time.</p>
            <a href="#book" className="mt-6 block py-4 text-center text-[15px] font-semibold" style={{ background: T.a, color: T.on, borderRadius: 999 }}>Start — first bag ships Wednesday</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Coffee({ site }) {
  return (
    <Pro theme={T} site={site} logo={<Logo />} brand="Ember" nav={[["This month", "#coffees"], ["Subscribe", "#subscribe"], ["Brew guide", "#process"], ["Café", "#book"]]} cta="Subscribe">
      <BagHero />
      <Marquee items={["Kirinyaga", "Huila", "Sumatra", "Washed", "Honey", "Natural", "$5.10 / lb", "Roasted Tuesday"]} />
      <Coffees />
      <Builder />
      <Steps id="process" h={{ a: "Our pour-over,", b: "written down" }} items={[["0:00", "22 g, medium-fine", "Rinse the filter with hot water. 350 g of water just off the boil."], ["0:00–0:45", "Bloom", "60 g of water. Wait. Watch it bubble — that's CO₂ leaving."], ["0:45–2:00", "Pour in circles", "Slowly to 350 g. Keep the level steady."], ["3:15", "Done", "If it ran faster, grind finer. Slower, coarser."]]} />
      <Story h={{ a: "We publish", b: "what we pay", sub: "Last year we paid farms an average of $5.10 a pound — more than double the commodity price. The full list, farm by farm, is on the wall in the café." }} img="1511537190424-bbbab87ac5eb" img2="1561986810-4f3ba2f46ceb" points={[["Direct from 9 farms", "Bought on visits, not through a broker's catalogue."], ["Roasted on a 15 kg Diedrich", "In a garage on SE 13th. Tuesdays only."], ["Compostable bags", "Kraft paper and a plant-based liner. The valve too."]]} stats={[["$5.10", "per lb, avg."], [{ to: 9 }, "farms"], ["2,300", "subscribers"]]} />
      <Team h={{ a: "Three people", b: "and a roaster", cta: "Say hi to" }} items={[
        { n: "Nia Okoro", r: "Roaster & owner", y: "since 2017", k: "Started roasting in her garage. Visits Kenya every February.", id: "1494790108377-be9c29b29330", x: ["Roasts", "Tuesdays, 5 am"] },
        { n: "Sam Whitfield", r: "Green buyer", y: "Q grader", k: "Cups 400 samples a year to choose three a month.", id: "1771594836586-837aa05be563", x: ["Favourite", "Kii, washed"] },
        { n: "Ruth Alvarez", r: "Café", y: "head barista", k: "Runs the café and will tell you exactly how to fix your home espresso.", id: "1764971591006-b6eb67a8f0cb", x: ["On bar", "Wed–Sun"] },
      ]} />
      <Gallery h={{ a: "From the", b: "garage" }} handle="@emberroasters" ids={["1511537190424-bbbab87ac5eb", "1561986810-4f3ba2f46ceb", "1537130508299-46ab547b4be3", "1683771419613-0a608d8f5cf6", "1579005007697-75b2fe2c88e7", "1675005881989-9455fd3780c6", "1511537190424-bbbab87ac5eb", "1561986810-4f3ba2f46ceb"]} />
      <Reviews h={{ a: "Subscribers", b: "since day one" }} items={[
        ["The Kii tastes like blackcurrant jam. I didn't believe the bag until I tasted it.", "Hannah P.", "Portland"],
        ["Always arrives within a week of roast. You can taste the difference.", "Marco D.", "Seattle"],
        ["Skipping a delivery is one tap. No email asking me to stay.", "Kate W.", "Denver"],
        ["Ruth fixed my sour espresso in two messages.", "Leo T.", "Oakland"],
      ]} />
      <Faq h={{ a: "Good", b: "questions" }} items={[
        ["When will my coffee arrive?", "We roast Tuesday and ship Wednesday. West Coast in 1–2 days, East Coast 3–4."],
        ["Can I pause or skip?", "Yes, from your account or by replying to any shipping email. No fees, no questions."],
        ["Which grind should I choose?", "Whole bean if you have a grinder. Otherwise pick your brew method and we'll grind for it."],
        ["Do you ship outside the US?", "Not yet. Canada is coming in spring."],
      ]} />
      <Contact title={["Come to", "the café"]} places={[["Café", "8016 SE 13th Ave\nPortland, OR 97202"], ["Open", "Wed–Sun 7–3\nCuppings Sat 10 am"]]} fields={[["Name"], ["Email", "email"]]} select={["Start a subscription", "Wholesale for my café", "Gift a subscription"]} button="Get started" done="Your first bag ships Wednesday." legal="Ember Roasters LLC © 2026" socials={["IG", "YT", "G"]} />
    </Pro>
  );
}
