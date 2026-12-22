"use client";
import { useState } from "react";
import "@fontsource/anton/400.css";
import "@fontsource-variable/inter-tight";
import { motion, AnimatePresence } from "framer-motion";
import { glass, Spotlight } from "./fx";
import { Pro, Marquee, Sec, Heading, Cards, Steps, Story, Team, Reviews, Faq, Contact, Ph, useT } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#050506", paper: "#08090B", ink: "#F2F3F5", mute: "rgba(242,243,245,.55)", soft: "#121418", line: "rgba(242,243,245,.12)",
  a: "#5CE1E6", a2: "#5CE1E6", dark: "#0E1014", on: "#08090B", hf: '"Anton", Impact, sans-serif', hw: 400, ls: "0", lh: 0.86,
  bf: '"Inter Tight Variable", system-ui, sans-serif', r: 18, star: "◆", darkPill: true, btnDark: true,
  panel: "radial-gradient(ellipse at 85% 0%, rgba(92,225,230,.18), transparent 55%), #0E1014",
};
const display = { fontFamily: T.hf };
const SIZES = [["Coupe / sedan", 1], ["SUV / crossover", 1.25], ["Truck / 3-row", 1.45]];
const PKGS = [
  { k: "wash", t: "Hand wash & seal", p: 89, h: "2 h", d: "Two-bucket wash, clay bar, 6-month sealant." },
  { k: "correct", t: "Paint correction", p: 420, h: "1 day", d: "Two-stage machine polish. Removes ~85% of swirls." },
  { k: "ceramic", t: "Ceramic coating, 5-year", p: 1150, h: "2 days", d: "Gtechniq Crystal Serum Ultra, after correction." },
];
const ADD = [["Interior deep clean", 160], ["Wheels off, coated", 220], ["Glass coating", 90], ["Headlight restore", 80]];

function MirrorHero() {
  const T = useT();
  return (
    <section id="top" className="relative h-[100svh] min-h-[660px] overflow-hidden">
      <motion.div initial={{ scale: 1.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2, ease }} className="absolute inset-0"><Ph id="1508974239320-0a029497e820" w={2400} className="h-full w-full" /></motion.div>
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,9,11,.6), rgba(8,9,11,.15) 40%, rgba(8,9,11,.95))" }} />
      <Spotlight color="rgba(92,225,230,.10)" size={600} />
      <div className="absolute inset-x-0 bottom-0 px-4 pb-8 sm:px-10">
        <h1 className="relative select-none text-[26vw] uppercase leading-[0.8] sm:text-[22vw]" style={{ ...display, color: "transparent", backgroundImage: "linear-gradient(180deg,#fff 10%,#9AA3AD 55%,#3B4148 100%)", WebkitBackgroundClip: "text", backgroundClip: "text" }}>
          Mirror
          <motion.span aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: "linear-gradient(100deg, transparent 40%, rgba(255,255,255,.9) 50%, transparent 60%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", backgroundSize: "250% 100%" }} animate={{ backgroundPosition: ["150% 0", "-50% 0"] }} transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}>Mirror</motion.span>
        </h1>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-md text-[16px]" style={{ color: T.mute }}>Paint correction and ceramic coating in a climate-controlled studio off the Strip. Two cars a day, never more. IDA-certified detailers.</p>
          <div className="flex gap-3">{[["IDA", "certified"], ["5 yr", "coating warranty"], ["2", "cars a day"]].map(([n, l]) => <div key={l} className="rounded-[16px] px-4 py-3" style={glass(true)}><p className="text-[26px] leading-none" style={display}>{n}</p><p className="mt-1 text-[11px] uppercase tracking-[0.12em]" style={{ color: T.mute }}>{l}</p></div>)}</div>
        </div>
      </div>
    </section>
  );
}
function Builder() {
  const T = useT(); const [size, setSize] = useState(0); const [pkg, setPkg] = useState(1); const [add, setAdd] = useState([]);
  const total = Math.round(PKGS[pkg].p * SIZES[size][1] + add.reduce((s, i) => s + ADD[i][1], 0));
  const box = (on) => ({ borderRadius: 14, border: `1px solid ${on ? T.a : T.line}`, background: on ? "rgba(92,225,230,.08)" : "transparent" });
  return (
    <Sec id="build">
      <Heading center={false} kicker="Instant price" a="Build your" b="detail" />
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-10">
          <div><p className="text-[12px] uppercase tracking-[0.2em]" style={{ color: T.mute }}>01 · Vehicle</p><div className="mt-3 grid gap-2 sm:grid-cols-3">{SIZES.map(([t], i) => <button key={t} type="button" onClick={() => setSize(i)} className="px-4 py-4 text-left text-[15px]" style={box(size === i)}>{t}</button>)}</div></div>
          <div><p className="text-[12px] uppercase tracking-[0.2em]" style={{ color: T.mute }}>02 · Service</p><div className="mt-3 grid gap-2">{PKGS.map((x, i) => <button key={x.k} type="button" onClick={() => setPkg(i)} className="grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-4 text-left" style={box(pkg === i)}><span><span className="block text-[17px] font-semibold">{x.t}</span><span className="text-[14px]" style={{ color: T.mute }}>{x.d}</span></span><span className="text-right"><span className="block text-[26px]" style={display}>${x.p}+</span><span className="text-[12px]" style={{ color: T.mute }}>{x.h}</span></span></button>)}</div></div>
          <div><p className="text-[12px] uppercase tracking-[0.2em]" style={{ color: T.mute }}>03 · Extras</p><div className="mt-3 flex flex-wrap gap-2">{ADD.map(([t, p], i) => { const on = add.includes(i); return <button key={t} type="button" onClick={() => setAdd(on ? add.filter((x) => x !== i) : [...add, i])} className="rounded-full px-4 py-2.5 text-[14px]" style={{ border: `1px solid ${on ? T.a : T.line}`, color: on ? T.a : T.ink }}>{on ? "✓ " : "+ "}{t} · ${p}</button>; })}</div></div>
        </div>
        <div className="self-start rounded-[24px] p-8 lg:sticky lg:top-8" style={glass(true)}>
          <p className="text-[12px] uppercase tracking-[0.2em]" style={{ color: T.mute }}>Your detail</p>
          <p className="mt-3 text-[20px] font-semibold">{PKGS[pkg].t}</p>
          <p className="text-[14px]" style={{ color: T.mute }}>{SIZES[size][0]}{add.length ? ` · ${add.map((i) => ADD[i][0]).join(", ")}` : ""}</p>
          <AnimatePresence mode="wait"><motion.p key={total} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-8 text-[88px] leading-none" style={display}>${total.toLocaleString()}</motion.p></AnimatePresence>
          <p className="mt-2 text-[13px]" style={{ color: T.mute }}>Includes tax. 25% deposit to book, rest on collection.</p>
          <a href="#book" className="mt-8 block w-full rounded-full py-4 text-center text-[14px] font-semibold uppercase tracking-[0.15em]" style={{ background: T.a, color: T.paper }}>Pick a drop-off day</a>
        </div>
      </div>
    </Sec>
  );
}

export default function Detailing({ site }) {
  return (
    <Pro theme={T} site={site} brand={<span style={{ ...display, letterSpacing: "0.12em" }}>GLOSSWORKS</span>} nav={[["Build", "#build"], ["Work", "#work"], ["Process", "#process"], ["Studio", "#studio"]]} cta="Book">
      <MirrorHero />
      <Marquee items={["Paint correction", "Ceramic coating", "Paint protection film", "Wheels off", "Interior detail", "Gtechniq accredited"]} />
      <Builder />
      <Cards h={{ a: "Recent", b: "cars", sub: "Every car leaves with before-and-after paint-depth readings." }} items={[
        { t: "Porsche 911 GT3", s: "Two-stage correction + 5-yr ceramic · 2 days", id: "1508974239320-0a029497e820", tag: "Ceramic" },
        { t: "Ford Bronco Raptor", s: "Wheels off, coated + interior · 1 day", id: "1485291571150-772bcfc10da5", tag: "Off-road" },
        { t: "Tesla Model S Plaid", s: "Full front PPF + glass coating · 2 days", id: "1780558852670-3f49298ecc1f", tag: "PPF" },
      ]} />
      <Steps id="process" h={{ a: "Two days,", b: "done properly" }} items={[["Hour 1", "Inspect", "Paint-depth gauge on every panel. You get the readings."], ["Hours 2–4", "Decontaminate", "Iron remover, tar, clay. Nothing touches paint dirty."], ["Day 1", "Correct", "Machine polish under 5,000 K lights until swirls are gone."], ["Day 2", "Coat & cure", "Ceramic applied panel by panel, cured under infrared."]]} />
      <Story id="studio" h={{ a: "A studio,", b: "not a car wash", sub: "Climate-controlled at 70 °F, dust-filtered, lit like a paint booth. Two cars a day so nobody rushes your clear coat." }} img="1485291571150-772bcfc10da5" img2="1780558852670-3f49298ecc1f" stats={[["70 °F", "always"], ["2", "cars a day"], ["5 yr", "warranty"]]} />
      <Team h={{ a: "Detailers who", b: "sweat the clear coat", cta: "Book with" }} items={[
        { n: "Marcus Hale", r: "Founder", y: "IDA certified", k: "Ten years correcting paint on everything from Civics to Ferraris.", id: "1600878459138-e1123b37cb30", x: ["Speciality", "Paint correction"] },
        { n: "Dani Ortiz", r: "Coating specialist", y: "Gtechniq accredited", k: "Applies every ceramic coating we sell. Obsessive about cure times.", id: "1609371497456-3a55a205d5eb", x: ["Speciality", "Ceramic & PPF"] },
        { n: "Theo Grant", r: "Interior", y: "6 years", k: "Steam, extraction and leather. Gets dog hair out of anything.", id: "1771594836586-837aa05be563", x: ["Speciality", "Interiors"] },
      ]} />
      <Reviews h={{ a: "Owners", b: "after the reveal" }} items={[
        ["Black paint, zero swirls. I didn't know my car could look like this.", "Jason R.", "911 GT3"],
        ["They sent paint-depth readings before and after. Proper professionals.", "Nina K.", "M3"],
        ["Rain just runs off now. 18 months and still beading.", "Omar S.", "Model S"],
        ["Two cars a day means they actually took their time.", "Lee W.", "Bronco"],
      ]} />
      <Faq h={{ a: "Detailing", b: "questions" }} items={[
        ["How long does ceramic coating last?", "Ours is warrantied for 5 years with an annual check and top-up wash, included for the first year."],
        ["Can I drive it straight away?", "Yes, but keep it dry for 48 hours and don't wash it for a week."],
        ["Do you do mobile detailing?", "No. Coatings need a controlled studio. We'll collect your car within 10 miles for $40."],
        ["What about paint protection film?", "Yes — XPEL, full front or full body, quoted after inspection."],
      ]} />
      <Contact title={["Book a", "drop-off"]} places={[["Studio", "4220 W Sunset Rd, Unit 6\nLas Vegas, NV 89118"], ["Hours", "Mon–Sat 8–6\nBy appointment"]]} fields={[["Name"], ["Phone", "tel"], ["Make & model"]]} select={PKGS.map((p) => p.t)} button="Request a day" done="We'll text two drop-off days that work." legal="GlossWorks Detailing LLC" socials={["IG", "YT", "G"]} />
    </Pro>
  );
}
