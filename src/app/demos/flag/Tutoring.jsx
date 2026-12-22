"use client";
import { useState } from "react";
import "@fontsource-variable/inter-tight";
import { In, ease } from "./kit";
import { Scene3D } from "../three";
import { glass } from "./fx";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Marquee, Sec, Heading, Services, Story, Steps, Team, Plans, Prices, Bento, Cards, Gallery, Reviews, Faq, Contact } from "./pro";

const C = { bg: "#0A0B12", ink: "#F2F1F6", mute: "rgba(242,241,246,.58)", line: "rgba(242,241,246,.12)" };
const grain = { backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")" };

const SUBJ = { Maths: ["Ayesha K.", "Cambridge maths, 9 years teaching GCSE & A-level"], English: ["Tom R.", "Former head of English, Moseley School"], Science: ["Dr. Ravi P.", "PhD chemistry, examiner for AQA"], "11+": ["Grace O.", "Got 140 pupils into King Edward's grammar schools"] };
const LEVELS = ["Year 5–6 / 11+", "GCSE", "A-level"];

const T = { r: 22, frame: false, page: "#0A0B12", paper: "#0A0B12", ink: "#F2F1F6", mute: "rgba(242,241,246,.58)", soft: "#141623", line: "rgba(242,241,246,.12)", a: "#8B7CFF", a2: "#B9AEFF", dark: "#141623", on: "#0A0B12", hf: '"Inter Tight Variable", system-ui, sans-serif', hw: 600, up: false, ls: "-0.04em", lh: 0.98, bf: '"Inter Tight Variable", system-ui, sans-serif', darkPill: true, panel: "radial-gradient(ellipse at 85% 0%, rgba(139,124,255,.25), transparent 55%), #141623" };

function Top() {
  const [s, setS] = useState("Maths");
  const [lv, setLv] = useState(1);
  const [mode, setMode] = useState("Online");
  const price = [32, 38, 46][lv] + (mode === "In person" ? 8 : 0);
return (
<> (
    <div className="" style={{ background: C.bg, color: C.ink, fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}>
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-x-[-20%] top-[-30%] h-[90%] rounded-[50%] blur-[60px]" style={{ background: "conic-gradient(from 200deg at 50% 60%, #F4A07A, #7A3FA0, #1B2A6E, #0E7C86, #F4A07A)" }} />
        <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={grain} />
        <div className="absolute inset-x-0 bottom-0 h-[55%]" style={{ background: `linear-gradient(transparent, ${C.bg})` }} />
        <header className="relative z-10 mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 sm:px-8"><a href="#top" className="text-[22px] font-semibold tracking-tight">BrightMinds.</a><nav className="hidden gap-8 text-[14px] md:flex" style={{ color: C.mute }}><a href="#match">Find a tutor</a><a href="#why">Why us</a><a href="#price">Prices</a></nav><a href="#match" className="rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-black">Free trial lesson</a></header>
        <div className="relative z-10 mx-auto max-w-[900px] px-5 pb-32 pt-24 text-center">
          <p className="text-[13px] uppercase tracking-[0.2em]" style={{ color: C.mute }}>Tutoring in Birmingham & online</p>
          <In><h1 className="mt-6 text-[17vw] font-semibold leading-[0.88] tracking-[-0.05em] sm:text-[120px]" style={{ backgroundImage: "linear-gradient(180deg,#fff 30%,#8A8796)", WebkitBackgroundClip: "text", color: "transparent" }}>Bright<br />Minds</h1></In>
          <a href="#match" className="mt-10 inline-block rounded-full border px-6 py-3 text-[14px]" style={{ borderColor: "rgba(255,255,255,.4)" }}>Match me with a tutor</a>
        </div>
      </section>
      <div className="relative z-10 mx-auto grid max-w-[1240px] grid-cols-2 border-y md:grid-cols-4" style={{ borderColor: C.line, background: "#11121A" }}>{[["Location", "Birmingham / online"], ["Lesson", "60 minutes"], ["Tutors", "38, all DBS-checked"], ["Grades", "79% up one grade or more"]].map(([k, v], i) => <div key={k} className={`px-6 py-6 ${i ? "border-l" : ""}`} style={{ borderColor: C.line }}><p className="text-[11px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>{k}</p><p className="mt-1 text-[16px]">{v}</p></div>)}</div>

      <section id="why" className="relative overflow-hidden py-28">
        <div className="text-center"><p className="text-[22px]">✦</p><In><h2 className="mt-4 text-[44px] font-medium tracking-[-0.03em] sm:text-[60px]">What&rsquo;s in it for your child?</h2></In></div>
        <div className="relative mx-auto mt-16 max-w-[1240px] px-5 sm:px-8">
          <div className="pointer-events-none absolute inset-x-[-10%] bottom-[-30%] h-[70%] rounded-[50%] blur-[70px]" style={{ background: "linear-gradient(90deg,#0E7C86,#7A3FA0,#F4A07A)" }} />
          <Scene3D kind="glass" colors={["#CFD6E6", "#9AA8C9"]} className="pointer-events-none absolute -inset-x-10 bottom-[-20%] z-20 h-[70%]" />
          <div className="relative z-10 grid gap-4 md:grid-cols-4">{[["One tutor, all year", "The same person every week, who knows how your child thinks."], ["Mock-exam marking", "Real past papers marked to the board's scheme, every half term."], ["A note after every lesson", "What we covered, what clicked, what to practise. Two minutes to read."], ["No contract", "Pay lesson by lesson. Stop when you like."]].map(([t, d], i) => <In key={t} d={i * 0.06}><div className="flex h-[320px] flex-col justify-between rounded-[22px] p-6" style={{ ...glass(true), background: "rgba(20,20,30,.55)" }}><div><p className="text-[22px] font-medium">{t}</p><p className="mt-3 text-[15px]" style={{ color: C.mute }}>{d}</p></div><p className="text-right text-[34px]" style={{ color: "rgba(255,255,255,.35)" }}>0{i + 1}</p></div></In>)}</div>
        </div>
      </section>

      {/* match — signature */}
      <section id="match" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8">
        <In><h2 className="text-[44px] font-medium tracking-[-0.03em] sm:text-[60px]">Find the right tutor</h2></In>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-8">
            {[["Subject", Object.keys(SUBJ), s, setS], ["Level", LEVELS, LEVELS[lv], (x) => setLv(LEVELS.indexOf(x))], ["Where", ["Online", "In person"], mode, setMode]].map(([l, opts, val, set]) => (
              <div key={l}><p className="text-[12px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>{l}</p><div className="mt-3 flex flex-wrap gap-2">{opts.map((o) => <button key={o} type="button" onClick={() => set(o)} className="rounded-full border px-5 py-2.5 text-[15px]" style={val === o ? { background: C.ink, color: C.bg, borderColor: C.ink } : { borderColor: C.line }}>{o}</button>)}</div></div>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={s + lv + mode} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} className="rounded-[24px] p-8" style={{ background: "linear-gradient(135deg,#1B1D2B,#101118)", border: `1px solid ${C.line}` }}>
              <p className="text-[12px] uppercase tracking-[0.15em]" style={{ color: C.mute }}>Your match</p>
              <p className="mt-3 text-[34px] font-medium tracking-tight">{SUBJ[s][0]}</p>
              <p className="mt-1 text-[15px]" style={{ color: C.mute }}>{SUBJ[s][1]}</p>
              <p className="mt-8 text-[64px] font-semibold leading-none tracking-[-0.04em]">£{price}<span className="text-[16px] font-normal" style={{ color: C.mute }}> / hour</span></p>
              <p className="mt-2 text-[14px]" style={{ color: C.mute }}>{LEVELS[lv]} · {mode}{mode === "In person" ? " in Edgbaston, Moseley or Harborne" : " on our whiteboard, recorded for revision"}</p>
              <button type="button" className="mt-8 w-full rounded-full bg-white py-4 text-[15px] font-medium text-black">Book a free 30-minute trial</button>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
</div></>
  );
}

export default function Tutoring({ site }) {
  return (
    <Pro theme={T} site={site} nav={false}>
      <Top />

      <Marquee items={["GCSE Maths", "A-level Physics", "11+", "English", "Chemistry", "Online or in Edgbaston"]} />
      <Bento h={{ a: "Results,", b: "not hours" }} items={[
        { t: "Tutors who teach, not just know", d: "Every tutor is a qualified teacher or a recent top graduate we've trained.", img: "1515378960530-7c0da6231fb1" },
        { t: "average grade improvement", v: "+1.6" },
        { t: "students this year", v: { to: 640 } },
        { t: "Parents see every session", d: "A two-line report after each lesson, and a call every half-term.", img: "1513258496099-48168024aec0" },
        { t: "first session if it's not a fit", v: "Free" },
      ]} />
      <Steps h={{ a: "How it", b: "starts" }} items={[["15 min", "Call", "We talk about the subject, the exam board and the target."], ["48 h", "Match", "We pick a tutor and send you their profile first."], ["Week 1", "Trial", "First session free if it isn't the right fit."], ["Every week", "Report", "Two lines after each session. A call each half-term."]]} />
      <Plans h={{ a: "Pricing", b: "per hour" }} items={[
        { n: "GCSE", p: "£42", per: "/ hour", d: "Years 10–11.", f: ["Exam-board specific", "Past papers marked", "Weekly report"], cta: "Find a tutor" },
        { n: "A-level", p: "£52", per: "/ hour", d: "Years 12–13.", f: ["Specialist tutors", "Coursework support", "UCAS advice"], hot: true, cta: "Find a tutor" },
        { n: "11+", p: "£45", per: "/ hour", d: "Grammar school entry.", f: ["GL & CEM papers", "Mock exams each term", "Small groups available"], cta: "Find a tutor" },
      ]} />
      <Team h={{ a: "Tutors", b: "students like", cta: "Request" }} items={[
        { n: "Priya Shah", r: "Maths & Further Maths", y: "PGCE · 9 yrs", k: "Head of maths at a Birmingham academy. Makes algebra feel obvious.", id: "1764971591006-b6eb67a8f0cb", x: ["Students", "41"] },
        { n: "Tom Ellis", r: "Physics & Chemistry", y: "Oxford MPhys", k: "Explains with whiteboard diagrams. Patient with exam nerves.", id: "1600878459138-e1123b37cb30", x: ["Students", "28"] },
        { n: "Amara Okeke", r: "English", y: "PGCE · 7 yrs", k: "Essays, poetry and the set texts nobody wants to read.", id: "1573497019940-1c28c88b4f3e", x: ["Students", "35"] },
      ]} />
      <Reviews h={{ a: "Parents", b: "and students" }} items={[
        ["From a 4 to a 7 in GCSE Maths in eight months.", "Mrs Khan", "parent, Year 11"],
        ["Tom made physics make sense. I'm doing it at uni now.", "Jacob R.", "A-level student"],
        ["The weekly reports mean I actually know what's happening.", "Mr Adeyemi", "parent, Year 6"],
        ["Passed the 11+ for King Edward's. Couldn't have done it without Priya.", "Aisha", "Year 6"],
      ]} />
      <Faq h={{ a: "Parent", b: "questions" }} items={[
        ["Online or in person?", "Both. Our centre is in Edgbaston; online uses a shared whiteboard and recordings."],
        ["Are tutors DBS-checked?", "Every tutor has an enhanced DBS check, renewed every three years."],
        ["What if we don't get on with the tutor?", "Tell us. We'll match someone else, and that session is free."],
        ["Is there a contract?", "No. Pay monthly, stop with two weeks' notice."],
      ]} />
      <Contact title={["Book a free", "15-minute call"]} places={[["Centre", "54 Hagley Road\nEdgbaston, Birmingham B16 8PE"], ["Open", "Mon–Fri 3:30–8\nSat 9–2"]]} fields={[["Parent's name"], ["Email", "email"]]} select={["GCSE", "A-level", "11+", "Primary"]} button="Book a call" done="We'll email you a time for the call." legal="BrightMinds Tutoring Ltd" socials={["FB", "IG", "G"]} />
    </Pro>
  );
}
