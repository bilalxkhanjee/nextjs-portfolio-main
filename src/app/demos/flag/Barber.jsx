"use client";
import { useEffect, useState } from "react";
import "@fontsource/bebas-neue/400.css";
import "@fontsource-variable/archivo";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Hero, Marquee, Sec, Heading, Prices, Story, Gallery, Reviews, Faq, Contact, Steps, Ph, useT, heading } from "./pro";

const T = {
  page: "#070707", paper: "#111010", ink: "#F2ECE0", mute: "rgba(242,236,224,.6)", soft: "#1C1A19", line: "rgba(242,236,224,.14)",
  a: "#C8322B", a2: "#F2ECE0", dark: "#1F3A68", on: "#FFFFFF", hf: '"Bebas Neue", Impact, sans-serif', hw: 400, ls: "0.01em", lh: 0.85,
  bf: '"Archivo Variable", system-ui, sans-serif', r: 8, pill: false, star: "✂", darkPill: true, lastAccent: true, img: "none",
  panel: "radial-gradient(ellipse at 90% 100%, rgba(200,50,43,.5), transparent 55%), #1F3A68",
};
const CHAIRS = [
  { n: "Dom", since: "Cutting since 2009", wait: 0, good: "Skin fades, beards", p: "1503951914875-452162b0f3f1" },
  { n: "Kofi", since: "Cutting since 2015", wait: 25, good: "Afro & textured hair, designs", p: "1585747860715-2ba37e788b70" },
  { n: "Sam", since: "Cutting since 2019", wait: 40, good: "Scissor cuts, longer styles", p: "1781455793310-8427c96454c7" },
];
const Pole = () => <div className="h-3 w-full" style={{ background: "repeating-linear-gradient(-45deg, #C8322B 0 14px, #F2ECE0 14px 28px, #1F3A68 28px 42px, #F2ECE0 42px 56px)" }} />;

function Queue() {
  const T = useT(); const [chair, setChair] = useState(null); const [queued, setQueued] = useState(false); const [open, setOpen] = useState(null);
  useEffect(() => { const d = new Date(new Date().toLocaleString("en-GB", { timeZone: "Europe/London" })); const h = d.getHours() + d.getMinutes() / 60, w = d.getDay(); setOpen(w !== 0 && h >= 9 && h < (w === 4 || w === 5 ? 20 : 18)); }, []);
  return (
    <Sec id="queue">
      <div className="flex flex-wrap items-end justify-between gap-4"><Heading center={false} a="Who's" b="free now" sub="No appointments. Join a barber's queue from your phone and turn up when it's your go." /><span className="flex items-center gap-2 px-4 py-2 text-[13px]" style={{ background: T.soft, borderRadius: 999 }}><span className={`h-2 w-2 rounded-full ${open ? "bg-green-400" : "bg-neutral-500"}`} />{open === null ? "Checking…" : open ? "Open now · Manchester time" : "Closed — back at 9"}</span></div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">{CHAIRS.map((c, i) => (
        <button key={c.n} type="button" onClick={() => { setChair(i); setQueued(false); }} className="group overflow-hidden text-left transition" style={{ borderRadius: T.r + 4, background: T.soft, boxShadow: chair === i ? `0 0 0 2px ${T.a}` : "none" }}>
          <div className="relative overflow-hidden"><Ph id={c.p} w={900} className="aspect-[4/3] grayscale transition duration-700 group-hover:grayscale-0" /><span className="absolute right-3 top-3 px-3 py-1 text-[24px]" style={{ ...heading(T), background: c.wait ? T.ink : T.a, color: c.wait ? "#111" : "#fff", borderRadius: 6 }}>{c.wait ? `~${c.wait} min` : "Free now"}</span></div>
          <div className="p-5"><p className="text-[48px]" style={heading(T)}>{c.n}</p><p className="mt-1 text-[13px]" style={{ color: T.mute }}>{c.since} · {c.good}</p></div>
        </button>))}</div>
      <AnimatePresence>{chair !== null && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 flex flex-wrap items-center justify-between gap-4 p-6" style={{ background: T.ink, color: "#111", borderRadius: T.r + 4 }}>
          {!queued ? (<>
            <p className="text-[18px]">Join {CHAIRS[chair].n}&rsquo;s queue. {CHAIRS[chair].wait ? `You'd be about ${CHAIRS[chair].wait} minutes.` : "He can do you now."} We&rsquo;ll text you when you&rsquo;re next.</p>
            <form onSubmit={(e) => { e.preventDefault(); setQueued(true); }} className="flex gap-2"><input required placeholder="Mobile number" className="rounded-[6px] border-2 border-black bg-transparent px-4 py-3 outline-none" /><button className="px-6 py-3 text-[24px] text-white" style={{ ...heading(T), background: T.a, borderRadius: 6 }}>Join</button></form>
          </>) : <p className="text-[30px]" style={heading(T)}>You&rsquo;re in. Number {CHAIRS[chair].wait ? 3 : 1} in {CHAIRS[chair].n}&rsquo;s queue — text coming your way.</p>}
        </motion.div>)}</AnimatePresence>
    </Sec>
  );
}

export default function Barber({ site }) {
  return (
    <Pro theme={T} site={site} brand="Kings Cut" nav={[["Queue", "#queue"], ["Prices", "#prices"], ["The shop", "#shop"], ["Find us", "#book"]]} cta="Join queue">
      <Hero v="photo" title={["Walk in.", "Sit down."]} img="1585747860715-2ba37e788b70" sub="Three chairs on Oldham Street, Northern Quarter. No appointments, no fuss." stats={[[{ to: 15, s: " yrs" }, "on Oldham Street"], [{ to: 4.8, dec: 1 }, "on Google, 900+ reviews"]]} end="Est. 2011" card={{ img: "1503951914875-452162b0f3f1", t: "Dom is free right now", cta: "Join his queue", href: "#queue" }} />
      <Pole />
      <Marquee items={["Skin fades", "Scissor cuts", "Hot towel shaves", "Beard line-ups", "Designs", "Kids £14", "OAPs £12"]} />
      <Queue />
      <Prices h={{ a: "Prices on", b: "the wall", sub: "Card or cash. Same price whoever cuts you." }} note="OAP prices Tuesday to Thursday · kids under 12" tabs={{
        Cuts: [["Skin fade", "£22"], ["Scissor cut", "£24"], ["Clipper all over", "£14"], ["Kids (under 12)", "£14"], ["OAP, Tue–Thu", "£12"]],
        Beards: [["Beard trim & line-up", "£12"], ["Hot towel shave", "£25", "20 minutes, straight razor"], ["Cut & beard", "£32"]],
        Extras: [["Hair design", "from £5"], ["Eyebrow tidy", "£4"], ["Wash & style", "£6"]],
      }} />
      <Story id="shop" h={{ a: "Fifteen years", b: "on Oldham Street", sub: "Dom opened Kings Cut in 2011 in a shop that used to sell records. The counter is still the old record counter." }} img="1781455793310-8427c96454c7" img2="1503951914875-452162b0f3f1" points={[["No appointments, ever", "The queue is fairer. Everyone waits the same."], ["Every hair type", "Kofi has trained half the barbers in the Northern Quarter on textured hair."], ["Tea, coffee, the football on", "Saturdays get loud. We like it that way."]]} stats={[["3", "chairs"], ["~22 min", "avg. wait"], ["£22", "skin fade"]]} />
      <Steps h={{ a: "How the", b: "queue works" }} items={[["10 sec", "Pick a barber", "Or pick ‘whoever's next’ for the shortest wait."], ["Text", "Join from your phone", "We text your place and an estimate."], ["5 min warning", "We text again", "When you're next but one. Walk over."], ["Sit down", "Get cut", "Pay at the chair. Card or cash."]]} />
      <Gallery h={{ a: "Fresh this", b: "week" }} handle="@kingscutmcr" ids={["1503951914875-452162b0f3f1", "1585747860715-2ba37e788b70", "1781455793310-8427c96454c7", "1747832512459-5566e6d0ee5a", "1771594836586-837aa05be563", "1503951914875-452162b0f3f1", "1585747860715-2ba37e788b70", "1781455793310-8427c96454c7"]} />
      <Reviews h={{ a: "Regulars,", b: "word for word" }} items={[
        ["Joined the queue from the tram, walked in, sat straight down.", "Liam O.", "Ancoats"],
        ["Kofi is the only barber in Manchester I trust with my hair.", "Tunde A.", "Hulme"],
        ["Dom's done my fade every three weeks since 2012.", "Gaz M.", "Northern Quarter"],
        ["Took my son for his first cut. They made a fuss of him. £14.", "Sarah K.", "Salford"],
      ]} />
      <Faq h={{ a: "Quick", b: "answers" }} items={[
        ["Can I book an appointment?", "No — and that's the point. Join the queue from your phone instead."],
        ["What if I miss my turn?", "We'll text twice. If you're more than 5 minutes late, you go back one place, not to the end."],
        ["Do you cut women's hair?", "Short cuts and fades, yes. Sam does most of them."],
        ["Is it busy on Saturdays?", "Very. Weekday mornings are quietest — often no wait at all."],
      ]} />
      <Contact title={["Find us on", "Oldham Street"]} places={[["Shop", "41 Oldham Street\nNorthern Quarter\nManchester M1 1JG"], ["Open", "Mon–Sat 9–6\nThu & Fri till 8\nSunday closed"]]} fields={[["Mobile", "tel"]]} select={["Whoever's next", "Dom", "Kofi", "Sam"]} button="Join the queue" done="You're in the queue. We'll text you." legal="Kings Cut Barbers Ltd · since 2011" socials={["IG", "TT", "G"]} />
      <Pole />
    </Pro>
  );
}
