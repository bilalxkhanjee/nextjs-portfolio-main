"use client";
import { useEffect, useState } from "react";
import "@fontsource-variable/manrope";
import { img } from "../../work/data/photos";
import { In, ease } from "./kit";
import { glass, Float } from "./fx";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Marquee, Sec, Heading, Services, Story, Steps, Team, Plans, Prices, Bento, Cards, Gallery, Reviews, Faq, Contact } from "./pro";

const C = { grey: "#E4E5E7", card: "#F4F5F6", ink: "#17191C", mute: "#71757C", lime: "#C9F25C" };
const VISITS = [["Same-day sick visit", "Colds, UTIs, rashes, ear pain", "$35 copay with most plans"], ["Annual physical", "Bloodwork, screenings, vaccines", "Usually $0 with insurance"], ["Kids & sports physicals", "Ages 0–18, forms done same day", "$45 self-pay"], ["Telehealth", "Video visit from 7 am to 10 pm", "$49 self-pay"]];

const T = { r: 22, frame: false, page: "#E4E5E7", paper: "#E4E5E7", ink: "#17191C", mute: "#71757C", soft: "#F4F5F6", line: "rgba(23,25,28,.1)", a: "#17191C", a2: "#C9F25C", dark: "#17191C", hf: '"Manrope Variable", system-ui, sans-serif', hw: 700, up: false, ls: "-0.045em", lh: 0.95, bf: '"Manrope Variable", system-ui, sans-serif', hl: "#5E7F1E", btnDark: false, panel: "radial-gradient(ellipse at 85% 0%, rgba(201,242,92,.25), transparent 55%), #17191C" };

function Top() {
  const [wait, setWait] = useState(null);
  const [v, setV] = useState(0);
  useEffect(() => { const f = () => { const d = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" })); const h = d.getHours(); setWait(h < 8 || h >= 20 ? null : 8 + ((h * 7 + d.getMinutes()) % 23)); }; f(); const i = setInterval(f, 60000); return () => clearInterval(i); }, []);
return (
<> (
    <div className=" p-3 sm:p-5" style={{ background: "#2A2C30", fontFamily: '"Manrope Variable", system-ui, sans-serif', color: C.ink }}>
      <div className="mx-auto max-w-[1240px] space-y-3">
        <section id="top" className="relative overflow-hidden rounded-[28px]" style={{ background: `linear-gradient(180deg, #D6D8DB, ${C.grey})` }}>
          <header className="relative z-10 flex items-center justify-between px-5 py-4 text-[13px] sm:px-8"><a href="#top" className="font-bold">Northgate Family Clinic</a><nav className="hidden gap-6 md:flex" style={{ color: C.mute }}><a href="#visits">Visits</a><a href="#team">Doctors</a><a href="#find">Find us</a></nav><a href="#visits" className="flex items-center gap-2 rounded-full bg-white/70 py-1.5 pl-4 pr-1.5">Book <span className="grid h-7 w-7 place-items-center rounded-full" style={{ background: C.lime }}>+</span></a></header>
          <div className="relative grid min-h-[520px] items-end lg:grid-cols-2">
            <div className="relative z-10 p-5 pb-10 sm:p-10">
              <span className="rounded-full bg-white/70 px-3 py-1 text-[12px]">Primary care for the whole family</span>
              <In><h1 className="mt-5 text-[11vw] font-semibold leading-[1] tracking-[-0.04em] sm:text-[64px]"><span style={{ color: "#9DA1A8" }}>See a doctor</span><br />today, not in three weeks.</h1></In>
              <a href="#visits" className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold" style={{ background: C.lime }}>Book a visit +</a>
              <div className="mt-10 flex gap-10"><p><span className="block text-[32px] font-semibold" style={{ color: "#7FA324" }}>22</span><span className="text-[13px]" style={{ color: C.mute }}>years in Clintonville</span></p><p><span className="block text-[32px] font-semibold" style={{ color: "#7FA324" }}>9,400</span><span className="text-[13px]" style={{ color: C.mute }}>patients</span></p></div>
            </div>
            <div className="relative h-[460px] lg:h-full">
              <img src={img("1631217868264-e5b90bb7e133", 1200)} alt="Dr. Sarah Kim, family physician" className="absolute inset-0 h-full w-full object-cover [mask-image:linear-gradient(90deg,transparent,black_25%)]" />
              <Float d={0.6} amp={6} className="absolute right-5 top-10"><div className="rounded-full px-4 py-2.5 text-[13px]" style={glass(false)}>✓ In network with 30+ plans</div></Float>
              <Float d={0.8} amp={8} className="absolute bottom-10 left-[10%]"><div className="rounded-[18px] px-4 py-3" style={glass(false)}><p className="text-[12px]" style={{ color: C.mute }}>Walk-in wait right now</p><p className="text-[26px] font-semibold">{wait === null ? "Closed" : `${wait} min`}</p></div></Float>
            </div>
          </div>
        </section>

        <section id="visits" className="rounded-[28px] bg-white p-5 sm:p-10">
          <div className="text-center"><span className="rounded-full px-3 py-1 text-[12px]" style={{ background: C.card }}>Visits</span><In><h2 className="mt-4 text-[34px] font-semibold tracking-[-0.03em] sm:text-[48px]">What do you need today?</h2></In></div>
          <div className="mt-10 grid gap-3 md:grid-cols-4">{VISITS.map(([t, d], i) => <button key={t} type="button" onClick={() => setV(i)} className="rounded-[22px] p-5 text-left transition" style={v === i ? { background: C.ink, color: "#fff" } : { background: C.card }}><p className="text-[18px] font-semibold">{t}</p><p className="mt-2 text-[14px] opacity-70">{d}</p><span className="mt-6 grid h-9 w-9 place-items-center rounded-full" style={{ background: v === i ? C.lime : "#fff", color: C.ink }}>→</span></button>)}</div>
          <AnimatePresence mode="wait">
            <motion.div key={v} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[22px] p-6" style={{ background: C.lime }}>
              <p className="text-[17px]"><b>{VISITS[v][0]}</b> · {VISITS[v][2]}</p>
              <div className="flex flex-wrap gap-2">{["9:20", "10:40", "1:15", "3:50"].map((t) => <button key={t} type="button" className="rounded-full bg-white px-4 py-2 text-[14px] font-medium">Today {t}</button>)}</div>
            </motion.div>
          </AnimatePresence>
        </section>
</div>
</div></>
  );
}

export default function Clinic({ site }) {
  return (
    <Pro theme={T} site={site} nav={false}>
      <Top />

      <Marquee items={["Same-day visits", "Family medicine", "Kids", "Women's health", "Labs on site", "Telehealth"]} />
      <Services v="light" h={{ a: "One clinic for", b: "the whole family" }} items={[
        { t: "Same-day sick visits", d: "Book by 10 am, seen by 4 pm. Most weekdays.", p: "Insurance" },
        { t: "Annual physicals", d: "Bloodwork drawn here, results in your app in 48 hours.", p: "Insurance" },
        { t: "Kids & teens", d: "Check-ups, vaccines, sports physicals.", p: "From 2 weeks old" },
        { t: "Telehealth", d: "Video visits for follow-ups and prescriptions.", p: "$45 self-pay" },
      ]} />
      <Steps h={{ a: "Your", b: "first visit" }} items={[["5 min", "Forms online", "Before you arrive, on your phone."], ["Arrive", "Seen on time", "Average wait: 7 minutes."], ["20 min", "With your doctor", "Not rushed. Questions welcome."], ["48 h", "Results", "In the app, with a note from your doctor."]]} />
      <Team h={{ a: "Doctors who", b: "know your name", cta: "Book with" }} items={[
        { n: "Dr. Aisha Bello", r: "Family medicine · MD", y: "OSU 2010", k: "Whole families, three generations. Takes time over the hard conversations.", id: "1573497019940-1c28c88b4f3e", x: ["Next free", "Today 3:40 pm"] },
        { n: "Dr. Ryan Cole", r: "Family medicine · DO", y: "OU-HCOM 2014", k: "Sports injuries and dads who never see a doctor.", id: "1600878459138-e1123b37cb30", x: ["Next free", "Tomorrow 9:20 am"] },
        { n: "Maria Lopez", r: "Nurse practitioner", y: "FNP-C", k: "Women's health and kids. Fluent in Spanish.", id: "1609436132311-e4b0c9370469", x: ["Next free", "Today 1:10 pm"] },
      ]} />
      <Reviews h={{ a: "Patients", b: "in Columbus" }} items={[
        ["Booked at 8 am, seen by noon. With a sick toddler, that's everything.", "Kayla R.", "Clintonville"],
        ["Dr. Bello has seen three generations of my family.", "James W.", "Linden"],
        ["Bloodwork results were in the app the next day.", "Priya S.", "Northgate"],
        ["Maria explained everything to my mom in Spanish. Thank you.", "Luis G.", "North Linden"],
      ]} />
      <Faq h={{ a: "Clinic", b: "questions" }} items={[
        ["Which insurance do you take?", "Most plans, including Medicaid (CareSource, Molina) and Medicare."],
        ["Can I be seen today?", "Usually. Book by 10 am for a same-day slot."],
        ["Do you take new patients?", "Yes, all ages, from two weeks old."],
        ["Is there parking?", "Free lot behind the building, and the #2 bus stops outside."],
      ]} />
      <Contact title={["Book a", "visit today"]} places={[["Clinic", "4720 N High St\nColumbus, OH 43214"], ["Open", "Mon–Fri 7:30–7\nSat 9–1"]]} fields={[["Name"], ["Phone", "tel"], ["Date of birth"]]} select={["Same-day sick visit", "Physical", "Child check-up", "Telehealth"]} button="Request a visit" done="We'll text you a time within the hour." legal="Northgate Family Clinic LLC" socials={["G", "FB", "IG"]} />
    </Pro>
  );
}
