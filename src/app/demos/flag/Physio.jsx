"use client";
import { useState } from "react";
import "@fontsource-variable/inter-tight";
import "@fontsource/instrument-serif/400-italic.css";
import { img } from "../../work/data/photos";
import { In, ease } from "./kit";
import { Halftone } from "./fx";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Marquee, Sec, Heading, Services, Story, Steps, Team, Plans, Prices, Bento, Cards, Gallery, Reviews, Faq, Contact } from "./pro";

const C = { bg: "#0D1512", ink: "#EEF3EF", mute: "rgba(238,243,239,.55)", lime: "#C6F432", line: "rgba(238,243,239,.12)", paper: "#F2F4F0" };
const ital = { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: "italic" };

const SPOTS = {
  neck: { x: 100, y: 52, t: "Neck", c: "Desk posture, whiplash, tension headaches", v: "3–5 visits", r: "Numbness down both arms or after a fall: see a doctor first." },
  shoulder: { x: 72, y: 72, t: "Shoulder", c: "Rotator cuff, frozen shoulder, swimmer's shoulder", v: "6–10 visits", r: "Can't lift your arm at all after an injury: get an X-ray." },
  back: { x: 100, y: 118, t: "Lower back", c: "Disc irritation, lifting strain, sciatica", v: "4–8 visits", r: "Numbness in the groin or bladder changes: emergency room today." },
  hip: { x: 82, y: 142, t: "Hip", c: "Bursitis, labral irritation, runners' hip", v: "5–8 visits", r: "Hip pain with fever: see a doctor." },
  knee: { x: 86, y: 200, t: "Knee", c: "Runner's knee, ACL rehab, meniscus", v: "6–12 visits", r: "Knee locks or won't straighten: book an assessment this week." },
  ankle: { x: 114, y: 256, t: "Ankle", c: "Sprains, Achilles, plantar fasciitis", v: "4–6 visits", r: "Can't put weight on it after a fall: X-ray first." },
};

const T = { r: 22, frame: false, page: "#0D1512", paper: "#0D1512", ink: "#EEF3EF", mute: "rgba(238,243,239,.55)", soft: "#15201C", line: "rgba(238,243,239,.12)", a: "#C6F432", a2: "#C6F432", dark: "#16221E", on: "#0D1512", hf: '"Inter Tight Variable", system-ui, sans-serif', hw: 600, up: false, ls: "-0.04em", lh: 0.98, bf: '"Inter Tight Variable", system-ui, sans-serif', darkPill: true, btnDark: true, em: true, panel: "radial-gradient(ellipse at 85% 0%, rgba(198,244,50,.16), transparent 55%), #16221E" };

function Top() {
  const [k, setK] = useState("knee");
  const s = SPOTS[k];
return (
<> (
    <div className="" style={{ background: C.bg, color: C.ink, fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}>
      <header className="absolute inset-x-0 top-0 z-30"><div className="mx-auto flex h-16 max-w-[1300px] items-center justify-between px-5 text-[14px] sm:px-10"><a href="#top" className="font-semibold tracking-tight">Motion Lab<span style={{ color: C.lime }}>.</span></a><span className="hidden md:inline" style={{ color: C.mute }}>Denver, CO · Mon–Sat 6 am – 8 pm</span><a href="#book" className="rounded-full px-4 py-2 font-medium" style={{ background: C.lime, color: C.bg }}>Book an assessment</a></div></header>
      <section id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden">
        <Halftone src={img("1649751361457-01d3a696c7e6", 1400)} cols={130} color="#C6F432" className="absolute inset-0 h-full w-full opacity-80" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 60%, transparent 30%, #0D1512 80%)" }} />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1300px] px-5 pb-14 sm:px-10">
          <In><h1 className="max-w-[900px] text-[12vw] font-medium leading-[0.95] tracking-[-0.04em] sm:text-[80px] lg:text-[96px]">Back to running. <span style={ital}>Not just</span> out of pain.</h1></In>
          <div className="mt-10 grid gap-6 border-t pt-6 text-[14px] sm:grid-cols-3" style={{ borderColor: C.line, color: C.mute }}><p>Sports physiotherapy with 60-minute one-on-one sessions. No aides, no three patients at once.</p><p>Gait lab with force plates and video. We show you the numbers.</p><p>In network with Aetna, Cigna, UHC. $165 self-pay.</p></div>
        </div>
      </section>

      {/* body map — signature */}
      <section className="py-24" style={{ background: C.paper, color: C.bg }}>
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative mx-auto w-full max-w-[320px]">
            <svg viewBox="0 0 200 290" className="w-full" aria-label="Body map">
              <g fill="#DDE3DC" stroke="#0D1512" strokeOpacity=".2"><circle cx="100" cy="28" r="18" /><path d="M78 50 h44 l14 24 -8 70 -10 0 -2 -48 -6 0 4 90 -4 92 -14 0 -4-88 -4 88 -14 0 -4 -92 4 -90 -6 0 -2 48 -10 0 -8 -70Z" /></g>
              {Object.entries(SPOTS).map(([key, p]) => (
                <g key={key} onClick={() => setK(key)} className="cursor-pointer">
                  {k === key && <motion.circle cx={p.x} cy={p.y} r="14" fill={C.lime} initial={{ scale: 0 }} animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0.2, 0.6] }} transition={{ repeat: Infinity, duration: 1.8 }} style={{ originX: `${p.x}px`, originY: `${p.y}px` }} />}
                  <circle cx={p.x} cy={p.y} r="7" fill={k === key ? "#0D1512" : "#fff"} stroke="#0D1512" strokeWidth="1.5" />
                </g>
              ))}
            </svg>
          </div>
          <div>
            <In><h2 className="text-[44px] font-medium leading-none tracking-[-0.03em] sm:text-[60px]">Where does it hurt?</h2></In>
            <div className="mt-6 flex flex-wrap gap-2">{Object.entries(SPOTS).map(([key, p]) => <button key={key} type="button" onClick={() => setK(key)} className="rounded-full border px-4 py-2 text-[14px]" style={k === key ? { background: C.bg, color: C.paper, borderColor: C.bg } : { borderColor: "rgba(13,21,18,.15)" }}>{p.t}</button>)}</div>
            <AnimatePresence mode="wait">
              <motion.dl key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className="mt-8 space-y-5">
                <div><dt className="text-[13px] opacity-60">What we usually see</dt><dd className="mt-1 text-[22px] font-medium">{s.c}</dd></div>
                <div><dt className="text-[13px] opacity-60">Typical plan</dt><dd className="mt-1 text-[22px] font-medium">{s.v}, plus a home program</dd></div>
                <div className="rounded-[14px] p-4 text-[15px]" style={{ background: "#E4EBD0" }}><span className="font-semibold">When it&rsquo;s not for us: </span>{s.r}</div>
              </motion.dl>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section id="book" className="mx-auto grid max-w-[1300px] gap-10 px-5 py-24 sm:px-10 lg:grid-cols-2">
        <In><h2 className="text-[44px] font-medium leading-[1] tracking-[-0.03em] sm:text-[64px]">First visit: <span style={ital}>60 minutes,</span> and you leave with a plan.</h2></In>
        <form onSubmit={(e) => e.preventDefault()} className="grid content-end gap-3">
          {["Name", "Phone", "What's going on, in a sentence"].map((l) => <input key={l} placeholder={l} className="rounded-[12px] border bg-transparent px-4 py-3.5 text-[16px] outline-none focus:border-[#C6F432]" style={{ borderColor: C.line }} />)}
          <button className="rounded-full py-4 text-[15px] font-semibold" style={{ background: C.lime, color: C.bg }}>Request a time</button>
          <p className="text-[13px]" style={{ color: C.mute }}>3000 Lawrence St, RiNo, Denver CO 80205 · (720) 446-2210</p>
        </form>
      </section>
</div></>
  );
}

export default function Physio({ site }) {
  return (
    <Pro theme={T} site={site} nav={false}>
      <Top />

      <Marquee items={["Running injuries", "ACL rehab", "Back pain", "Shoulders", "Gait analysis", "Return to sport"]} />
      <Services h={{ a: "What we", b: "treat", sub: "Mostly runners, climbers and desk workers who started running." }} items={[
        { t: "Running injuries", d: "Runner's knee, shin splints, plantar fasciitis, ITB. Gait video included.", p: "$140 first visit" },
        { t: "Post-surgery", d: "ACL, meniscus, Achilles. Criteria-based return to sport, not just weeks.", p: "Insurance" },
        { t: "Back & neck", d: "Desk pain, disc irritation, stiff necks. Exercise first, hands-on second.", p: "$120 follow-up" },
        { t: "Strength for sport", d: "A program for after discharge, so it doesn't come back.", p: "$95 / month" },
      ]} />
      <Steps h={{ a: "Your first", b: "60 minutes" }} items={[["15 min", "Talk", "What hurts, when, and what you want to get back to."], ["20 min", "Assess", "Strength tests, range, and a treadmill gait video."], ["15 min", "Treat", "Usually some hands-on, always a first exercise."], ["10 min", "Plan", "A written plan with how many visits, and why."]]} />
      <Team h={{ a: "Physios who", b: "still run", cta: "Book with" }} items={[
        { n: "Dr. Kate Moreno", r: "Founder · DPT", y: "Boston Marathon x6", k: "Runner's knee and ACL return-to-sport. Will run with you on the treadmill.", id: "1685760259914-ee8d2c92d2e0", x: ["Next free", "Tomorrow 7:30 am"] },
        { n: "Dr. Sam Okafor", r: "DPT · OCS", y: "climber", k: "Shoulders, fingers and backs. Bouldering V7.", id: "1600878459138-e1123b37cb30", x: ["Next free", "Thu 5:15 pm"] },
        { n: "Dr. Lena Ruiz", r: "DPT · pelvic health", y: "trail runner", k: "Postpartum return to running. Calm, practical, unembarrassable.", id: "1609371497456-3a55a205d5eb", x: ["Next free", "Fri 12:00 pm"] },
      ]} />
      <Plans h={{ a: "Clear", b: "prices" }} items={[
        { n: "First visit", p: "$140", per: "60 min", d: "Assessment, gait video, plan.", f: ["Written plan", "First exercises", "Superbill for insurance"], cta: "Book" },
        { n: "Follow-up", p: "$120", per: "45 min", d: "What most visits are.", f: ["One-to-one, never doubled up", "Program updated each visit", "App with videos"], hot: true, cta: "Book" },
        { n: "After discharge", p: "$95", per: "/ month", d: "So it stays fixed.", f: ["Monthly strength program", "Text check-ins", "One visit a quarter"], cta: "Join" },
      ]} />
      <Reviews h={{ a: "Back to", b: "running" }} items={[
        ["Ran my first pain-free 10K in two years, eight weeks after starting.", "Chris W.", "runner's knee"],
        ["Kate's ACL program got me back to soccer with numbers to prove it.", "Maya L.", "ACL rehab"],
        ["One-to-one for the full hour. No passing me to an aide.", "Tom H.", "back pain"],
        ["The gait video showed exactly what I was doing wrong.", "Priya S.", "shin splints"],
      ]} />
      <Faq h={{ a: "Physio", b: "questions" }} items={[
        ["Do I need a referral?", "No. Colorado lets you see a physio directly."],
        ["Do you take insurance?", "We're out of network and give you a superbill; most clients get 60–80% back."],
        ["How many visits will I need?", "Most running injuries take 4–6 visits over 6 weeks. We'll say so on day one."],
        ["What should I wear?", "Running kit and the shoes you run in."],
      ]} />
      <Contact title={["Get back", "to running"]} places={[["Clinic", "2701 Walnut St\nDenver, CO 80205"], ["Open", "Mon–Fri 6:30 am – 7 pm\nSat 8–12"]]} fields={[["Name"], ["Phone", "tel"]]} select={["Knee", "Ankle & foot", "Hip & back", "Shoulder", "Post-surgery"]} button="Request a visit" done="We'll text you a time today." legal="Motion Lab Physical Therapy PLLC" socials={["IG", "ST", "G"]} />
    </Pro>
  );
}
