"use client";
import { useState } from "react";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/nunito";
import { motion } from "framer-motion";
import { img } from "../../work/data/photos";
import { DepthHero, glass, Float } from "./fx";
import { Pro, Marquee, Sec, Heading, Services, Prices, Team, Story, Reviews, Faq, Contact, Btn, useT, heading } from "./pro";

const T = {
  page: "#E5DCCD", paper: "#FFFCF7", ink: "#24302E", mute: "#6B7672", soft: "#F5EEE3", line: "rgba(36,48,46,.13)",
  a: "#2F6F68", a2: "#F2B79A", a3: "#1F504B", dark: "#24302E", hl: "#2F6F68", em: true,
  hf: '"Fraunces Variable", Georgia, serif', hw: 500, up: false, ls: "-0.03em", lh: 0.95, bf: '"Nunito Variable", system-ui, sans-serif',
  r: 30, star: "♥", logoF: '"Fraunces Variable", Georgia, serif',
  panel: "radial-gradient(ellipse at 90% 100%, rgba(242,183,154,.4), transparent 55%), #2F6F68",
};
const PLAN = {
  Dog: [["8 weeks", "First visit: DHPP vaccine, deworming, microchip, lots of treats"], ["12 weeks", "DHPP booster, leptospirosis, bordetella if they'll be boarded"], ["16 weeks", "Final puppy boosters and rabies"], ["6 months", "Spay or neuter chat. Not always this early for big breeds"], ["Every year", "Wellness exam, vaccines due, heartworm test"], ["Age 7+", "Senior bloodwork once a year, every 6 months from 10"]],
  Cat: [["8 weeks", "First visit: FVRCP vaccine, deworming, FeLV test"], ["12 weeks", "FVRCP booster, FeLV if they'll go outside"], ["16 weeks", "Final boosters and rabies"], ["5–6 months", "Spay or neuter"], ["Every year", "Wellness exam and teeth check. Cats hide pain well"], ["Age 10+", "Senior bloodwork and blood pressure, twice a year"]],
};

function VetHero() {
  const T = useT();
  return (
    <section id="top" className="relative overflow-hidden">
      <DepthHero src={img("1630438994394-3deff7a591bf", 2000)} mask="radial-gradient(ellipse 30% 58% at 50% 64%, black 62%, transparent 74%)" className="h-[96svh] min-h-[680px]" textClass="top-[12%] text-center" overlay="linear-gradient(180deg, rgba(47,111,104,.35), rgba(47,111,104,.05) 50%, rgba(36,48,46,.6))" imgClass="saturate-[.9]">
        <h1 className="text-[24vw] leading-none tracking-[-0.04em] text-white/85 sm:text-[19vw]" style={{ fontFamily: T.hf, fontWeight: 400 }}>Paws&amp;Co.</h1>
      </DepthHero>
      <div className="absolute inset-x-0 bottom-0 z-10 grid gap-5 p-5 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-md">
          <p className="text-[34px] leading-[1.05] sm:text-[48px]" style={heading(T)}>A vet your dog won&rsquo;t <em>drag you past.</em></p>
          <p className="mt-3 text-[16px] opacity-90">Fear Free certified, separate cat and dog waiting rooms, exams on your lap if that&rsquo;s easier. NE Alberta, Portland.</p>
          <div className="mt-5 flex gap-2"><Btn href="#book">Book a visit</Btn><a href="#plan" className="rounded-full px-6 py-3 text-[15px] font-semibold" style={glass(true)}>Care planner</a></div>
        </div>
        <div className="hidden gap-3 md:flex">{[["Same-day", "sick visits, every weekday"], ["4.9 ★", "from 860 Google reviews"], ["2,310", "pets on our books"]].map(([n, l], i) => <Float key={n} d={0.6 + i * 0.15} amp={6 + i * 2}><div className="w-[170px] rounded-[22px] p-5" style={glass(true)}><p className="text-[32px] leading-none" style={heading(T)}>{n}</p><p className="mt-2 text-[13px] opacity-85">{l}</p></div></Float>)}</div>
      </div>
    </section>
  );
}
function Planner() {
  const T = useT(); const [pet, setPet] = useState("Dog"); const [age, setAge] = useState(1);
  const idx = age < 0.2 ? 0 : age < 0.3 ? 1 : age < 0.4 ? 2 : age < 1 ? 3 : age < (pet === "Dog" ? 7 : 10) ? 4 : 5;
  return (
    <Sec id="plan">
      <Heading kicker="Care planner" a="What's coming up" b="for your pet?" sub="Pick dog or cat, slide to their age. You'll see what's done, what's due now and what's next." />
      <div className="mx-auto mt-12 max-w-[1300px] p-6 sm:p-8" style={{ background: T.soft, borderRadius: T.r + 6 }}>
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex rounded-full p-1" style={{ background: T.paper }}>{["Dog", "Cat"].map((p) => <button key={p} type="button" onClick={() => setPet(p)} className="rounded-full px-6 py-2.5 text-[16px] font-semibold" style={pet === p ? { background: T.ink, color: "#fff" } : {}}>{p}</button>)}</div>
          <label className="flex flex-1 items-center gap-4 text-[15px] font-semibold">Age: {age < 1 ? `${Math.round(age * 12)} months` : `${Math.round(age)} ${Math.round(age) === 1 ? "year" : "years"}`}<input type="range" min={0.15} max={14} step={0.05} value={age} onChange={(e) => setAge(+e.target.value)} className="min-w-[160px] flex-1 accent-[#2F6F68]" /></label>
        </div>
        <ol className="mt-8 grid gap-3 md:grid-cols-3 lg:grid-cols-6">{PLAN[pet].map(([when, what], k) => { const st = k < idx ? "done" : k === idx ? "now" : "next"; return (
          <motion.li key={pet + when} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: st === "done" ? 0.45 : 1, y: 0 }} className="p-5" style={{ borderRadius: 22, ...(st === "now" ? { background: T.a, color: "#fff" } : { background: T.paper }) }}>
            <p className="text-[12px] font-bold uppercase tracking-[0.1em]">{st === "now" ? "Right now" : st === "done" ? "Done" : "Later"}</p>
            <p className="mt-2 text-[26px] leading-none" style={heading(T)}>{when}</p><p className="mt-3 text-[14px] leading-relaxed">{what}</p>
          </motion.li>); })}</ol>
      </div>
    </Sec>
  );
}

export default function Vet({ site }) {
  return (
    <Pro theme={T} site={site} brand="Paws & Co." nav={[["Care plan", "#plan"], ["Prices", "#prices"], ["Our vets", "#team"], ["Visit", "#book"]]} cta="Book a visit">
      <VetHero />
      <Marquee items={["Fear Free certified", "Cat-only waiting room", "Same-day sick visits", "Dentistry", "Exotics", "Home euthanasia"]} />
      <Planner />
      <Services v="light" h={{ a: "Everything,", b: "under one roof" }} items={[
        { t: "Wellness", d: "Annual exams, vaccines, microchips and nutrition advice that isn't a sales pitch.", p: "From $78" },
        { t: "Sick visits", d: "Same-day appointments held every weekday morning and afternoon.", p: "$92" },
        { t: "Surgery & dental", d: "Spays, lumps and bumps, dental cleans with X-rays under anaesthesia.", p: "From $480" },
        { t: "Cats & exotics", d: "Dr. Tran sees rabbits, reptiles and birds. Cats get their own room and entrance.", p: "From $85" },
      ]} />
      <Prices h={{ a: "Prices,", b: "published", sub: "What most visits cost. We give you a written estimate before any treatment." }} note="Payment plans via Scratchpay · pet insurance claim forms filled in for you" tabs={{
        Everyday: [["Wellness exam", "$78"], ["Sick visit, same day", "$92"], ["Rabies vaccine", "$32"], ["Microchip, registered", "$55"]],
        Procedures: [["Spay (dog, under 20 kg)", "$480"], ["Dental clean with X-rays", "from $620"], ["Lump removal", "from $350"]],
        "End of life": [["Euthanasia in clinic", "$180", "in our quiet room"], ["Euthanasia at home, with care", "$350"], ["Paw print & cremation", "from $140"]],
      }} />
      <Team h={{ a: "Vets with", b: "their own pets", cta: "Book with" }} items={[
        { n: "Dr. Ada Okafor", r: "Owner · DVM", y: "OSU 2011", k: "Lives with Biscuit, a three-legged greyhound who greets everyone at the door.", id: "1700665537650-1bf37979aae0", x: ["Next free", "Today 3:20 pm"] },
        { n: "Dr. Ben Larsen", r: "Surgery & dentistry", y: "DVM", k: "Two cats, Pickle and Mr. Wednesday. Does all our dental X-rays.", id: "1700665537604-412e89a285c3", x: ["Next free", "Thu 9:40 am"] },
        { n: "Dr. Mai Tran", r: "Cats & exotics", y: "DVM", k: "A bearded dragon called Kevin. Our rabbit and reptile person.", id: "1644675272883-0c4d582528d8", x: ["Next free", "Fri 11:00 am"] },
      ]} />
      <Story h={{ a: "Fear Free,", b: "not just a badge", sub: "Every vet and nurse here is Fear Free certified. In practice that means treats, time, and doing the exam wherever your pet is calmest." }} img="1700665537650-1bf37979aae0" img2="1630438994394-3deff7a591bf" points={[["Separate cat & dog rooms", "Cats never have to walk past a barking dog."], ["Exams on the floor or your lap", "The table is optional."], ["Pre-visit calming kits", "For anxious pets. Free, collected the day before."]]} stats={[[{ to: 2310 }, "pets"], ["4.9", "Google"], ["Same day", "sick visits"]]} />
      <Reviews h={{ a: "From the", b: "waiting room" }} items={[
        ["Our dog used to shake in the car park. Now he pulls us in.", "Jess & Biscuit", "Alberta Arts"],
        ["Dr. Tran is the only vet in Portland who knew what to do with our tortoise.", "Sam K.", "Irvington"],
        ["They came to our home for Luna's last day. I'll never forget how kind they were.", "Maria L.", "Concordia"],
        ["Written estimate before every procedure. No surprises.", "Tom W.", "Sabin"],
      ]} />
      <Faq h={{ a: "Pet owner", b: "questions" }} items={[
        ["What if it's an emergency after hours?", "Call DoveLewis 24-hour hospital on (503) 228-7281. We'll get their notes in the morning."],
        ["Do you see exotic pets?", "Rabbits, guinea pigs, reptiles and birds, with Dr. Tran on Tuesdays and Fridays."],
        ["Can I be with my pet during the exam?", "Always, for exams. For procedures, until they're asleep."],
        ["Do you take pet insurance?", "We work with all insurers and fill in the claim form for you."],
      ]} />
      <Contact title={["Book a", "visit"]} places={[["Clinic", "4120 NE Alberta St\nPortland, OR 97211"], ["Open", "Mon–Fri 8–7\nSat 9–3"]]} fields={[["Your name"], ["Pet's name"], ["Mobile", "tel"]]} select={["Wellness", "Sick visit", "Dental", "New patient"]} button="Request a visit" done="We'll text a time within the hour." legal="Paws & Co. Veterinary PC · OR licence VC-3318" socials={["IG", "FB", "G"]} />
    </Pro>
  );
}
