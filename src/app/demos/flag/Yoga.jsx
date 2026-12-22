"use client";
import { useEffect, useState } from "react";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/400-italic.css";
import "@fontsource-variable/dm-sans";
import { motion, AnimatePresence } from "framer-motion";
import { Scene3D } from "../three";
import { Pro, Marquee, Sec, Heading, Plans, Steps, Team, Story, Gallery, Reviews, Faq, Contact, useT } from "./pro";

const T = {
  page: "#E9DED0", paper: "#F3ECE3", ink: "#2A2440", mute: "#7C748C", soft: "#FBF7F2", line: "rgba(42,36,64,.12)",
  a: "#2A2440", a2: "#F2B69B", a3: "#5B4767", dark: "#2A2440", hl: "#C2705A", em: true,
  hf: '"Libre Baskerville", Georgia, serif', hw: 400, up: false, ls: "-0.02em", lh: 1.02, bf: '"DM Sans Variable", system-ui, sans-serif',
  r: 26, star: "☾", btnDark: false, logoF: '"Libre Baskerville", Georgia, serif',
  panel: "linear-gradient(180deg,#2A2440 0%,#5B4767 70%,#A86E73 100%)",
};
const serif = { fontFamily: T.hf };
const PHASES = [["Breathe in", 1.25], ["Hold", 1.25], ["Breathe out", 0.8], ["Hold", 0.8]];
const CLASSES = [
  ["Mon", "07:00", "Slow flow", 1, "Maya"], ["Mon", "18:30", "Vinyasa", 2, "Theo"], ["Tue", "12:15", "Lunch reset", 1, "Maya"], ["Tue", "19:00", "Power", 3, "Jun"],
  ["Wed", "07:00", "Ashtanga led", 3, "Jun"], ["Wed", "20:00", "Yin & sound", 1, "Ana"], ["Thu", "18:30", "Vinyasa", 2, "Theo"], ["Sat", "09:00", "Community class · $10", 1, "Ana"],
];

function BreatheHero() {
  const [on, setOn] = useState(false); const [ph, setPh] = useState(0);
  useEffect(() => { if (!on) return; const t = setInterval(() => setPh((p) => (p + 1) % 4), 4000); return () => clearInterval(t); }, [on]);
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden text-white" style={{ background: "linear-gradient(180deg,#2A2440 0%,#5B4767 45%,#E39A86 85%,#F3C7A2 100%)" }}>
      <div id="breathe" className="relative flex flex-col items-center px-5 pt-28 text-center">
        <motion.div className="relative h-[44vh] w-[44vh] max-h-[400px] max-w-[400px]" animate={{ scale: on ? PHASES[ph][1] * 0.8 + 0.2 : [0.92, 1, 0.92] }} transition={on ? { duration: 4, ease: "easeInOut" } : { duration: 8, repeat: Infinity, ease: "easeInOut" }}>
          <Scene3D kind="blob" colors={["#F6B7A0", "#9C86C9"]} intensity={0.5} className="absolute -inset-[15%]" />
        </motion.div>
        <AnimatePresence mode="wait"><motion.p key={on ? ph : "idle"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 text-[22px] italic" style={serif}>{on ? PHASES[ph][0] : "Take one minute before you scroll."}</motion.p></AnimatePresence>
        <button type="button" onClick={() => { setOn(!on); setPh(0); }} className="mt-5 rounded-full bg-white/15 px-6 py-3 text-[14px] backdrop-blur">{on ? "Stop" : "Breathe with us · 4-4-4-4"}</button>
        <h1 className="mt-14 max-w-[900px] pb-20 text-[11vw] leading-[1.05] sm:text-[64px] lg:text-[76px]" style={serif}>A yoga house in the Mission, <em>open before sunrise.</em></h1>
      </div>
    </section>
  );
}
function Week() {
  const T = useT(); const [lv, setLv] = useState(0); const list = CLASSES.filter((c) => !lv || c[3] === lv);
  return (
    <Sec id="week">
      <div className="flex flex-wrap items-end justify-between gap-6"><Heading center={false} a="This" b="week" sub="Mats, blocks and blankets are here. Arrive ten minutes early." />
        <div className="flex flex-wrap gap-2">{[["All", 0], ["Gentle", 1], ["Steady", 2], ["Strong", 3]].map(([l, v]) => <button key={l} type="button" onClick={() => setLv(v)} className="rounded-full px-4 py-2 text-[14px]" style={lv === v ? { background: T.ink, color: T.paper } : { background: T.soft }}>{l}</button>)}</div></div>
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><AnimatePresence mode="popLayout">{list.map(([d, t, n, l, who]) => (
        <motion.div layout key={d + t} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="p-5" style={{ background: T.soft, borderRadius: 22 }}>
          <p className="text-[13px]" style={{ color: T.mute }}>{d} · {t}</p><p className="mt-3 text-[24px]" style={serif}>{n}</p>
          <div className="mt-4 flex items-center justify-between text-[13px]"><span>with {who}</span><span className="flex gap-1">{[1, 2, 3].map((i) => <span key={i} className="h-2 w-2 rounded-full" style={{ background: i <= l ? T.hl : T.line }} />)}</span></div>
        </motion.div>))}</AnimatePresence></div>
    </Sec>
  );
}

export default function Yoga({ site }) {
  return (
    <Pro theme={T} site={site} brand={<em>sola</em>} nav={[["Breathe", "#breathe"], ["Timetable", "#week"], ["Teachers", "#team"], ["New here", "#pricing"]]} cta="First week $25">
      <BreatheHero />
      <Marquee items={["Slow flow", "Vinyasa", "Ashtanga", "Yin & sound", "Power", "Community class $10", "Sunrise 7 am"]} />
      <Week />
      <Story h={{ a: "An old bakery,", b: "very warm floors", sub: "We moved into a 1920s bakery on Valencia Street. The ovens are gone; the heated floors stayed." }} img="1544367567-0f2fcb009e0b" img2="1599901860904-17e6ed7083a0" points={[["Classes capped at 22", "Enough room to stretch your arms out sideways."], ["Real hands-on adjustments", "Only if you want them. A chip on your mat says yes or no."], ["Saturday community class", "$10, everyone welcome, all of it goes to the Mission food bank."]]} />
      <Plans h={{ a: "Ways to", b: "practise" }} items={[
        { n: "First week", p: "$25", per: "7 days", d: "Unlimited classes for your first week.", f: ["Any class, any level", "Mat and towel included", "A tea after, with a teacher"], hot: true, cta: "Start my week" },
        { n: "Unlimited", p: "$165", per: "/ month", d: "For people who come three times a week.", f: ["All classes", "Freeze up to 2 months a year", "10% off workshops"], cta: "Join" },
        { n: "Ten classes", p: "$190", per: "pack", d: "Valid for 4 months.", f: ["Share with a partner", "Any class", "No expiry stress"], cta: "Buy a pack" },
      ]} />
      <Steps h={{ a: "Your", b: "first class" }} items={[["10 min early", "Arrive", "Shoes off at the door, phone in a cubby."], ["Tell us", "Injuries", "A quick word with the teacher. Everything's adaptable."], ["60–75 min", "Practise", "Lights low. No mirrors. No music you'd hear in a gym."], ["After", "Tea", "Ginger tea in the old bakery shop at the front."]]} />
      <Team h={{ a: "Teachers", b: "who still practise", cta: "Practise with" }} items={[
        { n: "Maya Lindqvist", r: "Founder · slow flow", y: "E-RYT 500", k: "Teaching since 2009. Mornings are hers.", id: "1609371497456-3a55a205d5eb", x: ["Teaches", "Mon & Tue mornings"] },
        { n: "Theo Barnes", r: "Vinyasa", y: "RYT 500", k: "Ex-dancer. Strong flows with good music.", id: "1600878459138-e1123b37cb30", x: ["Teaches", "Mon & Thu evenings"] },
        { n: "Jun Park", r: "Ashtanga & power", y: "Authorised L1", k: "Mysore-trained. Will help you into your first headstand.", id: "1771594836586-837aa05be563", x: ["Teaches", "Tue & Wed"] },
        { n: "Ana Souza", r: "Yin & sound", y: "RYT 300", k: "Gongs, bowls and long holds. Bring socks.", id: "1780733058439-b8952315e59c", x: ["Teaches", "Wed eve & Sat"] },
      ]} />
      <Gallery h={{ a: "Inside", b: "the studio" }} handle="@sola.sf" ids={["1544367567-0f2fcb009e0b", "1599901860904-17e6ed7083a0", "1787647089849-d082bb425a4a", "1544367567-0f2fcb009e0b", "1599901860904-17e6ed7083a0", "1787647089849-d082bb425a4a", "1609371497456-3a55a205d5eb", "1780733058439-b8952315e59c"]} />
      <Reviews h={{ a: "From the", b: "warm floors" }} items={[
        ["The 7 am slow flow is the only reason I'm a functioning human.", "Priya S.", "member since 2022"],
        ["No mirrors, no music blasting. It's like yoga used to be.", "Daniel R.", "Mission"],
        ["I'd never done yoga. The first week was $25 and nobody made me feel stupid.", "Megan L.", "Bernal Heights"],
        ["The community class is genuinely everyone. Students, grandparents, a guy in jeans.", "Luis M.", "Noe Valley"],
      ]} />
      <Faq h={{ a: "New", b: "here?" }} items={[
        ["I'm not flexible. Can I come?", "That's like saying you're too dirty to shower. Start with a Gentle class."],
        ["What should I bring?", "Nothing. Mats, blocks, straps and towels are free. Bring water."],
        ["Is the room heated?", "The floor is warm; the air isn't. We don't do hot yoga."],
        ["Can I cancel a booking?", "Up to 4 hours before, free. After that, it counts as a class."],
      ]} />
      <Contact title={["Start your", "first week"]} places={[["Studio", "3120 Valencia St\nSan Francisco, CA 94110"], ["Open", "Classes 7 am – 9 pm\nShop & tea from 6:45"]]} fields={[["Name"], ["Email", "email"]]} select={["First week · $25", "Unlimited", "Ten classes", "Private session"]} button="Book my first week" done="Your first-week pass is in your inbox." legal="Sola Yoga House LLC" socials={["IG", "SP", "G"]} />
    </Pro>
  );
}
