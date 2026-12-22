"use client";
import { useState } from "react";
import "@fontsource-variable/inter-tight";
import "@fontsource/geist-mono/400.css";
import { motion, AnimatePresence } from "framer-motion";
import { Aurora, glass } from "./fx";
import { Pro, Hero, Logos, Sec, Heading, Bento, Steps, Plans, Team, Reviews, Faq, Contact, useT } from "./pro";

const T = {
  page: "#020405", paper: "#05080B", ink: "#E8F1EE", mute: "rgba(232,241,238,.55)", soft: "#0D151B", line: "rgba(232,241,238,.1)",
  a: "#3EE6A0", a2: "#3EE6A0", dark: "#0B1116", on: "#05080B", hf: '"Inter Tight Variable", system-ui, sans-serif', hw: 500, up: false, ls: "-0.04em", lh: 1,
  bf: '"Inter Tight Variable", system-ui, sans-serif', r: 16, darkPill: true, btnDark: true, kicker: "New: Automations with n8n", star: "→",
  panel: "radial-gradient(ellipse at 85% 0%, rgba(62,230,160,.18), transparent 55%), #0B1116",
};
const mono = { fontFamily: '"Geist Mono", ui-monospace, monospace' };
const COURSES = [
  { t: "Figma to production React", who: "Lena Park · ex-Linear", h: "14 h", lv: "Intermediate", lessons: ["Reading a design file like an engineer", "Tokens: colour, type, spacing", "Building the component library", "Responsive without breakpoints hell", "Shipping to Vercel"] },
  { t: "SQL for product people", who: "Diego Alvarez · ex-Shopify", h: "9 h", lv: "Beginner", lessons: ["SELECT, and why it's enough 80% of the time", "Joins without fear", "Funnels and retention", "Window functions", "Your first dashboard"] },
  { t: "Automations with n8n", who: "Muhammad Bilal · Zynter Soft", h: "11 h", lv: "Beginner", lessons: ["Triggers, nodes and data", "Gmail and Sheets workflows", "AI agents that call tools", "Error handling", "Selling automations to clients"] },
];

function Player() {
  const T = useT(); const [c, setC] = useState(0); const [l, setL] = useState(1); const course = COURSES[c];
  return (
    <div id="learn" className="overflow-hidden rounded-[16px] border shadow-[0_-20px_80px_-20px_rgba(62,230,160,.25)]" style={{ borderColor: T.line, background: T.dark }}>
      <div className="flex gap-3 overflow-x-auto border-b px-4 py-3 text-[13px]" style={{ borderColor: T.line }}>{COURSES.map((x, i) => <button key={x.t} type="button" onClick={() => { setC(i); setL(0); }} className="shrink-0 rounded-full px-3 py-1" style={c === i ? { background: "rgba(62,230,160,.12)", color: T.a } : { color: T.mute }}>{x.t}</button>)}</div>
      <div className="grid md:grid-cols-[260px_1fr_220px]">
        <ol className="border-b p-3 text-[14px] md:border-b-0 md:border-r" style={{ borderColor: T.line }}>{course.lessons.map((x, i) => <li key={x}><button type="button" onClick={() => setL(i)} className="flex w-full items-center gap-3 rounded-[8px] px-3 py-2.5 text-left" style={l === i ? { background: "rgba(232,241,238,.06)", color: T.ink } : { color: T.mute }}><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px]" style={{ borderColor: i < l ? T.a : T.line, background: i < l ? T.a : "transparent", color: T.paper }}>{i < l ? "✓" : ""}</span>{x}</button></li>)}</ol>
        <div className="p-6"><AnimatePresence mode="wait"><motion.div key={c + "-" + l} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <p className="text-[12px]" style={{ ...mono, color: T.a }}>LESSON {l + 1} OF {course.lessons.length}</p>
          <p className="mt-2 text-[24px] font-medium tracking-tight">{course.lessons[l]}</p>
          <div className="relative mt-5 aspect-video overflow-hidden rounded-[12px]" style={{ background: "linear-gradient(135deg,#0F2A24,#0B1A2A)" }}><div className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full" style={glass(true)}>▶</span></div><p className="absolute bottom-3 left-3 text-[12px]" style={{ ...mono, color: T.mute }}>{12 + l * 3}:{l % 2 ? "40" : "05"}</p></div>
        </motion.div></AnimatePresence></div>
        <div className="border-t p-6 text-[14px] md:border-l md:border-t-0" style={{ borderColor: T.line }}>
          <p style={{ color: T.mute }}>Teacher</p><p className="mt-1 font-medium">{course.who}</p>
          <p className="mt-5" style={{ color: T.mute }}>Length · level</p><p className="mt-1 font-medium">{course.h} · {course.lv}</p>
          <p className="mt-5" style={{ color: T.mute }}>Progress</p><div className="mt-2 h-1.5 rounded-full" style={{ background: T.line }}><motion.div className="h-full rounded-full" style={{ background: T.a }} animate={{ width: `${(l / course.lessons.length) * 100}%` }} /></div>
          <p className="mt-5 text-[13px]" style={{ color: T.mute }}>Ends with a project reviewed by a mentor within 48 h.</p>
        </div>
      </div>
    </div>
  );
}

export default function Courses({ site }) {
  return (
    <Pro theme={T} site={site} brand="SkillForge" logo={<span className="grid h-7 w-7 place-items-center rounded-[8px] text-[13px]" style={{ background: "#3EE6A0", color: "#05080B" }}>S</span>} nav={[["Courses", "#learn"], ["How it works", "#process"], ["Mentors", "#team"], ["Pricing", "#pricing"]]} cta="Start free">
      <Hero bg={<Aurora colors={["#1E9E6A", "#0FB5A6", "#1F6FBF"]} />} v="dark" title={["Learn the skill, then", "ship the project."]} sub="Short, project-based courses taught by people who do the job. Every course ends with something real in your portfolio, reviewed by a mentor." ctas={[["Try a lesson free", "#learn"], ["See pricing", "#pricing"]]}>
        <Player />
      </Hero>
      <Logos label="Graduates now work at" items={["Linear", "Shopify", "Vercel", "Monzo", "Canva", "Deel"]} />
      <Bento h={{ a: "Built for people", b: "with a day job" }} items={[
        { t: "Lessons under 15 minutes", d: "Fits a lunch break. Pick up on your phone where you left off.", img: "1515378960530-7c0da6231fb1" },
        { t: "average completion rate", v: { to: 74, s: "%" } },
        { t: "mentor review turnaround", v: "48 h" },
        { t: "A real project at the end", d: "Not a quiz. A thing you built, reviewed line by line by a mentor.", img: "1513258496099-48168024aec0" },
        { t: "learners this year", v: { to: 38000, s: "+" } },
      ]} />
      <Steps id="process" h={{ a: "How a course", b: "works" }} items={[["Week 1", "Watch & build", "Short lessons, each with a small task in your own repo."], ["Weeks 2–3", "The project", "One real thing, start to finish. Templates for the boring parts."], ["48 h", "Mentor review", "Line-by-line comments from someone who does it for a living."], ["Done", "Certificate & portfolio", "A case study page, ready to link from your CV."]]} />
      <Plans h={{ a: "Simple", b: "pricing", sub: "Cancel any time. Your projects stay yours." }} items={[
        { n: "Free", p: "$0", per: "", d: "First two lessons of every course.", f: ["No card needed", "Community forum", "Progress saved"], cta: "Start free" },
        { n: "Pro", p: "$29", per: "/ month", d: "Everything, with mentor reviews.", f: ["All courses", "Unlimited mentor reviews", "Certificates", "Office hours twice a week"], hot: true, cta: "Start 7-day trial" },
        { n: "Team", p: "$22", per: "/ seat / mo", d: "For teams of 5 or more.", f: ["Everything in Pro", "Progress dashboard", "Custom learning paths"], cta: "Talk to us" },
      ]} />
      <Team h={{ a: "Taught by people", b: "who do the job", cta: "Learn with" }} items={[
        { n: "Lena Park", r: "Figma to React", y: "ex-Linear", k: "Built design systems at Linear for four years. Strict about tokens.", id: "1701096374092-bb70915fdc5c", x: ["Learners", "9,400"] },
        { n: "Diego Alvarez", r: "SQL for product", y: "ex-Shopify", k: "Ran analytics for Shopify's merchant team. Makes joins feel obvious.", id: "1600878459138-e1123b37cb30", x: ["Learners", "12,100"] },
        { n: "Muhammad Bilal", r: "Automations with n8n", y: "Zynter Soft", k: "Builds n8n automations for agencies and small businesses.", id: "1771594836586-837aa05be563", x: ["Learners", "3,200"] },
      ]} />
      <Reviews h={{ a: "Learners who", b: "shipped" }} items={[
        ["The mentor review on my React project was better than my last code review at work.", "Aisha R.", "now at Vercel"],
        ["Fifteen-minute lessons meant I actually finished.", "Tom H.", "product manager"],
        ["Built a lead-gen automation in the n8n course and sold it to a client the next week.", "Kofi M.", "freelancer"],
        ["SQL finally clicked. I build my own dashboards now.", "Lin W.", "growth lead"],
      ]} />
      <Faq h={{ a: "Questions,", b: "answered" }} items={[
        ["Do I need experience?", "Each course lists its level. Beginner courses assume nothing but curiosity."],
        ["How long do I keep access?", "As long as you subscribe. Your projects and certificates are yours forever."],
        ["Can my employer pay?", "Yes — we send invoices, and the Team plan has a progress dashboard for managers."],
        ["Is there a refund?", "Full refund within 14 days, no questions."],
      ]} />
      <Contact title={["Start your first", "lesson tonight"]} places={[["Company", "SkillForge Learning Ltd\nRemote · London"], ["Help", "help@skillforge.io\nReplies within a day"]]} fields={[["Email", "email"]]} select={COURSES.map((c) => c.t)} button="Start free" done="Your first lesson is in your inbox." legal="SkillForge Learning Ltd © 2026" socials={["YT", "X", "in"]} />
    </Pro>
  );
}
