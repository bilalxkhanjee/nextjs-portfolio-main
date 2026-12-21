"use client";
import { useEffect, useState } from "react";
import "@fontsource/anton/400.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Hero, Marquee, Sec, Heading, Services, Story, Team, Plans, Reviews, Faq, Contact, useT, heading } from "./pro";

const T = {
  page: "#BDB8AE", paper: "#D8D4CB", ink: "#0B0B0A", mute: "#5B5852", soft: "#CBC6BB", line: "rgba(11,11,10,.2)",
  a: "#E1261C", a2: "#FF5A3C", dark: "#0B0B0A", hf: '"Anton", Impact, sans-serif', hw: 400, ls: "-0.01em", lh: 0.86,
  bf: '"JetBrains Mono", ui-monospace, monospace', r: 4, pill: false, lastAccent: true, star: "/", depthImg: "grayscale contrast-125", depthSize: "23vw",
  panel: "radial-gradient(ellipse at 90% 110%, rgba(225,38,28,.55), transparent 55%), #0B0B0A",
};
const KIT = [["Competition platforms", "12", "Eleiko, 8 ft"], ["Power racks", "10", "Rogue Monster Lite"], ["Calibrated plates", "3,200 kg", "kg, not lbs"], ["Barbells", "38", "20 / 15 kg, deadlift, safety squat, axle"], ["Monolift", "2", "for heavy singles"], ["Strongman", "—", "yoke, logs 60–150 kg, stones to 160 kg"], ["Sled track", "40 m", "turf, outdoor, shaded"], ["Chalk", "∞", "yes, you can use chalk"]];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const CLASSES = { Strength: ["06:00", "12:15", "18:30"], Barbell101: ["19:30"], Conditioning: ["07:00", "17:30"], Strongman: ["10:00"] };
const COACH = { Strength: "Dee Marsh", Barbell101: "Luis Ortega", Conditioning: "Kat Nguyen", Strongman: "Big Tom" };
const label = { Strength: "Strength block", Barbell101: "Barbell 101", Conditioning: "Conditioning", Strongman: "Strongman" };

function Kit() {
  const T = useT();
  return (
    <Sec id="kit" className="grid gap-10 lg:grid-cols-[1fr_2fr]">
      <Heading center={false} a="The" b="kit" sub="Everything on the floor, counted on 1 December. Broken? Tell the desk and it's fixed in 48 hours." />
      <table className="w-full text-[14px]"><tbody>{KIT.map(([a, b, c], i) => (
        <motion.tr key={a} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="border-t transition hover:bg-black hover:text-[#D8D4CB]" style={{ borderColor: T.ink }}>
          <td className="py-4 pl-2 pr-4 uppercase">{a}</td><td className="py-4 pr-4 text-right text-[30px]" style={heading(T)}>{b}</td><td className="hidden py-4 pr-2 text-right opacity-70 sm:table-cell">{c}</td>
        </motion.tr>))}</tbody></table>
    </Sec>
  );
}
function Timetable() {
  const T = useT(); const [filter, setFilter] = useState("All"); const [now, setNow] = useState(null);
  useEffect(() => { const f = () => { const d = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Phoenix" })); setNow({ day: (d.getDay() + 6) % 7, h: d.getHours() + d.getMinutes() / 60 }); }; f(); const i = setInterval(f, 60000); return () => clearInterval(i); }, []);
  const slots = Object.entries(CLASSES).flatMap(([k, ts]) => ts.map((t) => ({ k, t, h: +t.slice(0, 2) + +t.slice(3) / 60 }))).filter((s) => filter === "All" || s.k === filter).sort((a, b) => a.h - b.h);
  const on = (s, d) => (s.k === "Strongman" ? d === 5 : s.k === "Barbell101" ? d % 2 === 0 && d < 5 : d < 5 || (s.k === "Strength" && s.h < 11));
  return (
    <section id="timetable" className="px-2 py-2 sm:px-3">
      <div className="px-5 py-20 text-[#D8D4CB] sm:px-12" style={{ background: T.panel, borderRadius: 14 }}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading light center={false} a="This" b="week" sub="Phoenix time. The class running right now lights up red." />
          <div className="flex flex-wrap border border-white/30">{["All", ...Object.keys(CLASSES)].map((k) => <button key={k} type="button" onClick={() => setFilter(k)} className="border-r border-white/30 px-4 py-2.5 text-[12px] uppercase last:border-r-0" style={filter === k ? { background: "#D8D4CB", color: "#0B0B0A" } : {}}>{label[k] || k}</button>)}</div>
        </div>
        <div className="mt-10 overflow-x-auto">
          <div className="grid min-w-[780px] grid-cols-[70px_repeat(6,1fr)] border-l border-t border-white/20">
            <div className="border-b border-r border-white/20 p-2 text-[11px]">TIME</div>
            {DAYS.map((d, i) => <div key={d} className="border-b border-r border-white/20 p-2 text-[11px] uppercase" style={now && now.day === i ? { background: "#D8D4CB", color: "#0B0B0A" } : {}}>{d}{now && now.day === i ? " · today" : ""}</div>)}
            <AnimatePresence initial={false}>{slots.map((s) => (
              <motion.div key={s.k + s.t} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="contents">
                <div className="border-b border-r border-white/20 p-2 text-[12px]">{s.t}</div>
                {DAYS.map((d, i) => { const o = on(s, i); const live = o && now && now.day === i && now.h >= s.h && now.h < s.h + 1; return (
                  <div key={d} className="min-h-[64px] border-b border-r border-white/20 p-2">{o && <div className="h-full p-2 text-[11px] leading-tight" style={live ? { background: T.a, color: "#fff" } : { background: "rgba(255,255,255,.07)" }}><p className="uppercase">{label[s.k]}</p><p className="mt-1 opacity-70">{COACH[s.k]}{live ? " · on now" : ""}</p></div>}</div>); })}
              </motion.div>))}</AnimatePresence>
          </div>
        </div>
        <p className="mt-4 text-[12px] opacity-70">Classes are capped at 10. Open gym the rest of the time — your key fob works 24/7.</p>
      </div>
    </section>
  );
}

export default function Gym({ site }) {
  return (
    <Pro theme={T} site={site} brand="IRONCLAD" nav={[["Kit", "#kit"], ["Timetable", "#timetable"], ["Membership", "#pricing"], ["Find us", "#book"]]} cta="Free week">
      <Hero v="depth" title={["Lift", "heavy"]} img="1517836357463-d25dfeac3438" mask="radial-gradient(ellipse 26% 60% at 50% 66%, black 60%, transparent 72%)" />
      <Marquee items={["Squat", "Bench", "Deadlift", "Clean & jerk", "Atlas stones", "Yoke", "Sled", "Chalk allowed"]} dark />
      <Kit />
      <Timetable />
      <Services v="light" h={{ a: "Four ways", b: "to train", sub: "Every coached member gets a written program, updated every four weeks." }} items={[
        { t: "Strength block", d: "Squat, bench, deadlift. Percentages, not vibes. Mon–Fri 6:00, 12:15, 18:30.", p: "Dee Marsh" },
        { t: "Barbell 101", d: "Six weeks for people who are scared of the bar. Small groups of six.", p: "Luis Ortega" },
        { t: "Conditioning", d: "Sleds, rowers, carries. Hard, short, no burpees.", p: "Kat Nguyen" },
        { t: "Strongman", d: "Logs, yoke and stones to 160 kg. Saturday mornings.", p: "Big Tom" },
      ]} />
      <Story h={{ a: "No mirrors", b: "on the platforms", sub: "A barbell gym for 340 members. You come here to lift, not to look." }} img="1605296867304-46d5465a13f1" img2="1761839258420-5c3e2f2e2a74" points={[
        ["Coaches who've competed", "Every coach has stood on a platform in a sanctioned meet."],
        ["Kilos, calibrated", "3,200 kg of calibrated plates. Your 200 kg is actually 200 kg."],
        ["Open 24/7 for members", "Key fob on the big red door behind the tyre shop."],
      ]} stats={[[{ to: 340 }, "members"], [{ to: 12 }, "platforms"], ["24/7", "access"]]} />
      <Team h={{ a: "Coaches", b: "who've competed", cta: "Train with" }} items={[
        { n: "Dee Marsh", r: "Head coach", y: "USAPL nationals 2022", k: "75 kg class. Writes every coached member's program and checks your logbook on Fridays.", id: "1605296867304-46d5465a13f1", x: ["Best total", "537.5 kg"] },
        { n: "Luis Ortega", r: "Barbell 101", y: "8 years coaching", k: "Teaches the bar to people who are scared of it. Patient to a fault.", id: "1761839258420-5c3e2f2e2a74", x: ["Next 101 cohort", "Mon 13 Jan"] },
        { n: "Kat Nguyen", r: "Conditioning", y: "Ultrarunner", k: "Ran Western States twice. Hates burpees, so you won't do any.", id: "1517836357463-d25dfeac3438", x: ["Classes", "Mon–Fri 7:00 & 17:30"] },
        { n: "Big Tom", r: "Strongman", y: "Atlas stone 190 kg", k: "Wednesdays and Saturdays. Will teach you to load a stone without wrecking your back.", id: "1771594836586-837aa05be563", x: ["Class", "Sat 10:00"] },
      ]} />
      <Plans h={{ a: "Membership,", b: "no small print", sub: "No joining fee. No contract. Cancel by texting (602) 774-1180." }} items={[
        { n: "Open gym", p: "$79", per: "/ month", d: "For people with their own program.", f: ["24/7 key fob access", "All equipment", "Freeze for $10/mo"], cta: "Start a free week" },
        { n: "Coached", p: "$149", per: "/ month", d: "What most members choose.", f: ["Everything in Open gym", "Unlimited classes", "Program by Dee, updated every 4 weeks"], hot: true, cta: "Start a free week" },
        { n: "Drop in", p: "$25", per: "/ day", d: "Visiting Phoenix?", f: ["Bring ID and your own belt", "Week pass $60", "Chalk on the house"], cta: "Buy a day pass" },
      ]} />
      <Reviews h={{ a: "From the", b: "logbooks" }} items={[
        ["Added 60 kg to my total in a year. Dee's programs just work.", "Marcus J.", "member since 2023"],
        ["I was terrified of barbells. Luis had me deadlifting my bodyweight in six weeks.", "Priya S.", "Barbell 101"],
        ["Cancelled by text when I moved. No phone call, no guilt trip.", "Ben K.", "former member"],
        ["The only gym in Phoenix where nobody films themselves.", "Alyssa R.", "member since 2022"],
        ["Calibrated plates. You don't know how rare that is.", "Carlos V.", "USAPL lifter"],
      ]} />
      <Faq h={{ a: "Before your", b: "free week" }} items={[
        ["I've never lifted. Is this the wrong gym?", "No. Barbell 101 exists for exactly you. Six weeks, groups of six, starts every month."],
        ["Can I use chalk?", "Yes. Chalk, belts, sleeves, straps. Drop the bar if you need to — that's what bumpers are for."],
        ["How does the free week work?", "Text us, get a door code, come in any time for 7 days. A coach will show you round on day one."],
        ["Do you host meets?", "Two USAPL meets a year, March and October. Members get first entry."],
      ]} />
      <Contact title={["Get a door", "code"]} places={[["Find us", "2211 E. Indian School Rd\nPhoenix, AZ 85016\nBehind the tyre shop. Big red door."], ["Staffed", "Mon–Fri 6 am – 8 pm\nSat 8 am – 1 pm\nMembers 24/7"]]} fields={[["Name"], ["Mobile", "tel"], ["Best lift (optional)"]]} button="Send me a code" done="Your free-week door code is on its way by text." legal="Ironclad Strength LLC © 2026" socials={["IG", "YT", "G"]} />
    </Pro>
  );
}
