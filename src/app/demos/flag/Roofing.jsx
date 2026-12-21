"use client";
import { useState } from "react";
import "@fontsource-variable/archivo";
import "@fontsource/libre-baskerville/400-italic.css";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Hero, Marquee, Sec, Heading, Services, Steps, Story, Team, Reviews, Faq, Contact, Btn, useT } from "./pro";

const T = {
  page: "#D3DDE4", paper: "#FFFFFF", ink: "#25303B", mute: "#66717C", soft: "#EEF2F5", line: "rgba(37,48,59,.13)",
  a: "#B8683A", a2: "#E5A36F", a3: "#8C4A24", dark: "#25303B", hf: '"Archivo Variable", system-ui, sans-serif', hw: 800, up: false, ls: "-0.035em", lh: 0.95,
  bf: '"Archivo Variable", system-ui, sans-serif', r: 18, navDark: true, kicker: "Nashville roofers since 1998 · family owned", star: "▲",
  heroBg: "linear-gradient(180deg,#E4EBF0,#F4F7F9)", panel: "radial-gradient(ellipse at 90% 100%, rgba(184,104,58,.55), transparent 55%), #25303B",
};
const it = { fontFamily: '"Libre Baskerville", Georgia, serif', fontStyle: "italic", fontWeight: 400 };
const MATS = [
  { k: "arch", t: "Architectural shingle", per: 5.4, life: "25–30 yrs", col: "#4A4F55", stripe: "#3C4046", warranty: "GAF System Plus, 50-yr material" },
  { k: "metal", t: "Standing-seam metal", per: 11.8, life: "40–60 yrs", col: "#5D6E78", stripe: "#7F919B", warranty: "Kynar finish, 35-yr paint" },
  { k: "tile", t: "Concrete tile", per: 9.6, life: "50+ yrs", col: "#9A5A3A", stripe: "#7E4529", warranty: "Lifetime material" },
];
function House({ m }) {
  return (
    <svg viewBox="0 0 480 360" className="w-full" role="img" aria-label={`House with a ${m.t.toLowerCase()} roof`}>
      <circle cx="400" cy="70" r="34" fill="#F4D58D" />
      <rect x="80" y="170" width="320" height="160" fill="#F7F4EE" stroke="#25303B" strokeWidth="2" />
      <motion.path d="M50 180 L240 50 L430 180 Z" animate={{ fill: m.col }} transition={{ duration: 0.6 }} stroke="#25303B" strokeWidth="2" />
      {Array.from({ length: 8 }).map((_, i) => <motion.line key={i} x1={70 + i * 20} y1={180 - i * 14} x2={410 - i * 20} y2={180 - i * 14} animate={{ stroke: m.stripe }} strokeWidth={m.k === "metal" ? 0 : 1.5} />)}
      {m.k === "metal" && Array.from({ length: 18 }).map((_, i) => { const x = 70 + i * 20; const top = 180 - Math.max(0, 130 - Math.abs(x - 240) * (130 / 190)); return <line key={i} x1={x} y1="180" x2={x} y2={top} stroke={m.stripe} strokeWidth="2" />; })}
      <rect x="300" y="70" width="32" height="60" fill="#B8683A" stroke="#25303B" strokeWidth="2" />
      <rect x="215" y="250" width="50" height="80" fill="#25303B" />
      {[[120, 210], [330, 210]].map(([x, y]) => <rect key={x} x={x} y={y} width="50" height="44" fill="#CFE0EA" stroke="#25303B" strokeWidth="2" />)}
      <rect x="30" y="330" width="420" height="10" fill="#9DB28A" />
    </svg>
  );
}
function Estimator() {
  const T = useT(); const [mat, setMat] = useState(0); const [sq, setSq] = useState(2200); const [storm, setStorm] = useState(false);
  const m = MATS[mat]; const roof = Math.round(sq * 1.25); const low = Math.round((roof * m.per * 0.92) / 100) * 100, high = Math.round((roof * m.per * 1.12) / 100) * 100;
  return (
    <Sec id="estimate">
      <Heading kicker="Roof estimator" a="Ballpark your roof" b="in 20 seconds" sub="Pick a material and watch the house re-roof itself, with an installed price range." />
      <div className="mx-auto mt-14 grid max-w-[1260px] gap-4 lg:grid-cols-[1.15fr_1fr]">
        <div className="p-6 sm:p-8" style={{ background: T.soft, borderRadius: T.r + 6 }}>
          <div className="mx-auto max-w-[460px]"><House m={m} /></div>
          <div className="mt-6 grid gap-2 sm:grid-cols-3">{MATS.map((x, i) => <button key={x.k} type="button" onClick={() => setMat(i)} className="p-4 text-left transition" style={{ borderRadius: 14, background: mat === i ? T.ink : T.paper, color: mat === i ? "#fff" : T.ink }}><span className="mb-3 block h-6 rounded-[6px]" style={{ background: `repeating-linear-gradient(90deg, ${x.col} 0 18px, ${x.stripe} 18px 20px)` }} /><span className="block text-[15px] font-semibold">{x.t}</span><span className="text-[13px] opacity-70">lasts {x.life}</span></button>)}</div>
          <label className="mt-8 block text-[14px] font-semibold">Home size: {sq.toLocaleString()} sq ft<input type="range" min={1000} max={5000} step={100} value={sq} onChange={(e) => setSq(+e.target.value)} className="mt-3 w-full accent-[#B8683A]" /></label>
          <label className="mt-5 flex cursor-pointer items-center gap-3 text-[15px]"><input type="checkbox" checked={storm} onChange={(e) => setStorm(e.target.checked)} className="h-5 w-5 accent-[#B8683A]" />There was hail or wind damage this year</label>
        </div>
        <div className="flex flex-col justify-between p-8 text-white" style={{ background: T.panel, borderRadius: T.r + 6 }}>
          <div>
            <p className="text-[13px] opacity-70">Estimated, installed, tear-off included</p>
            <AnimatePresence mode="wait"><motion.p key={low + "-" + high} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 text-[52px] font-extrabold leading-none tracking-[-0.03em] sm:text-[66px]">${low.toLocaleString()}–${high.toLocaleString()}</motion.p></AnimatePresence>
            <p className="mt-3 text-[14px] opacity-70">About {roof.toLocaleString()} sq ft of roof · {m.warranty}</p>
            {storm && <p className="mt-5 px-4 py-3 text-[14px]" style={{ background: T.a, borderRadius: 12 }}>Hail damage is often covered by homeowner&rsquo;s insurance. We&rsquo;ll inspect free and meet your adjuster on site.</p>}
          </div>
          <div className="mt-8"><a href="#book" className="block py-4 text-center text-[15px] font-bold" style={{ background: "#fff", color: T.ink, borderRadius: 999 }}>Book a free inspection</a><p className="mt-3 text-center text-[12px] opacity-60">A real quote needs a ladder. This gets you in the right range.</p></div>
        </div>
      </div>
    </Sec>
  );
}
const Logo = () => <svg width="28" height="22" viewBox="0 0 28 22" aria-hidden="true"><path d="M2 20 L14 4 L26 20" fill="none" stroke="#B8683A" strokeWidth="3.5" strokeLinejoin="round" /></svg>;

export default function Roofing({ site }) {
  return (
    <Pro theme={T} site={site} logo={<Logo />} brand="Summit Roofing" nav={[["Estimate", "#estimate"], ["Storm damage", "#storm"], ["How it goes", "#process"], ["Team", "#team"]]} cta="Free inspection">
      <Hero v="split" title={["A new roof,", <span key="w" style={it}>without</span>, "the circus."]} img="1505843513577-22bb7d21e455" img2="1706808849780-7a04fbac83ef"
        sub="Most roofs we replace take one day. We magnet-sweep your lawn twice, photograph every layer, and the person who quotes you is the person who shows up."
        ctas={[["Ballpark my roof", "#estimate"], ["(615) 382-3100", "tel:+16153823100"]]}
        stats={[["1 day", "typical replacement"], [{ to: 4100, s: "+" }, "roofs since 1998"], ["10 yr", "workmanship warranty"]]}
        chips={[["✓", "GAF Master Elite", "top 2% of US roofers"], ["☂", "Storm claim help", "we meet your adjuster"]]} />
      <Marquee items={["Shingle", "Standing-seam metal", "Concrete tile", "Storm repair", "Gutters", "Skylights", "Insurance claims"]} />
      <Estimator />
      <Services id="storm" h={{ a: "After the", b: "storm", sub: "Check these from the ground. Don't climb up — that's our job." }} items={[
        { t: "Granules in the gutters", d: "Dark sand at the downspouts means shingles are losing their coating.", p: "Book an inspection" },
        { t: "Dents on soft metal", d: "Check vents, flashing and the A/C unit. Dents there mean hail hit the roof too.", p: "Photograph them" },
        { t: "Missing or lifted tabs", d: "Look for straight lines that aren't straight. Wind lifts the edges first.", p: "Free tarp if needed" },
        { t: "Ceiling stains", d: "Brown rings upstairs after rain. Don't wait for the next storm.", p: "Same-week visit" },
      ]} />
      <Steps id="process" h={{ a: "How it", b: "goes" }} items={[["Day 1", "Inspect", "45 minutes on the roof, photos sent to your phone the same day."], ["Within 48 h", "Quote", "Line by line, in writing. Valid for 60 days."], ["Usually 1 day", "Install", "Tarps on the landscaping, magnet sweep twice."], ["After rain", "Check", "We come back after the first big rain. 10-year workmanship warranty."]]} />
      <Story h={{ a: "Family owned", b: "since 1998", sub: "Ray Whitley started Summit with one truck in Inglewood. His daughter Kate runs it now, and still climbs on every inspection." }} img="1706808849780-7a04fbac83ef" img2="1505843513577-22bb7d21e455" points={[["Our crews, not subcontractors", "Four full-time crews, all employees, all insured."], ["Photos of every layer", "Decking, underlayment, flashing — before it's covered up."], ["No storm chasers", "We've been here 28 years. We'll be here for your warranty."]]} stats={[["#54871", "TN licence"], ["A+", "BBB"], ["28 yrs", "in Nashville"]]} />
      <Team h={{ a: "The people", b: "on your roof", cta: "Ask for" }} items={[
        { n: "Kate Whitley", r: "Owner, estimator", y: "since 2009", k: "Does every inspection herself. Will tell you if you don't need a new roof.", id: "1685760259914-ee8d2c92d2e0", x: ["Inspections", "Mon–Sat"] },
        { n: "Ray Whitley", r: "Founder", y: "since 1998", k: "Semi-retired. Still turns up for the tricky slate jobs.", id: "1780733058439-b8952315e59c", x: ["Speciality", "Slate & historic"] },
        { n: "Javier Cruz", r: "Crew lead", y: "16 years", k: "Leads the metal roof crew. Has never left a nail on a lawn.", id: "1749532125405-70950966b0e5", x: ["Crew", "Metal & tile"] },
      ]} />
      <Reviews h={{ a: "Roofs that", b: "stayed dry" }} items={[
        ["Done in one day. The yard was cleaner than before they came.", "Ann B.", "Green Hills"],
        ["Kate said we only needed a repair, not a new roof. Saved us $14,000.", "Mike & Lori", "East Nashville"],
        ["They met the insurance adjuster and got the whole roof approved.", "Trey W.", "Franklin"],
        ["Photos of every layer. I've never felt so informed about a roof.", "Priya D.", "Brentwood"],
      ]} />
      <Faq h={{ a: "Roof", b: "questions" }} items={[
        ["How long does a new roof take?", "Most houses take one day. Bigger or steeper roofs, two."],
        ["Will insurance pay for it?", "If hail or wind damaged it, often yes. We inspect free and meet your adjuster."],
        ["Shingle or metal?", "Shingle is cheaper now; metal lasts twice as long and lowers summer cooling. The estimator shows both."],
        ["Do you finance?", "Yes, 12 months same-as-cash, or longer terms through GreenSky."],
      ]} />
      <Contact title={["Book a free", "inspection"]} places={[["Office", "2810 Gallatin Pike\nNashville, TN 37216"], ["Hours", "Mon–Fri 7–6 · Sat 8–12\nStorm line 24/7"]]} fields={[["Name"], ["Phone", "tel"], ["Address"]]} select={["Full replacement", "Repair", "Storm damage", "Not sure"]} button="Request inspection" done="Kate will call you to pick a time." legal="Summit Roofing LLC · TN contractor #54871" socials={["G", "FB", "BBB"]} />
    </Pro>
  );
}
