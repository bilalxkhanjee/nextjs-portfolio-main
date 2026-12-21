"use client";
import { useState } from "react";
import "@fontsource-variable/inter-tight";
import "@fontsource/geist-mono/400.css";
import { In, BackPill, ease } from "./kit";
import { Aurora, glass } from "./fx";
import { motion, AnimatePresence } from "framer-motion";

const C = { night: "#05080B", panel: "#0B1116", ink: "#E8F1EE", mute: "rgba(232,241,238,.55)", line: "rgba(232,241,238,.1)", green: "#3EE6A0" };
const mono = { fontFamily: '"Geist Mono", ui-monospace, monospace' };

const COURSES = [
  { t: "Figma to production React", who: "Lena Park · ex-Linear", h: "14 h", lv: "Intermediate", lessons: ["Reading a design file like an engineer", "Tokens: colour, type, spacing", "Building the component library", "Responsive without breakpoints hell", "Shipping to Vercel"] },
  { t: "SQL for product people", who: "Diego Alvarez · ex-Shopify", h: "9 h", lv: "Beginner", lessons: ["SELECT, and why it's enough 80% of the time", "Joins without fear", "Funnels and retention", "Window functions", "Your first dashboard"] },
  { t: "Automations with n8n", who: "Muhammad Bilal · Zynter Soft", h: "11 h", lv: "Beginner", lessons: ["Triggers, nodes and data", "Gmail and Sheets workflows", "AI agents that call tools", "Error handling", "Selling automations to clients"] },
];

export default function Courses({ site }) {
  const [c, setC] = useState(0);
  const [l, setL] = useState(1);
  const course = COURSES[c];
  return (
    <div className="min-h-screen" style={{ background: C.night, color: C.ink, fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}>
      <section id="top" className="relative overflow-hidden pb-10">
        <Aurora colors={["#1E9E6A", "#0FB5A6", "#1F6FBF"]} />
        <svg className="pointer-events-none absolute bottom-[30%] left-0 w-full opacity-80" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 260 L0 170 L120 120 L240 160 L380 80 L520 150 L700 100 L860 170 L1000 110 L1160 160 L1300 90 L1440 140 L1440 260Z" fill="#06090C" /></svg>
        <header className="relative z-10 mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2 text-[17px] font-semibold"><span className="grid h-7 w-7 place-items-center rounded-[8px] text-[13px]" style={{ background: C.green, color: C.night }}>S</span>SkillForge</a>
          <nav className="hidden gap-7 text-[14px] md:flex" style={{ color: C.mute }}><a href="#learn">Courses</a><a href="#how">How it works</a><a href="#price">Pricing</a></nav>
          <div className="flex gap-2 text-[14px]"><a href="#price" className="hidden rounded-full border px-4 py-1.5 sm:inline" style={{ borderColor: C.line }}>Log in</a><a href="#price" className="rounded-full px-4 py-1.5 font-medium" style={{ background: C.ink, color: C.night }}>Start free</a></div>
        </header>
        <div className="relative z-10 mx-auto max-w-[900px] px-5 pt-20 text-center sm:pt-28">
          <In><h1 className="text-[12vw] font-medium leading-[1] tracking-[-0.035em] sm:text-[68px] lg:text-[80px]">Learn the skill, then <br className="hidden sm:block" />ship the project.</h1></In>
          <In d={0.08}><p className="mx-auto mt-6 max-w-[560px] text-[18px]" style={{ color: C.mute }}>Short, project-based courses taught by people who do the job. Every course ends with something real in your portfolio, reviewed by a mentor.</p></In>
          <In d={0.14}><form onSubmit={(e) => e.preventDefault()} className="mx-auto mt-9 flex max-w-[420px] items-center rounded-full p-1.5" style={glass(true)}><input placeholder="Email address" className="min-w-0 flex-1 bg-transparent px-4 text-[15px] outline-none placeholder:text-white/40" /><button className="rounded-full px-5 py-2.5 text-[14px] font-medium" style={{ background: C.ink, color: C.night }}>Start now</button></form></In>
        </div>

        {/* course player — signature */}
        <In d={0.25} className="relative z-10 mx-auto mt-20 max-w-[1100px] px-5 sm:px-8">
          <div id="learn" className="overflow-hidden rounded-[16px] border shadow-[0_-20px_80px_-20px_rgba(62,230,160,.25)]" style={{ borderColor: C.line, background: C.panel }}>
            <div className="flex items-center gap-3 border-b px-4 py-3 text-[13px]" style={{ borderColor: C.line }}>
              {COURSES.map((x, i) => <button key={x.t} type="button" onClick={() => { setC(i); setL(0); }} className="rounded-full px-3 py-1" style={c === i ? { background: "rgba(62,230,160,.12)", color: C.green } : { color: C.mute }}>{x.t}</button>)}
            </div>
            <div className="grid md:grid-cols-[260px_1fr_220px]">
              <ol className="border-b p-3 text-[14px] md:border-b-0 md:border-r" style={{ borderColor: C.line }}>
                {course.lessons.map((x, i) => <li key={x}><button type="button" onClick={() => setL(i)} className="flex w-full items-center gap-3 rounded-[8px] px-3 py-2.5 text-left" style={l === i ? { background: "rgba(232,241,238,.06)", color: C.ink } : { color: C.mute }}><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px]" style={{ borderColor: i < l ? C.green : C.line, background: i < l ? C.green : "transparent", color: C.night }}>{i < l ? "✓" : ""}</span>{x}</button></li>)}
              </ol>
              <div className="p-6">
                <AnimatePresence mode="wait">
                  <motion.div key={c + "-" + l} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                    <p className="text-[12px]" style={{ ...mono, color: C.green }}>LESSON {l + 1} OF {course.lessons.length}</p>
                    <p className="mt-2 text-[24px] font-medium tracking-tight">{course.lessons[l]}</p>
                    <div className="relative mt-5 aspect-video overflow-hidden rounded-[12px]" style={{ background: "linear-gradient(135deg,#0F2A24,#0B1A2A)" }}>
                      <div className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full" style={glass(true)}>▶</span></div>
                      <p className="absolute bottom-3 left-3 text-[12px]" style={{ ...mono, color: C.mute }}>{12 + l * 3}:{l % 2 ? "40" : "05"}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="border-t p-5 text-[13px] md:border-l md:border-t-0" style={{ borderColor: C.line }}>
                <p style={{ color: C.mute }}>Taught by</p><p className="mt-1 text-[15px]">{course.who}</p>
                <p className="mt-5" style={{ color: C.mute }}>Length</p><p className="mt-1 text-[15px]">{course.h} · {course.lv}</p>
                <p className="mt-5" style={{ color: C.mute }}>Your progress</p>
                <div className="mt-2 h-1.5 rounded-full" style={{ background: C.line }}><motion.div className="h-full rounded-full" style={{ background: C.green }} animate={{ width: `${(l / course.lessons.length) * 100}%` }} /></div>
              </div>
            </div>
          </div>
        </In>
      </section>

      <section id="how" className="mx-auto grid max-w-[1240px] gap-px px-5 py-24 sm:px-8 md:grid-cols-3">
        {[["Project first", "Every course is built around one portfolio project. You'll have it on GitHub by the end."], ["Real review", "A mentor reviews your project in a 20-minute video call. Not an AI, not a quiz."], ["Keep it forever", "Pay once per course or subscribe. Either way, the lessons stay yours."]].map(([t, d], i) => <In key={t} d={i * 0.06}><div className="h-full border-t py-6 md:border-l md:border-t-0 md:px-6" style={{ borderColor: C.line }}><p className="text-[22px] font-medium">{t}</p><p className="mt-3 text-[15px] leading-relaxed" style={{ color: C.mute }}>{d}</p></div></In>)}
      </section>

      <section id="price" className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8">
        <div className="grid gap-8 rounded-[20px] border p-8 sm:p-12 md:grid-cols-2" style={{ borderColor: C.line, background: C.panel }}>
          <div><h2 className="text-[40px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[52px]">$29 a month, or $149 a course.</h2><p className="mt-4 text-[15px]" style={{ color: C.mute }}>First two lessons of every course are free. Student and Global South pricing: 60% off, no questions.</p></div>
          <div className="self-end text-[14px]" style={{ color: C.mute }}><p>11,800 learners · 4.8 average course rating · 63 mentors</p><a href="#top" className="mt-5 inline-block rounded-full px-6 py-3 text-[14px] font-medium" style={{ background: C.green, color: C.night }}>Start learning free</a></div>
        </div>
        <p className="mt-8 flex flex-wrap justify-between gap-3 text-[12px]" style={{ ...mono, color: C.mute }}><span>SKILLFORGE ACADEMY, INC. · REMOTE-FIRST</span><span>CONCEPT PROJECT · MUHAMMAD BILAL</span></p>
      </section>
      <BackPill slug={site.slug} dark />
    </div>
  );
}
