"use client";
import { useEffect, useState } from "react";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Hero, Marquee, Sec, Heading, Services, Story, Steps, Team, Serve, Reviews, Faq, Contact, Reveal, useT, heading } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#DCE2EA", paper: "#FFFFFF", ink: "#0F1B2D", mute: "#5D6B80", soft: "#F1F3F6", line: "rgba(19,41,75,.14)",
  a: "#F26B21", a2: "#FF9A3D", dark: "#13294B", hf: '"Barlow Condensed", Impact, sans-serif', hw: 700, ls: "-0.01em", lh: 0.88,
  bf: '"Barlow", system-ui, sans-serif', r: 18, navDark: true, kicker: "3 trucks out now · next free slot today", star: "●",
  panel: "radial-gradient(ellipse at 90% 100%, #F26B21aa, transparent 55%), #13294B",
};
const JOBS = [
  { t: "Leaking tap or faucet", p: [125, 210], inc: "Washer or cartridge replaced, 1-year warranty on parts", mins: 45 },
  { t: "Blocked drain or toilet", p: [149, 295], inc: "Snake or hydro-jet, camera check if it comes back", mins: 60 },
  { t: "No hot water", p: [180, 420], inc: "Diagnose & repair. New 50-gal heater installed from $1,650", mins: 90 },
  { t: "Burst or leaking pipe", p: [220, 680], inc: "Shut-off, repair, pressure test. Drywall patch quoted separately", mins: 120 },
  { t: "Running toilet", p: [95, 160], inc: "Flapper, fill valve or both. Saves ~200 gallons a day", mins: 30 },
];
const Logo = () => <svg width="30" height="30" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#13294B" /><path d="M10 14h12a6 6 0 0 1 6 6v8" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><path d="M28 31c-2 0-3-1.5-3-3s3-5 3-5 3 3.5 3 5-1 3-3 3Z" fill="#F26B21" /></svg>;

function PriceChecker() {
  const T = useT();
  const [job, setJob] = useState(0); const [after, setAfter] = useState(false); const [slot, setSlot] = useState(null); const [slots, setSlots] = useState([]);
  useEffect(() => {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Chicago" }));
    const out = []; for (let h = Math.max(8, now.getHours() + 2); h <= 18 && out.length < 4; h += 2) out.push(`${h > 12 ? h - 12 : h}:${h % 4 ? "30" : "00"} ${h >= 12 ? "pm" : "am"} today`);
    setSlots([...out, "8:00 am tomorrow", "10:30 am tomorrow", "1:00 pm tomorrow"].slice(0, 4));
  }, []);
  const j = JOBS[job]; const m = after ? 1.5 : 1;
  return (
    <Sec id="prices">
      <Heading kicker="Flat-rate price checker" a="What's the" b="problem?" sub="Pick the job. You'll see the price range we'd text you before starting, and the next open slots." />
      <div className="mx-auto mt-14 grid max-w-[1200px] gap-4 lg:grid-cols-[1fr_1.15fr]">
        <div className="grid content-start gap-2">
          {JOBS.map((x, i) => (
            <button key={x.t} type="button" onClick={() => { setJob(i); setSlot(null); }} className="flex items-center justify-between px-5 py-4 text-left text-[18px] font-medium transition" style={{ borderRadius: 14, background: job === i ? T.dark : T.soft, color: job === i ? "#fff" : T.ink }}>
              {x.t}<span className="text-[14px] opacity-70">${x.p[0]}+</span>
            </button>
          ))}
          <label className="mt-3 flex cursor-pointer items-center gap-3 text-[15px]">
            <span className="relative h-7 w-12 rounded-full transition" style={{ background: after ? T.a : "#CBD2DC" }}><motion.span className="absolute top-1 h-5 w-5 rounded-full bg-white" animate={{ left: after ? 26 : 4 }} /></span>
            <input type="checkbox" checked={after} onChange={(e) => setAfter(e.target.checked)} className="sr-only" />It&rsquo;s after 5 pm, a Sunday or a holiday
          </label>
        </div>
        <div className="relative overflow-hidden p-7 text-white sm:p-10" style={{ borderRadius: 26, background: T.panel }}>
          <AnimatePresence mode="wait">
            <motion.div key={job + String(after)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }}>
              <p className="text-[14px] opacity-70">{j.t} · usually {j.mins} min</p>
              <p className="mt-2 text-[76px] sm:text-[96px]" style={heading(T)}>${Math.round(j.p[0] * m)}–${Math.round(j.p[1] * m)}</p>
              <p className="mt-3 max-w-md text-[16px] opacity-85">{j.inc}.</p>
              {after && <p className="mt-2 text-[14px]" style={{ color: T.a2 }}>After-hours rate: time and a half. Still no call-out fee.</p>}
            </motion.div>
          </AnimatePresence>
          <p className="mt-10 text-[12px] font-semibold uppercase tracking-[0.1em] opacity-70">Next open slots</p>
          <div className="mt-3 flex flex-wrap gap-2">{slots.map((s) => <button key={s} type="button" onClick={() => setSlot(s)} className="px-4 py-2.5 text-[14px] font-medium transition" style={{ borderRadius: 999, ...(slot === s ? { background: "#fff", color: T.dark } : { background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.2)" }) }}>{s}</button>)}</div>
          <AnimatePresence>{slot && (
            <motion.form initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} onSubmit={(e) => e.preventDefault()} className="overflow-hidden">
              <div className="mt-6 grid gap-3 sm:grid-cols-2">{["Name", "Mobile", "Street address", "ZIP"].map((l) => <input key={l} placeholder={l} className="border-b bg-transparent py-3 text-[15px] outline-none placeholder:text-white/40" style={{ borderColor: "rgba(255,255,255,.25)" }} />)}</div>
              <button className="mt-6 w-full py-4 text-[20px]" style={{ ...heading(T), background: T.a, borderRadius: 999 }}>Book {slot}</button>
              <p className="mt-2 text-center text-[13px] opacity-70">You&rsquo;ll get a text with the plumber&rsquo;s name and photo.</p>
            </motion.form>
          )}</AnimatePresence>
        </div>
      </div>
    </Sec>
  );
}

export default function Plumber({ site }) {
  return (
    <Pro theme={T} site={site} logo={<Logo />} brand="FlowFix" nav={[["Prices", "#prices"], ["Services", "#services"], ["Area", "#area"], ["Team", "#team"]]} cta="Get a price">
      <Hero v="split" title={["The price", "before the", "wrench."]} img="1676210134188-4c05dd172f89" img2="1749532125405-70950966b0e5" pos="center"
        sub="Flat-rate plumbing for Dallas, Richardson and Garland. You approve the price on your phone before we start. No call-out fee 8 am – 5 pm, Monday to Saturday."
        ctas={[["Check my price", "#prices"], ["(214) 550-8820", "tel:+12145508820"]]}
        stats={[[{ to: 4.9, dec: 1 }, "on Google, 1,180 reviews"], [{ to: 2, s: " hr" }, "typical arrival in our ZIPs"], ["$0", "call-out fee, daytime"]]}
        chips={[["✓", "Price approved", "Ray · $149 · drain"], ["⏱", "On the way", "ETA 38 min"]]} />
      <Marquee items={["Leaks", "Drains", "Water heaters", "Burst pipes", "Toilets", "Gas lines", "Sump pumps", "Re-pipes"]} />
      <PriceChecker />
      <Services h={{ a: "Everything that", b: "runs on water", sub: "Same flat-rate rules for every job: price first, 1-year warranty on our work." }} items={[
        { t: "Repairs", d: "Leaks, clogs, running toilets, noisy pipes. Most done in one visit.", p: "From $95" },
        { t: "Water heaters", d: "Tank and tankless. Same-day swap on 40 and 50-gallon tanks we keep on the truck.", p: "From $1,650" },
        { t: "Drains & sewer", d: "Hydro-jetting and camera inspections. You get the video.", p: "From $149" },
        { t: "Emergencies", d: "24/7. A real person answers. Shut-off guidance on the phone while we drive.", p: "1.5× rate" },
      ]} />
      <Steps id="before" h={{ a: "Check these", b: "before you call", sub: "Free advice. About one call in ten, it's one of these and you don't need us." }} items={[
        ["2 min", "No hot water?", "Gas heater: look through the window at the bottom. No blue flame means the pilot is out — relight steps are on the label."],
        ["1 min", "Toilet won't stop?", "Lift the tank lid. If the chain is caught under the flapper, unhook it. Fixed."],
        ["3 min", "Disposal hums?", "Turn it off. Use the hex key underneath to turn it back and forth, then press the red reset button."],
        ["30 sec", "Low pressure?", "Unscrew the aerator on the tap and rinse it. Grit from the mains collects there."],
      ]} />
      <Story h={{ a: "Why flat-rate", b: "beats by-the-hour", sub: "An hourly plumber earns more when the job goes slowly. We don't." }} img="1785682118449-21da8825754d" img2="1676210134188-4c05dd172f89" points={[
        ["The price is fixed before we start", "It arrives by text with what's included. You tap approve, or you don't and owe nothing."],
        ["Parts at cost plus 20%", "Receipts on request. We'll tell you if a $40 part beats a new unit."],
        ["Shoe covers, drop cloths, photos", "Before and after photos of every job go on your invoice."],
      ]} stats={[[{ to: 11800, s: "+" }, "jobs since 2014"], ["M-41872", "master licence"], ["$2M", "insured"]]} />
      <Team h={{ a: "Plumbers you'll", b: "actually meet", cta: "Request" }} items={[
        { n: "Ray Delgado", r: "Master plumber, owner", y: "22 years", k: "Started FlowFix with one van in 2014. Still does the water heater installs himself.", id: "1749532125405-70950966b0e5", x: ["Licence", "TSBPE M-41872"] },
        { n: "Tasha Brooks", r: "Journeyman", y: "9 years", k: "Water heaters and gas lines. The one who answers the 2 am calls.", id: "1785682118449-21da8825754d", x: ["Next free", "Today 3:30 pm"] },
        { n: "Marco Ruiz", r: "Drain specialist", y: "7 years", k: "Runs the camera truck. If a drain keeps coming back, Marco finds out why.", id: "1771594836586-837aa05be563", x: ["Next free", "Tomorrow 8:00 am"] },
      ]} />
      <Serve id="area" label={["Where we", "go"]} img="1505843513577-22bb7d21e455" items={[["Lakewood", "75214 · 75218"], ["Uptown", "75201 · 75204 · 75219"], ["Preston Hollow", "75225 · 75230"], ["Richardson", "75080 · 75081"], ["Garland", "75040 · 75041 · 75043"]]} />
      <Reviews h={{ a: "4.9 stars from", b: "1,180 neighbours" }} items={[
        ["Showed up at 7:40 for an 8:00 slot, fixed the water heater in an hour, charged exactly the price on the text.", "Brenda T.", "Lakewood"],
        ["Ray told me I didn't need a new heater, just a $40 part. Who does that?", "Chris O.", "Richardson"],
        ["Burst pipe at 2 am on a Sunday. Tasha was here by 3.", "Amir K.", "East Dallas"],
        ["They sent the camera video of my sewer line. First time anyone showed me the problem.", "Linda P.", "Garland"],
        ["Price on the text, price on the invoice. Same number.", "Devon S.", "Uptown"],
      ]} />
      <Faq h={{ a: "Straight", b: "answers", sub: "Anything else, text (214) 550-8820." }} items={[
        ["Do you charge to come out?", "No, not 8 am – 5 pm Monday to Saturday. After hours there's no call-out fee either, but the job is charged at 1.5×."],
        ["What if the job turns out bigger?", "We stop, text you the new price and why, and only carry on if you approve it."],
        ["Is the work guaranteed?", "One year on our labour, and the manufacturer's warranty on parts — we register it for you."],
        ["Do you do landlords and property managers?", "Yes. We bill the account and send photos to the tenant and the manager."],
      ]} />
      <Contact title={["Book a plumber", "today"]} places={[["Office", "2900 Commerce St\nDallas TX 75226"], ["Hours", "Mon–Sat 8–5 office\nEmergencies 24/7"]]} fields={[["Name"], ["Mobile", "tel"], ["ZIP code"]]} select={["What's wrong?", ...JOBS.map((j) => j.t), "Something else"]} button="Text me a price" done="We'll text a price and slot within 15 minutes." legal="FlowFix Plumbing LLC · TSBPE M-41872" socials={["G", "ND", "FB"]} />
    </Pro>
  );
}
