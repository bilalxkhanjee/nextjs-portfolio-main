"use client";
import { useState } from "react";
import "@fontsource-variable/syne";
import "@fontsource-variable/dm-sans";
import { motion, AnimatePresence } from "framer-motion";
import { Scene3D } from "../three";
import { glass, Float } from "./fx";
import { Pro, Marquee, Sec, Heading, Services, Steps, Team, Prices, Reviews, Faq, Contact, Ph, useT, heading } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#E7E2F6", paper: "#F6F4FC", ink: "#211C33", mute: "#6E6788", soft: "#FFFFFF", line: "rgba(33,28,51,.12)",
  a: "#7A5CF0", a2: "#CFC6EE", a3: "#5A3FD0", dark: "#211C33", hf: '"Syne Variable", system-ui, sans-serif', hw: 800, ls: "-0.03em", lh: 0.9,
  bf: '"DM Sans Variable", system-ui, sans-serif', r: 28, star: "✧", navDark: true,
  panel: "radial-gradient(ellipse at 85% 0%, rgba(207,198,238,.35), transparent 55%), #211C33",
};
const CONCERNS = {
  "Acne scars": { t: "Microneedling with RF", s: "3 sessions, 4 weeks apart", down: "1–2 days of redness", p: "$450 / session" },
  "Sun spots": { t: "IPL photofacial", s: "2–3 sessions", down: "Spots darken, then flake off in a week", p: "$350 / session" },
  "Fine lines": { t: "Neuromodulator (Botox / Dysport)", s: "1 visit, lasts 3–4 months", down: "None", p: "from $13 / unit" },
  Redness: { t: "Vascular laser (Vbeam)", s: "2–4 sessions", down: "Mild swelling for a day", p: "$400 / session" },
  "Dull skin": { t: "HydraFacial + LED", s: "Monthly", down: "None — make-up the same day", p: "$195" },
};

function GlassHero() {
  const T = useT();
  return (
    <section id="top" className="p-2 sm:p-3">
      <div className="relative h-[94svh] min-h-[660px] overflow-hidden" style={{ borderRadius: 32, background: "radial-gradient(ellipse at 60% 40%, #E9E4FA, #CFC6EE 70%)" }}>
        <Scene3D kind="glass" colors={["#B9A7F5", "#F2C9E8"]} className="pointer-events-none absolute inset-0" />
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none" aria-hidden="true"><motion.path d="M1250 60 C 900 120, 980 380, 720 420 S 380 300, 520 600 S 900 760, 760 860" fill="none" stroke="#B48CF2" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, ease }} opacity=".7" /></svg>
        <div className="absolute bottom-0 left-0 z-10 p-5 sm:p-10">
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease }} className="text-[15vw] uppercase text-white sm:text-[110px] lg:text-[128px]" style={heading(T)}>Skin,<br />seen to.</motion.h1>
          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/50 pt-4 text-[14px] text-white"><span className="rounded-full bg-white px-3 py-1 text-[13px] font-semibold" style={{ color: T.ink }}>★★★★★ 4.9</span><span>Board-certified dermatologists · Brickell, Miami</span></div>
        </div>
        <nav className="absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 space-y-2 text-right text-[15px] lg:block" style={{ color: T.ink }}>{["Medical", "Cosmetic", "Laser", "Skin checks", "Results", "Contact"].map((x, i) => <p key={x} style={{ opacity: i ? 0.85 : 0.5 }}>{x}</p>)}</nav>
        <Float d={0.8} amp={6} className="absolute bottom-6 right-6 z-10 hidden w-[260px] md:block"><div className="overflow-hidden rounded-[22px] p-2" style={glass(false)}><Ph id="1608068811588-3a67006b7489" w={700} className="aspect-[16/10]" style={{ borderRadius: 16 }} /><p className="px-2 pb-1 pt-3 text-[13px] font-medium">Annual skin check · 20 min · covered by most insurance</p></div></Float>
      </div>
    </section>
  );
}
function Finder() {
  const T = useT(); const [k, setK] = useState("Acne scars"); const r = CONCERNS[k];
  return (
    <Sec id="finder">
      <Heading kicker="Treatment finder" a="What would you" b="like to change?" />
      <div className="mt-10 flex flex-wrap justify-center gap-2">{Object.keys(CONCERNS).map((x) => <button key={x} type="button" onClick={() => setK(x)} className="rounded-full px-5 py-2.5 text-[15px] font-medium transition" style={k === x ? { background: T.a, color: "#fff" } : { background: "#fff" }}>{x}</button>)}</div>
      <AnimatePresence mode="wait"><motion.div key={k} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }} className="mx-auto mt-8 grid max-w-[1240px] gap-3 md:grid-cols-4">
        <div className="p-7 text-white md:col-span-2" style={{ background: T.panel, borderRadius: 26 }}><p className="text-[13px] opacity-70">We&rsquo;d usually suggest</p><p className="mt-3 text-[34px] leading-tight" style={heading(T, { lineHeight: 1 })}>{r.t}</p><a href="#book" className="mt-8 inline-block rounded-full bg-white px-5 py-2.5 text-[14px] font-medium" style={{ color: T.ink }}>Book a consult — $75, credited</a></div>
        {[["How many", r.s], ["Downtime", r.down], ["Price", r.p]].slice(0, 2).map(([a, b]) => <div key={a} className="bg-white p-7" style={{ borderRadius: 26 }}><p className="text-[13px]" style={{ color: T.mute }}>{a}</p><p className="mt-3 text-[20px] font-semibold leading-snug">{b}</p></div>)}
        <div className="p-7 md:col-span-4 md:flex md:items-center md:justify-between" style={{ background: T.a2, borderRadius: 26 }}><p className="text-[13px]" style={{ color: T.mute }}>Price</p><p className="text-[40px]" style={heading(T)}>{r.p}</p></div>
      </motion.div></AnimatePresence>
    </Sec>
  );
}

export default function Derm({ site }) {
  return (
    <Pro theme={T} site={site} brand="✧ Lumière" nav={[["Treatments", "#finder"], ["Prices", "#prices"], ["Doctors", "#team"], ["Visit", "#book"]]} cta="Book a consult">
      <GlassHero />
      <Marquee items={["Skin checks", "Acne", "Eczema & psoriasis", "Laser", "Microneedling", "Injectables", "Mole mapping"]} />
      <Finder />
      <Services h={{ a: "Medical first,", b: "cosmetic second", sub: "Every cosmetic treatment starts with a medical skin check." }} items={[
        { t: "Skin checks", d: "Full-body exam with dermoscopy. Mole mapping for high-risk patients.", p: "Insurance" },
        { t: "Medical", d: "Acne, eczema, psoriasis, rosacea, hair loss. Most insurance accepted.", p: "Insurance" },
        { t: "Laser", d: "IPL, Vbeam and resurfacing, done by the dermatologist, never a tech.", p: "From $350" },
        { t: "Injectables", d: "Natural results, conservative doses. We'll tell you when not to.", p: "From $13 / unit" },
      ]} />
      <Prices h={{ a: "Prices", b: "in writing" }} note="Cosmetic treatments aren't covered by insurance. Payment plans via Cherry." tabs={{
        Skin: [["Annual skin check", "Insurance", "or $160 self-pay"], ["Mole mapping", "$295"], ["Acne consult", "Insurance"]],
        Laser: [["IPL photofacial", "$350 / session"], ["Vbeam, redness", "$400 / session"], ["RF microneedling", "$450 / session"]],
        Injectables: [["Botox / Dysport", "from $13 / unit"], ["Lip filler, 1 syringe", "$680"], ["Consultation", "$75", "credited to treatment"]],
      }} />
      <Steps h={{ a: "Your first", b: "visit" }} items={[["20 min", "Skin check", "Head to toe, with a dermatoscope. Every new patient."], ["10 min", "Talk", "What you want to change, and honestly whether it will."], ["Same day", "Plan & price", "Written, with sessions and downtime."], ["Follow-up", "Photos", "Standardised before-and-after photos at every visit."]]} />
      <Team h={{ a: "Board-certified", b: "dermatologists", cta: "Book with" }} items={[
        { n: "Dr. Sofia Reyes", r: "Founder · MD, FAAD", y: "15 years", k: "Skin cancer screening and laser. Fluent in Spanish.", id: "1585240975858-7264fd020798", x: ["Next free", "Wed 10:20 am"] },
        { n: "Dr. James Okoye", r: "Medical dermatology", y: "MD, FAAD", k: "Acne, eczema and skin of colour. Patient, careful, very clear.", id: "1600878459138-e1123b37cb30", x: ["Next free", "Tomorrow 2:40 pm"] },
        { n: "Dr. Mei Chen", r: "Cosmetic & injectables", y: "MD", k: "Conservative injector. Known for talking people out of filler.", id: "1609436132311-e4b0c9370469", x: ["Next free", "Fri 11:00 am"] },
      ]} />
      <Reviews h={{ a: "Patients,", b: "in their words" }} items={[
        ["Dr. Reyes found a melanoma I thought was a freckle. I owe her a lot.", "Carlos M.", "Coral Gables"],
        ["Three microneedling sessions and my acne scars are 80% gone.", "Brianna T.", "Brickell"],
        ["Dr. Chen told me I didn't need filler. Refreshing.", "Lauren K.", "Miami Beach"],
        ["Finally a dermatologist who understands darker skin.", "Kemi A.", "Little Haiti"],
      ]} />
      <Faq h={{ a: "Before", b: "you book" }} items={[
        ["Do you take insurance?", "Yes, for medical visits and skin checks — most PPOs and Medicare. Cosmetic treatments are self-pay."],
        ["Who does the laser treatments?", "A board-certified dermatologist, every time. Never a technician."],
        ["How often should I get a skin check?", "Once a year for most people, every 6 months if you've had skin cancer or have many moles."],
        ["Is there parking?", "Validated parking in the building on Brickell Ave, level 2."],
      ]} />
      <Contact title={["Book a", "consult"]} places={[["Clinic", "1001 Brickell Bay Dr, Suite 1800\nMiami, FL 33131"], ["Open", "Mon–Fri 8–6\nSat 9–1"]]} fields={[["Name"], ["Phone", "tel"]]} select={Object.keys(CONCERNS).concat("Skin check")} button="Request a consult" done="We'll call to confirm within the hour." legal="Lumière Dermatology PA · FL licence ME 118204" socials={["IG", "G", "FB"]} />
    </Pro>
  );
}
