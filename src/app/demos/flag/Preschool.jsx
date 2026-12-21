"use client";
import { useState } from "react";
import "@fontsource/baloo-2/500.css";
import "@fontsource/baloo-2/700.css";
import "@fontsource/caveat/600.css";
import "@fontsource-variable/nunito";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Hero, Marquee, Sec, Heading, Services, Team, Steps, Gallery, Reviews, Faq, Contact, useT, heading } from "./pro";

const T = {
  page: "#F3E5CC", paper: "#FFF7EA", ink: "#2B3A2F", mute: "#6E7A6F", soft: "#FFFDF8", line: "rgba(43,58,47,.14)",
  a: "#4F7A5A", a2: "#F2B33D", a3: "#E86F52", dark: "#2B3A2F", hl: "#E86F52",
  hf: '"Baloo 2", system-ui, sans-serif', hw: 700, up: false, ls: "-0.02em", lh: 0.95, bf: '"Nunito Variable", system-ui, sans-serif',
  r: 30, navDark: true, kicker: "Places for February 2027 · Free Kinder for 3 & 4", star: "✿", btnDark: false, lastAccent: true,
  heroBg: "linear-gradient(180deg,#FFF1D9,#FFF7EA)", panel: "radial-gradient(ellipse at 90% 100%, rgba(242,179,61,.45), transparent 55%), #4F7A5A",
};
const hand = { fontFamily: '"Caveat", cursive' };
const DAY = [
  [7.5, "Doors open", "Breakfast for early arrivals — porridge, fruit, toast.", "#F2B33D"],
  [9, "Morning circle", "Songs, the weather, and who has a loose tooth.", "#E86F52"],
  [9.5, "Outside", "The veggie patch, the mud kitchen and the big climbing tree.", "#4F7A5A"],
  [11.5, "Lunch", "Cooked here by Sandra. The menu goes home every Friday.", "#F2B33D"],
  [12.5, "Rest", "Sleep or quiet books. Nobody has to sleep.", "#7FB3C6"],
  [14, "Projects", "This term: building a bug hotel and a cardboard tram.", "#E86F52"],
  [16, "Afternoon tea & home time", "Pick up any time until 6. We'll tell you how their day went.", "#4F7A5A"],
];
const fmt = (h) => `${Math.floor(h) > 12 ? Math.floor(h) - 12 : Math.floor(h)}:${h % 1 ? "30" : "00"} ${h >= 12 ? "pm" : "am"}`;

function DaySlider() {
  const T = useT(); const [t, setT] = useState(9.5); const cur = [...DAY].reverse().find((d) => t >= d[0]) || DAY[0];
  const p = (t - 7.5) / 9; const x = 10 + p * 580; const y = 150 - Math.sin(p * Math.PI) * 140;
  return (
    <Sec id="day">
      <Heading kicker="A day at Little Oaks" a="Slide through" b="a day" sub="Drag the sun. This is what your child is doing at that time, most days." />
      <div className="mx-auto mt-12 grid max-w-[1240px] items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr]" style={{ background: T.soft, borderRadius: T.r + 6 }}>
        <div>
          <div className="relative h-40">
            <svg viewBox="0 0 600 160" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true"><path d="M10 150 Q 300 -40 590 150" fill="none" stroke={T.line} strokeWidth="2" strokeDasharray="6 8" /></svg>
            <motion.div className="absolute" animate={{ left: `${(x / 600) * 100}%`, top: `${(y / 160) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 18 }} style={{ x: "-50%", y: "-50%" }}>
              <svg width="56" height="56" viewBox="0 0 52 52" aria-hidden="true">{Array.from({ length: 8 }).map((_, i) => <line key={i} x1="26" y1="26" x2={26 + 24 * Math.cos((i * Math.PI) / 4)} y2={26 + 24 * Math.sin((i * Math.PI) / 4)} stroke="#F2B33D" strokeWidth="3" strokeLinecap="round" />)}<circle cx="26" cy="26" r="13" fill="#F2B33D" /></svg>
            </motion.div>
          </div>
          <input type="range" min={7.5} max={16.5} step={0.5} value={t} onChange={(e) => setT(+e.target.value)} className="mt-2 w-full accent-[#4F7A5A]" aria-label="Time of day" />
          <div className="mt-2 flex justify-between text-[14px]" style={{ color: T.mute }}><span>7:30 am</span><span>12 pm</span><span>4:30 pm</span></div>
        </div>
        <AnimatePresence mode="wait"><motion.div key={cur[1]} initial={{ opacity: 0, y: 14, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="p-8" style={{ background: cur[3] + "33", borderRadius: T.r }}>
          <p className="text-[30px]" style={{ ...hand, color: T.mute }}>{fmt(t)}</p>
          <p className="mt-1 text-[40px]" style={heading(T)}>{cur[1]}</p>
          <p className="mt-3 text-[17px] leading-relaxed">{cur[2]}</p>
        </motion.div></AnimatePresence>
      </div>
    </Sec>
  );
}
function Fees() {
  const T = useT(); const [income, setIncome] = useState(120000); const [days, setDays] = useState(3);
  const fee = 142; const ccs = Math.max(0, Math.min(90, 90 - Math.max(0, Math.ceil((income - 83280) / 5000)))); const gap = fee - Math.min(fee, 142.9) * (ccs / 100);
  return (
    <section id="fees" className="px-2 py-2 sm:px-3">
      <div className="grid gap-10 px-5 py-20 text-[#FFFDF8] sm:px-12 lg:grid-cols-2" style={{ background: T.panel, borderRadius: T.r + 10 }}>
        <div>
          <Heading light center={false} a="What would it" b="actually cost?" sub="Our daily fee is $142, including meals, nappies and sunscreen. Most families pay much less after the Child Care Subsidy." />
          <label className="mt-10 block text-[17px] font-bold" style={{ fontFamily: T.hf }}>Combined family income: ${income.toLocaleString()}<input type="range" min={40000} max={400000} step={5000} value={income} onChange={(e) => setIncome(+e.target.value)} className="mt-3 w-full accent-[#F2B33D]" /></label>
          <p className="mt-8 text-[17px] font-bold" style={{ fontFamily: T.hf }}>Days a week</p>
          <div className="mt-3 flex gap-2">{[1, 2, 3, 4, 5].map((d) => <button key={d} type="button" onClick={() => setDays(d)} className="h-12 w-12 rounded-full text-[18px] font-bold" style={{ fontFamily: T.hf, ...(days === d ? { background: "#F2B33D", color: T.ink } : { background: "rgba(255,255,255,.14)" }) }}>{d}</button>)}</div>
        </div>
        <div className="self-end p-8 sm:p-10" style={{ background: T.paper, color: T.ink, borderRadius: T.r + 4 }}>
          <p className="text-[26px]" style={{ ...hand, color: T.mute }}>your estimate</p>
          <div className="mt-4 grid grid-cols-2 gap-6"><div><p className="text-[14px]" style={{ color: T.mute }}>Subsidy</p><p className="text-[48px]" style={heading(T)}>{ccs}%</p></div><div><p className="text-[14px]" style={{ color: T.mute }}>You pay per day</p><p className="text-[48px]" style={heading(T)}>${gap.toFixed(2)}</p></div></div>
          <div className="mt-8 border-t pt-6" style={{ borderColor: T.line }}><p className="text-[14px]" style={{ color: T.mute }}>Per fortnight, {days} {days === 1 ? "day" : "days"} a week</p><p className="text-[72px]" style={heading(T, { color: T.a })}>${(gap * days * 2).toFixed(0)}</p></div>
          <p className="mt-6 text-[13px]" style={{ color: T.mute }}>An estimate only, using 2026 subsidy rates. Your real rate comes from Centrelink. We&rsquo;ll help you apply.</p>
        </div>
      </div>
    </section>
  );
}
const Logo = () => <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="13" r="10" fill="#4F7A5A" /><rect x="14.5" y="18" width="3" height="11" rx="1.5" fill="#8A5A3C" /><circle cx="12" cy="11" r="2" fill="#F2B33D" /></svg>;

export default function Preschool({ site }) {
  return (
    <Pro theme={T} site={site} logo={<Logo />} brand="Little Oaks" nav={[["A day", "#day"], ["Fees", "#fees"], ["Educators", "#team"], ["Tours", "#book"]]} cta="Book a tour">
      <Hero v="split" title={["A big backyard,", "muddy boots", "and teachers who stay."]} img="1509062522246-3755977927d7" img2="1577896851231-70ef18881754"
        sub="A not-for-profit early learning centre in Brunswick for 62 children aged 6 weeks to 5 years. Open 7:30 to 6, 50 weeks a year."
        ctas={[["Book a Saturday tour", "#book"], ["What would it cost?", "#fees"]]}
        stats={[["Exceeding", "National Quality Standard"], [{ to: 8, s: " yrs" }, "average educator tenure"], ["1:4", "ratio in the nursery"]]}
        chips={[["☀", "Outside by 9:30", "rain or shine"], ["🍲", "Lentil bolognese", "Sandra, Wednesdays"]]} />
      <Marquee items={["Mud kitchen", "Veggie patch", "Climbing tree", "Kinder program", "Cooked lunch", "Bug hotel", "Nappies included"]} />
      <DaySlider />
      <Services v="light" h={{ a: "Rooms for", b: "every age" }} items={[
        { t: "Nursery", d: "6 weeks – 18 months. 12 babies, 3 educators. Their own sleep room.", p: "1 : 4 ratio" },
        { t: "Toddlers", d: "18 months – 3 years. Lots of outside, first friendships, first scissors.", p: "1 : 5 ratio" },
        { t: "Kinder", d: "3 – 5 years. Funded Kinder program, 15 hours free, led by a qualified teacher.", p: "Free Kinder" },
        { t: "School-ready", d: "The final year: reading readiness, school visits and a graduation in December.", p: "4 – 5 years" },
      ]} />
      <Fees />
      <Team h={{ a: "The", b: "grown-ups", cta: "Meet" }} items={[
        { n: "Mel Cartwright", r: "Centre director", y: "11 years here", k: "Knows every child's name and their dog's name.", id: "1573497019940-1c28c88b4f3e", x: ["Tours", "Saturdays 10 am"] },
        { n: "Arjun Mehta", r: "Kinder teacher", y: "7 years", k: "Bachelor of Early Childhood. Brings his guitar on Fridays.", id: "1600878459138-e1123b37cb30", x: ["Room", "Kinder"] },
        { n: "Sandra Lucas", r: "Cook", y: "9 years", k: "Cooks everything here. Famous for her lentil bolognese.", id: "1780733058439-b8952315e59c", x: ["Menu", "Sent home Fridays"] },
        { n: "Lily Tran", r: "Nursery lead", y: "5 years", k: "The babies' room, and very good at peekaboo.", id: "1764971591006-b6eb67a8f0cb", x: ["Room", "Nursery"] },
      ]} />
      <Steps h={{ a: "Starting", b: "at Little Oaks" }} items={[["Saturday", "Come for a tour", "Bring the kids. Mel shows you round; they try the mud kitchen."], ["Same week", "Join the waitlist", "Free. We tell you honestly how long it'll be."], ["2 weeks before", "Settling visits", "Three short visits with you there, then without."], ["Day one", "First day", "We send photos at 11 and 3. You'll get the story at pick-up."]]} />
      <Gallery h={{ a: "This week", b: "outside" }} ids={["1509062522246-3755977927d7", "1577896851231-70ef18881754", "1780844824566-2fb198a6b93c", "1509062522246-3755977927d7", "1577896851231-70ef18881754", "1780844824566-2fb198a6b93c", "1515378960530-7c0da6231fb1", "1513258496099-48168024aec0"]} />
      <Reviews h={{ a: "Parents,", b: "at pick-up" }} items={[
        ["Same educators for three years. Our daughter calls Lily her best friend.", "Emma & Dan", "Brunswick"],
        ["The photos at 11 and 3 got me through my first week back at work.", "Priya S.", "Coburg"],
        ["Sandra's lunches mean my son now eats lentils. LENTILS.", "Tom K.", "Fitzroy North"],
        ["They helped us apply for the subsidy. We pay $38 a day.", "Aisha R.", "Brunswick East"],
      ]} />
      <Faq h={{ a: "Questions", b: "parents ask" }} items={[
        ["How long is the waitlist?", "For February 2027 we have places in Toddlers and Kinder. Nursery is about 6 months."],
        ["What's included in the fee?", "Breakfast, lunch, afternoon tea, nappies, sunscreen, and all excursions."],
        ["What if my child doesn't sleep?", "Nobody has to sleep. Quiet books and rest on a mat instead."],
        ["Do you take children with allergies?", "Yes. We're nut-free, and Sandra cooks separately for every allergy plan."],
      ]} />
      <Contact title={["Come for a", "Saturday tour"]} places={[["Find us", "48 Albert Street\nBrunswick VIC 3056"], ["Open", "Mon–Fri 7:30–6:00\n50 weeks a year"]]} fields={[["Your name"], ["Mobile", "tel"], ["Child's age"]]} select={["Saturday 10 am tour", "Saturday 11 am tour", "Weekday visit"]} button="Book a tour" done="Mel will text to confirm your tour." legal="Little Oaks Early Learning Inc. · Service approval SE-00031822" socials={["IG", "FB", "G"]} />
    </Pro>
  );
}
