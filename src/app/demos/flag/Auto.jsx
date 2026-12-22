"use client";
import { useState } from "react";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import { motion, AnimatePresence } from "framer-motion";
import { LightBeam } from "./fx";
import { Pro, Hero, Marquee, Sec, Heading, Prices, Steps, Story, Team, Reviews, Faq, Contact, useT } from "./pro";

const T = {
  page: "#050505", paper: "#0C0C0D", ink: "#F1F1EE", mute: "rgba(241,241,238,.55)", soft: "#161618", line: "rgba(241,241,238,.12)",
  a: "#FFB21A", a2: "#FFB21A", dark: "#141416", on: "#0C0C0D", hf: '"Barlow Condensed", Impact, sans-serif', hw: 700, ls: "0", lh: 0.84,
  bf: '"Barlow", system-ui, sans-serif', r: 18, darkPill: true, btnDark: true, kicker: "Independent garage · Corktown, Detroit · since 1987", star: "●",
  panel: "radial-gradient(ellipse at 50% 0%, rgba(255,178,26,.16), transparent 60%), #141416",
};
const cond = { fontFamily: T.hf, textTransform: "uppercase", fontWeight: 700 };
const LIGHTS = [
  { k: "engine", n: "Check engine", c: "#FFB21A", u: "Soon", d: "Usually a sensor, loose fuel cap or misfire. If it's flashing, pull over — that's a misfire that can wreck the catalytic converter.", p: "$49 diagnostic, credited to the repair", path: "M6 10h4V7h6v3h3l2 3v5h-2v2h-4v-2H10v2H6v-2H4v-6Z" },
  { k: "oil", n: "Oil pressure", c: "#FF4B3A", u: "Stop now", d: "Turn the engine off. Low oil pressure can destroy an engine in minutes. Check the level; if it's fine, tow it in.", p: "Tow within 10 miles free for customers", path: "M3 12l4-2h6l3-3 5 4-6 5H7Z" },
  { k: "battery", n: "Battery / charging", c: "#FF4B3A", u: "Today", d: "The alternator likely isn't charging. You have maybe 30–60 minutes of driving. Turn off the AC and radio and come straight here.", p: "Alternator from $380 fitted", path: "M4 8h16v10H4Z M7 6h3v2H7Z M14 6h3v2h-3Z" },
  { k: "tpms", n: "Tyre pressure", c: "#FFB21A", u: "This week", d: "One tyre is 25% under. Check all four, including for nails. Cold mornings in Michigan set this off a lot.", p: "Free pressure check, no appointment", path: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4v5m0 2v1" },
  { k: "abs", n: "ABS", c: "#FFB21A", u: "Soon", d: "Your normal brakes still work, but anti-lock is off. Usually a wheel speed sensor. Don't put it off before winter.", p: "Sensor from $165 fitted", path: "M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z M4 12a8 8 0 0 1 2-5 M20 12a8 8 0 0 0-2-5" },
];

function Lights() {
  const T = useT(); const [k, setK] = useState(0); const L = LIGHTS[k];
  return (
    <div id="lights" className="rounded-[28px] border p-6 sm:p-10" style={{ borderColor: T.line, background: "radial-gradient(ellipse at 50% 0%, #1A1A1C, #0C0C0D 70%)" }}>
      <p className="text-[44px] leading-none sm:text-[64px]" style={cond}>Which light is on?</p>
      <div className="mt-8 flex flex-wrap gap-3">{LIGHTS.map((x, i) => <button key={x.k} type="button" onClick={() => setK(i)} aria-label={x.n} className="grid h-20 w-20 place-items-center rounded-[18px] border transition" style={k === i ? { borderColor: x.c, background: x.c + "1F", boxShadow: `0 0 30px ${x.c}55` } : { borderColor: T.line }}><svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke={k === i ? x.c : "rgba(241,241,238,.4)"} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d={x.path} /></svg></button>)}</div>
      <AnimatePresence mode="wait"><motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="mt-10 grid gap-8 md:grid-cols-[1fr_1.4fr]">
        <div><p className="text-[40px] leading-none sm:text-[56px]" style={cond}>{L.n}</p><span className="mt-4 inline-block rounded-full px-4 py-1.5 text-[14px] font-medium" style={{ background: L.c, color: T.paper }}>{L.u}</span></div>
        <div><p className="text-[18px] leading-relaxed">{L.d}</p><p className="mt-4 text-[15px]" style={{ color: T.a }}>{L.p}</p><a href="#book" className="mt-6 inline-block rounded-full px-6 py-3 text-[15px] font-medium" style={{ background: T.ink, color: T.paper }}>Book a check</a></div>
      </motion.div></AnimatePresence>
    </div>
  );
}

export default function Auto({ site }) {
  return (
    <Pro theme={T} site={site} brand={<span style={{ ...cond, fontSize: 28 }}>Torque<span style={{ color: "#FFB21A" }}>.</span></span>} nav={[["Warning lights", "#lights"], ["Prices", "#prices"], ["Shop", "#shop"], ["Team", "#team"]]} cta="(313) 822-9410">
      <Hero bg={<LightBeam color="#FF9A1A" />} v="dark" title={["We show you", "the old part."]} sub="ASE-certified mechanics, every make. Photos of everything we find, sent to your phone, and a price you approve before we touch a bolt." ctas={[["Which light is on?", "#lights"], ["Book a service", "#book"]]}>
        <Lights />
      </Hero>
      <Marquee items={["Brakes", "Diagnostics", "Winter tyres", "Oil changes", "Alternators", "State inspection", "Every make"]} dark />
      <Prices h={{ a: "Prices,", b: "before you ask", sub: "Parts at list price. Labour by the book hour, not the clock." }} note="12-month / 12,000-mile warranty on all repairs" tabs={{
        Service: [["Oil change, full synthetic", "$69"], ["Winter tyre swap & balance", "$80"], ["State-ready inspection", "$45"], ["Diagnostic scan", "$49", "credited to the repair"]],
        Repairs: [["Front brake pads & rotors", "from $289"], ["Alternator, fitted", "from $380"], ["Wheel speed sensor", "from $165"], ["Labour rate", "$118 / hr"]],
      }} />
      <Steps h={{ a: "How a", b: "repair goes" }} items={[["30 min", "Inspect", "On the lift, with a technician, not a service writer."], ["Text", "Photos & price", "Pictures of the worn part and a line-by-line price."], ["You approve", "Repair", "Nothing extra without another text and your OK."], ["Pick up", "The old part", "In a bag on your passenger seat. Keep it or bin it."]]} />
      <Story id="shop" h={{ a: "Three bays", b: "in Corktown", sub: "Sal Marino opened Torque in 1987. His daughter Gina runs it now with four ASE master techs." }} img="1485291571150-772bcfc10da5" img2="1508974239320-0a029497e820" points={[["Every make", "Domestic, Japanese, European. Hybrids since 2012."], ["Loaner cars", "Two, free for repairs over $500."], ["Waiting room with Wi-Fi", "And coffee from Astro next door."]]} stats={[["1987", "founded"], [{ to: 4 }, "ASE masters"], ["12 mo", "warranty"]]} />
      <Team h={{ a: "Mechanics", b: "with names", cta: "Ask for" }} items={[
        { n: "Gina Marino", r: "Owner · ASE master", y: "since 2004", k: "Diagnostics and electrical. Will explain it to you without the jargon.", id: "1685760259914-ee8d2c92d2e0", x: ["Speciality", "Electrical"] },
        { n: "Darnell Price", r: "Lead technician", y: "ASE master", k: "Brakes, suspension and anything that clunks.", id: "1600878459138-e1123b37cb30", x: ["Speciality", "Chassis"] },
        { n: "Kenji Ito", r: "Hybrid & EV", y: "L3 certified", k: "Prius batteries to F-150 Lightnings.", id: "1771594836586-837aa05be563", x: ["Speciality", "Hybrid"] },
      ]} />
      <Reviews h={{ a: "Detroit", b: "drivers" }} items={[
        ["They texted a photo of my rotors. I could see exactly why they needed replacing.", "Tasha W.", "Corktown"],
        ["Quoted $420, invoiced $420. Every time for six years.", "Mike R.", "Mexicantown"],
        ["Gina told me I didn't need the $1,800 repair the dealer quoted.", "Anne K.", "Ferndale"],
        ["Free loaner car while mine was in. Unheard of.", "Jamal B.", "Midtown"],
      ]} />
      <Faq h={{ a: "Garage", b: "questions" }} items={[
        ["Do I need an appointment?", "For repairs, yes. Pressure checks and quick questions, just drive in."],
        ["Will it void my warranty?", "No. Federal law lets you service your car anywhere. We use OEM-spec parts and keep records."],
        ["Do you do EVs?", "Brakes, tyres, suspension and 12V systems on all EVs; battery work on hybrids."],
        ["Can I bring my own parts?", "We'd rather not — we can't warranty them. We'll match a quote if you find it cheaper."],
      ]} />
      <Contact title={["Book a", "service"]} places={[["Shop", "2240 Michigan Ave\nDetroit, MI 48216"], ["Open", "Mon–Fri 7:30–6\nSat 8–1"]]} fields={[["Name"], ["Phone", "tel"], ["Year, make, model"]]} select={["Warning light", "Service", "Brakes", "Something else"]} button="Request a time" done="We'll text you a time today." legal="Torque Auto Repair Inc. · MI facility #F-114820" socials={["G", "FB", "YP"]} />
    </Pro>
  );
}
