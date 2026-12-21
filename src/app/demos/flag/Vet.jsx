"use client";
import { useState } from "react";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/nunito";
import { img } from "../../work/data/photos";
import { DepthHero, glass, Float } from "./fx";
import { In, Unmask, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { oat: "#F5EEE3", white: "#FFFCF7", ink: "#24302E", mute: "#6B7672", teal: "#2F6F68", peach: "#F2B79A", line: "rgba(36,48,46,.14)" };
const serif = { fontFamily: '"Fraunces Variable", Georgia, serif' };

const PLAN = {
  Dog: [[0, "8 weeks", "First visit: DHPP vaccine, deworming, microchip, lots of treats"], [1, "12 weeks", "DHPP booster, leptospirosis, bordetella if they'll be boarded"], [2, "16 weeks", "Final puppy boosters and rabies"], [3, "6 months", "Spay or neuter chat. Not always this early for big breeds"], [4, "Every year", "Wellness exam, vaccines due, heartworm test"], [7, "Age 7+", "Senior bloodwork once a year, every 6 months from 10"]],
  Cat: [[0, "8 weeks", "First visit: FVRCP vaccine, deworming, FeLV test"], [1, "12 weeks", "FVRCP booster, FeLV if they'll go outside"], [2, "16 weeks", "Final boosters and rabies"], [3, "5–6 months", "Spay or neuter"], [4, "Every year", "Wellness exam and teeth check. Cats hide pain well"], [7, "Age 10+", "Senior bloodwork and blood pressure, twice a year"]],
};

export default function Vet({ site }) {
  const [pet, setPet] = useState("Dog");
  const [age, setAge] = useState(1);
  const ageIdx = age < 0.2 ? 0 : age < 0.3 ? 1 : age < 0.4 ? 2 : age < 1 ? 3 : age < (pet === "Dog" ? 7 : 10) ? 4 : 5;
  return (
    <div className="min-h-screen" style={{ background: C.oat, color: C.ink, fontFamily: '"Nunito Variable", system-ui, sans-serif' }}>
      <div className="text-[14px]" style={{ background: C.teal, color: C.white }}><div className="mx-auto max-w-[1240px] px-5 py-2 sm:px-8">Emergency after hours? Call DoveLewis 24-hour hospital on (503) 228-7281. We&rsquo;ll get their notes in the morning.</div></div>
      <header className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2 text-[26px]" style={{ ...serif, fontWeight: 600 }}><svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">{[[9, 9], [15, 6], [21, 9]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.2" fill={C.teal} />)}<ellipse cx="15" cy="19" rx="7" ry="6" fill={C.teal} /></svg>Paws & Co.</a>
        <nav className="hidden gap-7 text-[15px] font-semibold md:flex"><a href="#plan">Care plan</a><a href="#prices">Prices</a><a href="#vets">Our vets</a><a href="#visit">Visit</a></nav>
        <a href="#visit" className="rounded-full px-5 py-2.5 text-[15px] font-semibold" style={{ background: C.ink, color: C.white }}>Book a visit</a>
      </header>

      <section id="top" className="relative mx-3 overflow-hidden rounded-[36px] sm:mx-6">
        <DepthHero src={img("1630438994394-3deff7a591bf", 2000)} mask="radial-gradient(ellipse 30% 58% at 50% 64%, black 62%, transparent 74%)" className="h-[88svh] min-h-[640px]" textClass="top-[10%] text-center" overlay="linear-gradient(180deg, rgba(47,111,104,.35), rgba(47,111,104,.05) 50%, rgba(36,48,46,.55))" imgClass="saturate-[.9]">
          <h1 className="text-[24vw] leading-none tracking-[-0.04em] text-white/85 sm:text-[19vw]" style={{ ...serif, fontWeight: 400 }}>Paws&amp;Co.</h1>
        </DepthHero>
        <div className="absolute inset-x-0 bottom-0 z-10 grid gap-5 p-5 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-md">
            <p className="text-[34px] leading-[1.05] sm:text-[48px]" style={{ ...serif, fontWeight: 500 }}>A vet your dog won&rsquo;t <em>drag you past.</em></p>
            <p className="mt-3 text-[16px] opacity-90">Fear Free certified, separate cat and dog waiting rooms, exams on your lap if that&rsquo;s easier. NE Alberta, Portland.</p>
            <div className="mt-5 flex gap-2"><a href="#visit" className="rounded-full bg-white px-6 py-3 text-[15px] font-semibold" style={{ color: C.ink }}>Book a visit</a><a href="#plan" className="rounded-full px-6 py-3 text-[15px] font-semibold" style={glass(true)}>Care planner</a></div>
          </div>
          <div className="hidden gap-3 md:flex">
            {[["Same-day", "sick visits, every weekday"], ["4.9 ★", "from 860 Google reviews"], ["2,310", "pets on our books"]].map(([n, l], i) => <Float key={n} d={0.6 + i * 0.15} amp={6 + i * 2}><div className="w-[170px] rounded-[22px] p-5" style={glass(true)}><p className="text-[32px] leading-none" style={{ ...serif, fontWeight: 500 }}>{n}</p><p className="mt-2 text-[13px] opacity-85">{l}</p></div></Float>)}
          </div>
        </div>
      </section>

      {/* care plan — signature */}
      <section id="plan" className="py-20" style={{ background: C.white }}>
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <In><h2 className="text-[48px] leading-none sm:text-[64px]" style={{ ...serif, fontWeight: 500 }}>What&rsquo;s coming up for your pet?</h2></In>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <div className="flex rounded-full p-1" style={{ background: C.oat }}>{["Dog", "Cat"].map((p) => <button key={p} type="button" onClick={() => setPet(p)} className="rounded-full px-6 py-2.5 text-[16px] font-semibold" style={pet === p ? { background: C.ink, color: C.white } : {}}>{p}</button>)}</div>
            <label className="flex flex-1 items-center gap-4 text-[15px] font-semibold">Age: {age < 1 ? `${Math.round(age * 12)} months` : `${Math.round(age)} ${Math.round(age) === 1 ? "year" : "years"}`}<input type="range" min={0.15} max={14} step={0.05} value={age} onChange={(e) => setAge(+e.target.value)} className="min-w-[160px] flex-1 accent-[#2F6F68]" /></label>
          </div>
          <ol className="mt-10 grid gap-3 md:grid-cols-3 lg:grid-cols-6">
            {PLAN[pet].map(([i, when, what], k) => {
              const state = k < ageIdx ? "done" : k === ageIdx ? "now" : "next";
              return (
                <motion.li key={pet + when} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: state === "done" ? 0.45 : 1, y: 0 }} className="rounded-[20px] p-5" style={state === "now" ? { background: C.teal, color: C.white } : { background: C.oat }}>
                  <p className="text-[13px] font-bold uppercase tracking-[0.1em]">{state === "now" ? "Right now" : state === "done" ? "Done" : "Later"}</p>
                  <p className="mt-2 text-[26px] leading-none" style={{ ...serif, fontWeight: 500 }}>{when}</p>
                  <p className="mt-3 text-[14px] leading-relaxed">{what}</p>
                </motion.li>
              );
            })}
          </ol>
          <p className="mt-5 text-[14px]" style={{ color: C.mute }}>A general guide for healthy pets in Oregon. Your vet will adjust it to your pet&rsquo;s breed, lifestyle and history.</p>
        </div>
      </section>

      <section id="prices" className="mx-auto grid max-w-[1240px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
        <div><In><h2 className="text-[48px] leading-none sm:text-[64px]" style={{ ...serif, fontWeight: 500 }}>Prices on the wall</h2></In><p className="mt-5 max-w-md text-[16px]" style={{ color: C.mute }}>And on the website. We give you a written estimate before any treatment over $150, and we&rsquo;ll talk through cheaper options if there are any.</p></div>
        <ul>{[["Wellness exam", "$78"], ["Sick visit, same day", "$92"], ["Rabies vaccine", "$32"], ["Dental clean under anaesthetic", "from $480"], ["Microchip, registered", "$55"], ["Euthanasia at home, with care", "$350"]].map(([t, p]) => <li key={t} className="flex justify-between border-t py-4 text-[17px]" style={{ borderColor: C.line }}><span>{t}</span><span style={{ ...serif, fontWeight: 500 }}>{p}</span></li>)}</ul>
      </section>

      <section id="vets" className="py-20" style={{ background: C.peach + "55" }}>
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <In><h2 className="text-[48px] leading-none sm:text-[64px]" style={{ ...serif, fontWeight: 500 }}>Our vets (and their pets)</h2></In>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[["Dr. Ada Okafor, DVM", "Owner · OSU 2011", "Lives with Biscuit, a three-legged greyhound", "1700665537650-1bf37979aae0"], ["Dr. Ben Larsen, DVM", "Surgery & dentistry", "Two cats, Pickle and Mr. Wednesday", "1700665537604-412e89a285c3"], ["Dr. Mai Tran, DVM", "Cats & exotics", "A bearded dragon called Kevin", "1644675272883-0c4d582528d8"]].map(([n, r, pet2, p], i) => (
              <In key={n} d={i * 0.06}><div className="overflow-hidden rounded-[24px]" style={{ background: C.white }}><div className="aspect-[4/3] overflow-hidden"><img src={img(p, 900)} alt={n} className="h-full w-full object-cover" /></div><div className="p-6"><p className="text-[24px]" style={{ ...serif, fontWeight: 500 }}>{n}</p><p className="text-[14px] font-semibold" style={{ color: C.teal }}>{r}</p><p className="mt-2 text-[15px]" style={{ color: C.mute }}>{pet2}</p></div></div></In>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="mx-auto grid max-w-[1240px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-2">
        <div><h2 className="text-[48px] leading-none sm:text-[64px]" style={{ ...serif, fontWeight: 500 }}>Visit</h2><p className="mt-6 text-[18px] leading-relaxed">1722 NE Alberta St, Portland OR 97211<br />Mon–Fri 7:30 am – 7 pm · Sat 8 am – 2 pm</p><p className="mt-4 text-[15px]" style={{ color: C.mute }}>Street parking, or the lot behind Alberta Rose. New patients: bring any old records, we&rsquo;ll request them if you can&rsquo;t.</p></div>
        <form onSubmit={(e) => e.preventDefault()} className="grid gap-3 rounded-[24px] p-6 sm:p-8" style={{ background: C.white }}>
          {["Your name", "Pet's name & species", "Phone"].map((l) => <input key={l} placeholder={l} className="rounded-[14px] border px-4 py-3.5 text-[16px] outline-none focus:border-[#2F6F68]" style={{ borderColor: C.line }} />)}
          <select className="rounded-[14px] border px-4 py-3.5 text-[16px] outline-none" style={{ borderColor: C.line }}>{["Wellness check", "Something's wrong", "Vaccines", "New pet"].map((o) => <option key={o}>{o}</option>)}</select>
          <button className="mt-2 rounded-full py-4 text-[16px] font-semibold" style={{ background: C.teal, color: C.white }}>Request a time</button>
        </form>
      </section>
      <footer className="border-t" style={{ borderColor: C.line }}><div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-5 py-6 text-[13px] sm:px-8" style={{ color: C.mute }}><span>Paws & Co. Veterinary · (503) 287-4410 · Fear Free Certified Practice</span><span>Concept project · Muhammad Bilal</span></div></footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
