"use client";
import { useState } from "react";
import "@fontsource-variable/inter-tight";
import { img } from "../../work/data/photos";
import { In, ease } from "./kit";
import { glass } from "./fx";
import { motion, AnimatePresence } from "framer-motion";
import { Pro, Marquee, Sec, Heading, Services, Story, Steps, Team, Plans, Prices, Bento, Cards, Gallery, Reviews, Faq, Contact } from "./pro";

const C = { sky: "#8FB6D8", ink: "#15181C", mute: "#6A717A", line: "rgba(21,24,28,.1)" };
const HOMES = [
  ["Inman Park loft", "1 bd · 820 sq ft", 2150, "1724582586529-62622e50c0b3", "Pets ok"], ["Old Fourth Ward 2-bed", "2 bd · 1,120 sq ft", 2780, "1705321963943-de94bb3f0dd3", "Beltline"], ["Grant Park bungalow", "3 bd · 1,600 sq ft", 3150, "1706808849780-7a04fbac83ef", "Yard"],
  ["Midtown studio", "Studio · 540 sq ft", 1690, "1646987916641-1f3c8992daa2", "Gym"], ["Decatur townhouse", "3 bd · 1,900 sq ft", 3400, "1505843513577-22bb7d21e455", "Garage"], ["West End flat", "2 bd · 980 sq ft", 1980, "1724582586529-62622e50c0b3", "New build"],
];

const T = { r: 22, frame: false, page: "#EEF3F7", paper: "#F5F8FA", ink: "#15181C", mute: "#6A717A", soft: "#FFFFFF", line: "rgba(21,24,28,.1)", a: "#2F6FB0", a2: "#8FB6D8", dark: "#15181C", hf: '"Inter Tight Variable", system-ui, sans-serif', hw: 600, up: false, ls: "-0.045em", lh: 0.95, bf: '"Inter Tight Variable", system-ui, sans-serif', panel: "radial-gradient(ellipse at 85% 0%, rgba(143,182,216,.4), transparent 55%), #15181C" };

function Top() {
  const [income, setIncome] = useState(95000);
  const max = Math.round(income / 12 / 3 / 10) * 10; // 3x rent rule
  const fits = HOMES.filter((h) => h[2] <= max);
return (
<> (
    <div className=" bg-white" style={{ color: C.ink, fontFamily: '"Inter Tight Variable", system-ui, sans-serif' }}>
      <section id="top" className="p-3 sm:p-6">
        <div className="relative overflow-hidden rounded-[22px]" style={{ background: "linear-gradient(180deg,#7FA9D2 0%,#B9D3EA 55%,#fff 100%)" }}>
          <header className="relative z-10 flex items-center justify-between px-5 py-4 text-white sm:px-8"><a href="#top" className="text-[18px] font-medium">Keystone*</a><a href="#homes" className="text-[22px]">+</a></header>
          <div className="relative z-10 px-5 pt-8 text-center text-white">
            <In><h1 className="mx-auto max-w-[820px] text-[12vw] font-medium leading-[1] tracking-[-0.045em] sm:text-[72px] lg:text-[84px]">Renting in Atlanta, minus the runaround.</h1></In>
            <p className="mx-auto mt-5 max-w-[520px] text-[16px] opacity-90">Homes we own and manage ourselves. Real photos, the rent you&rsquo;ll actually pay, and repairs answered by a person within 24 hours.</p>
          </div>
          <motion.img initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.4, ease }} src={img("1613490493576-7fde63acd811", 2000)} alt="A Keystone home in Morningside" className="relative mx-auto mt-10 block w-[86%] max-w-[900px] rounded-t-[10px] object-cover [mask-image:linear-gradient(to_bottom,black_70%,transparent)]" style={{ aspectRatio: "16/9" }} />
        </div>
      </section>

      <section className="mx-auto max-w-[900px] px-5 py-20 text-center">
        <In><h2 className="text-[40px] font-medium leading-[1.05] tracking-[-0.04em] sm:text-[60px]">Where your rent <span className="inline-block h-[0.8em] w-[1.6em] translate-y-[0.1em] overflow-hidden rounded-full align-baseline"><img src={img("1706808849780-7a04fbac83ef", 300)} alt="" className="h-full w-full object-cover" /></span> finds its home.</h2></In>
        <p className="mx-auto mt-5 max-w-[560px] text-[16px]" style={{ color: C.mute }}>No application fees, no &ldquo;admin&rdquo; fees, no surprise &ldquo;amenity&rdquo; charges. One deposit, one month&rsquo;s rent, keys.</p>
      </section>

      {/* affordability — signature */}
      <section id="homes" className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8">
        <div className="rounded-[22px] p-6 sm:p-8" style={{ background: "#F2F6FA" }}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <label className="min-w-[260px] flex-1 text-[15px] font-medium">Household income: ${income.toLocaleString()} a year<input type="range" min={40000} max={200000} step={5000} value={income} onChange={(e) => setIncome(+e.target.value)} className="mt-3 w-full accent-[#15181C]" /></label>
            <div className="rounded-[16px] px-5 py-3" style={glass(false)}><p className="text-[12px]" style={{ color: C.mute }}>You qualify up to</p><p className="text-[30px] font-semibold tracking-tight">${max.toLocaleString()}/mo</p></div>
          </div>
          <p className="mt-3 text-[13px]" style={{ color: C.mute }}>We use the 3× rent rule. Guarantors and Section 8 vouchers welcome.</p>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {HOMES.map(([n, d, r, p, tag]) => { const ok = r <= max; return (
              <motion.a layout key={n} href="#tour" animate={{ opacity: ok ? 1 : 0.35, scale: ok ? 1 : 0.97 }} transition={{ duration: 0.4 }} className="group block overflow-hidden rounded-[20px] bg-white shadow-[0_20px_50px_-30px_rgba(0,0,0,.35)]">
                <div className="relative aspect-[4/3] overflow-hidden"><img src={img(p, 900)} alt={n} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute left-3 top-3 rounded-full px-3 py-1 text-[12px]" style={glass(false)}>{tag}</span>{!ok && <span className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[12px] text-white">Over budget</span>}</div>
                <div className="flex items-end justify-between p-5"><div><p className="text-[19px] font-medium">{n}</p><p className="text-[14px]" style={{ color: C.mute }}>{d}</p></div><p className="text-[19px] font-semibold">${r.toLocaleString()}</p></div>
              </motion.a>); })}
          </AnimatePresence>
        </div>
        <p className="mt-4 text-[14px]" style={{ color: C.mute }}>{fits.length} of {HOMES.length} homes fit your budget.</p>
      </section>

      <section id="tour" className="mx-auto mb-16 max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-8 rounded-[22px] p-8 text-white sm:p-12 md:grid-cols-2" style={{ background: C.ink }}>
          <h2 className="text-[36px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[48px]">Tour today with a self-guided code, or with Marcus at 6.</h2>
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col justify-end gap-3"><input placeholder="Your email" className="rounded-full bg-white/10 px-5 py-3.5 outline-none" /><button className="rounded-full bg-white py-3.5 text-[15px] font-medium text-black">Book a tour</button></form>
        </div>
        <p className="mt-6 flex flex-wrap justify-between gap-3 text-[13px]" style={{ color: C.mute }}><span>Keystone Rentals LLC · 675 Ponce de Leon Ave NE, Atlanta GA 30308 · (404) 961-2280 · Equal Housing Opportunity</span><span>Concept project · Muhammad Bilal</span></p>
      </section>
</div></>
  );
}

export default function Rentals({ site }) {
  return (
    <Pro theme={T} site={site} nav={false}>
      <Top />

      <Marquee items={["Inman Park", "Grant Park", "Kirkwood", "Old Fourth Ward", "Decatur", "Self-guided tours", "48-hour repairs"]} />
      <Services v="light" h={{ a: "For renters", b: "and owners", sub: "One team manages 640 homes in intown Atlanta." }} items={[
        { t: "Renting a home", d: "Tour today with a phone code. Apply online in 15 minutes.", p: "$50 application" },
        { t: "Repairs", d: "Report it with a photo. A licensed tech within 48 hours, 4 hours for no heat or water.", p: "24/7 line" },
        { t: "Owners", d: "Tenant placement, rent collection, repairs and a monthly statement.", p: "8% of rent" },
        { t: "Leasing only", d: "We find and screen the tenant; you manage the rest.", p: "One month's rent" },
      ]} />
      <Steps h={{ a: "From tour", b: "to keys" }} items={[["Today", "Tour", "Get a code by text and walk through on your own time."], ["15 min", "Apply", "Online, with income and ID. $50 per adult."], ["48 h", "Decision", "A yes or no within two working days, with reasons."], ["Move-in", "Keys", "Video walkthrough on day one, so your deposit's safe."]]} />
      <Team h={{ a: "Your", b: "Keystone team", cta: "Contact" }} items={[
        { n: "Tasha Reed", r: "Leasing", y: "since 2018", k: "Knows every listing. Answers texts until 9 pm.", id: "1573497019940-1c28c88b4f3e", x: ["Homes", "Intown east"] },
        { n: "Marcus Hill", r: "Maintenance lead", y: "licensed HVAC", k: "Runs a team of six. No heat in winter? He's there in four hours.", id: "1749532125405-70950966b0e5", x: ["Emergency", "24/7"] },
        { n: "Priya Nair", r: "Owner relations", y: "CPA", k: "Monthly statements owners actually understand.", id: "1701096374092-bb70915fdc5c", x: ["Owners", "180"] },
      ]} />
      <Reviews h={{ a: "Renters", b: "and owners" }} items={[
        ["Toured at 7 pm with the phone code, applied that night, keys in a week.", "Jordan M.", "Kirkwood"],
        ["AC died in July. Fixed the next morning.", "Ana R.", "Grant Park"],
        ["Got my whole deposit back because of the move-in video.", "Chris L.", "Inman Park"],
        ["As an owner, the monthly statement is the clearest I've had.", "Robert K.", "Decatur"],
      ]} />
      <Faq h={{ a: "Renting", b: "questions" }} items={[
        ["What do you look for in an application?", "Income of 2.5× rent, no evictions in 5 years. We don't use a credit score cut-off."],
        ["Are pets allowed?", "In most homes. $300 one-off, no monthly pet rent."],
        ["How do I report a repair?", "In the app or by text, with a photo. You'll get a time slot within a day."],
        ["How much is the deposit?", "One month's rent, or a $200 deposit-free option."],
      ]} />
      <Contact title={["Find your", "next home"]} places={[["Office", "660 Irwin St NE\nAtlanta, GA 30312"], ["Open", "Mon–Sat 9–6\nRepairs 24/7"]]} fields={[["Name"], ["Phone", "tel"]]} select={["I'm looking to rent", "I own a property", "Repair"]} button="Get in touch" done="Tasha will text you today." legal="Keystone Rentals LLC · GA broker #H-71122" socials={["G", "FB", "Z"]} />
    </Pro>
  );
}
