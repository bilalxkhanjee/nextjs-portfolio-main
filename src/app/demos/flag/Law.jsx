"use client";
import { useState } from "react";
import "@fontsource/ibm-plex-serif/300.css";
import "@fontsource/ibm-plex-serif/400.css";
import "@fontsource/ibm-plex-serif/300-italic.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import { img } from "../../work/data/photos";
import { Halftone } from "./fx";
import { In, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { paper: "#FAFAF7", ink: "#111111", mute: "#666660", ox: "#7A1F2B", line: "rgba(17,17,17,.14)" };
const serif = { fontFamily: '"IBM Plex Serif", Georgia, serif' };

const AREAS = [
  ["01", "Employment", "Wrongful termination, unpaid wages, discrimination and non-competes. We represent employees, not companies.", "Sofia Reyes"],
  ["02", "Business disputes", "Partnership break-ups, breach of contract, shareholder claims for companies with 5 to 500 people.", "James Whitmore"],
  ["03", "Real estate", "Commercial leases, landlord–tenant litigation, construction defects and title disputes across Massachusetts.", "Aaron Feld"],
  ["04", "Appeals", "Massachusetts Appeals Court and the SJC. Often brought in by other firms after trial.", "James Whitmore"],
];
const RESULTS = [
  ["2026", "Employment", "Wrongful termination, biotech research lead", "$1.4M settlement"],
  ["2025", "Business", "Breach of shareholder agreement, restaurant group", "$2.1M jury verdict"],
  ["2025", "Employment", "Unpaid overtime, class of 112 warehouse workers", "$860K settlement"],
  ["2024", "Real estate", "Construction defect, 40-unit condominium", "$3.2M settlement"],
  ["2024", "Appeals", "Reversal of summary judgment, non-compete", "Reversed (Mass. App. Ct.)"],
  ["2023", "Employment", "Pregnancy discrimination, financial services", "Confidential"],
];
const QS = [
  ["Who is this about?", ["Me, as an employee", "My business", "A property I own or rent", "A case that already went to trial"]],
  ["When did it happen?", ["In the last 6 months", "6 months to 3 years ago", "More than 3 years ago", "It's still happening"]],
];
const ROUTE = ["Sofia Reyes", "James Whitmore", "Aaron Feld", "James Whitmore"];

export default function Law({ site }) {
  const [open, setOpen] = useState(0);
  const [ans, setAns] = useState([]);
  const done = ans.length === QS.length;
  return (
    <div className="min-h-screen" style={{ background: C.paper, color: C.ink, fontFamily: '"IBM Plex Sans", system-ui, sans-serif' }}>
      <header className="border-b" style={{ borderColor: "rgba(245,245,240,.12)", background: "#0A0A0A", color: "#F5F5F0" }}>
        <div className="mx-auto grid h-16 max-w-[1280px] grid-cols-2 items-center px-5 sm:px-8 md:grid-cols-4">
          <a href="#top" className="text-[17px]" style={serif}>Whitmore <span style={{ color: C.ox }}>&</span> Reyes</a>
          <nav className="hidden gap-6 text-[13px] md:col-span-2 md:flex"><a href="#practice">Practice</a><a href="#results">Results</a><a href="#people">People</a><a href="#fees">Fees</a></nav>
          <a href="#consult" className="justify-self-end text-[13px] underline decoration-1 underline-offset-4">Free 30-min consultation</a>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden" style={{ background: "#0A0A0A", color: "#F5F5F0" }}>
        <Halftone src={img("1568992687947-868a62a9f521", 1200)} cols={120} color="#E9E6DC" className="absolute right-0 top-0 h-[78vh] w-full opacity-80 md:w-[62%]" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,#0A0A0A 25%, transparent 70%), linear-gradient(0deg,#0A0A0A 8%, transparent 40%)" }} />
        <div className="relative mx-auto max-w-[1280px] px-5 pb-24 pt-[34vh] sm:px-8">
          <In><h1 className="max-w-[900px] text-[11vw] font-light leading-[1] tracking-[-0.025em] sm:text-[72px] lg:text-[88px]" style={serif}>We take fewer cases.<br /><em className="italic" style={{ color: "#C9A8AD" }}>And take them to the end.</em></h1></In>
          <div className="mt-16 grid gap-8 border-t pt-8 text-[14px] md:grid-cols-4" style={{ borderColor: "rgba(245,245,240,.15)", color: "rgba(245,245,240,.6)" }}>
            <p className="text-[12px] uppercase tracking-[0.2em]" style={{ fontFamily: "IBM Plex Sans" }}>Trial lawyers<br />Boston, since 2009</p>
            <p>Nine lawyers, one office on State Street. About 60 active matters at a time, so a partner reads every file.</p>
            <p>We go to trial about four times a year. Most firms our size go once every few years. The other side knows it.</p>
            <p>75 State Street, Suite 1400<br />Boston, MA 02109<br />(617) 742-3380</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8"><div className="aspect-[21/8] overflow-hidden"><motion.img initial={{ scale: 1.08 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} src={img("1497366754035-f200968a6e72", 2000)} alt="Conference room at Whitmore & Reyes" className="h-full w-full object-cover grayscale" /></div></div>

      {/* practice accordion */}
      <section id="practice" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8">
        <div className="grid md:grid-cols-4">
          <p className="mb-8 text-[13px] md:mb-0" style={{ color: C.mute }}>Practice areas</p>
          <div className="md:col-span-3">
            {AREAS.map(([n, t, d, who], i) => (
              <div key={n} className="border-t" style={{ borderColor: C.line }}>
                <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="grid w-full grid-cols-[48px_1fr_auto] items-baseline py-6 text-left" aria-expanded={open === i}>
                  <span className="text-[13px]" style={{ color: C.mute }}>{n}</span>
                  <span className="text-[32px] font-light sm:text-[44px]" style={{ ...serif, color: open === i ? C.ox : C.ink }}>{t}</span>
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-[24px] font-light">+</motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                      <div className="grid gap-4 pb-8 pl-12 sm:grid-cols-[2fr_1fr]"><p className="max-w-xl text-[16px] leading-relaxed">{d}</p><p className="text-[13px]" style={{ color: C.mute }}>Lead: {who}</p></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* results */}
      <section id="results" className="py-24" style={{ background: C.ink, color: C.paper }}>
        <div className="mx-auto grid max-w-[1280px] px-5 sm:px-8 md:grid-cols-4">
          <div className="mb-10 md:mb-0"><p className="text-[13px] opacity-60">Selected results</p><p className="mt-4 text-[64px] font-light leading-none" style={serif}>$41M</p><p className="mt-2 text-[13px] opacity-60">recovered for clients since 2019</p></div>
          <div className="overflow-x-auto md:col-span-3">
            <table className="w-full min-w-[560px] text-left text-[14px]">
              <thead><tr className="text-[12px] opacity-60"><th className="pb-3 font-normal">Year</th><th className="pb-3 font-normal">Area</th><th className="pb-3 font-normal">Matter</th><th className="pb-3 text-right font-normal">Outcome</th></tr></thead>
              <tbody>{RESULTS.map((r, i) => (
                <motion.tr key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="border-t" style={{ borderColor: "rgba(250,250,247,.15)" }}>
                  <td className="py-4 opacity-60">{r[0]}</td><td className="py-4">{r[1]}</td><td className="py-4 pr-6">{r[2]}</td><td className="py-4 text-right text-[18px]" style={serif}>{r[3]}</td>
                </motion.tr>
              ))}</tbody>
            </table>
            <p className="mt-6 text-[12px] opacity-50">Prior results do not guarantee a similar outcome. Attorney advertising.</p>
          </div>
        </div>
      </section>

      {/* people */}
      <section id="people" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8">
        <div className="grid gap-px md:grid-cols-3" style={{ background: C.line }}>
          {[["James Whitmore", "Founding partner", "Harvard Law '01. Former Assistant AG. Has tried 70 cases to verdict.", "1568992687947-868a62a9f521"], ["Sofia Reyes", "Partner", "BU Law '08. Chairs the MBA employment section. Speaks Spanish and Portuguese.", "1505664194779-8beaceb93744"], ["Aaron Feld", "Partner", "Suffolk Law '10. Was a construction project manager before law school.", "1497366754035-f200968a6e72"]].map(([n, r, b, p]) => (
            <div key={n} className="group" style={{ background: C.paper }}>
              <div className="aspect-[4/5] overflow-hidden"><img src={img(p, 900)} alt={n} className="h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0" /></div>
              <div className="p-6"><p className="text-[26px] font-light" style={serif}>{n}</p><p className="text-[13px]" style={{ color: C.ox }}>{r}</p><p className="mt-3 text-[14px] leading-relaxed" style={{ color: C.mute }}>{b}</p></div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[14px]" style={{ color: C.mute }}>And six associates, two paralegals and Margaret, who has run the front desk since the firm opened.</p>
      </section>

      {/* fees */}
      <section id="fees" className="border-t" style={{ borderColor: C.line }}>
        <div className="mx-auto grid max-w-[1280px] px-5 py-24 sm:px-8 md:grid-cols-4">
          <p className="mb-8 text-[13px] md:mb-0" style={{ color: C.mute }}>How we charge</p>
          {[["Contingency", "33%", "Employment cases. You pay nothing unless we recover money. Costs come out of the recovery, not your pocket."], ["Hourly", "$425–$650", "Business and real estate matters. Billed in six-minute increments, itemised every month."], ["Flat fee", "From $4,500", "Contract reviews, demand letters and non-compete opinions. Agreed in writing before we start."]].map(([t, p, d]) => (
            <In key={t} className="border-t pt-6 md:border-l md:border-t-0 md:pl-6 md:pt-0" ><p className="text-[13px]" style={{ color: C.mute }}>{t}</p><p className="mt-3 text-[40px] font-light leading-none" style={serif}>{p}</p><p className="mt-4 text-[14px] leading-relaxed" style={{ color: C.mute }}>{d}</p></In>
          ))}
        </div>
      </section>

      {/* intake — signature */}
      <section id="consult" className="py-24" style={{ background: "#F1EFE9" }}>
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 md:grid-cols-4">
          <div><p className="text-[13px]" style={{ color: C.mute }}>Free consultation</p><p className="mt-4 text-[14px] leading-relaxed" style={{ color: C.mute }}>Two questions so we can send you to the right lawyer. Everything you tell us is confidential, even if we don&rsquo;t take the case.</p></div>
          <div className="md:col-span-3">
            <AnimatePresence mode="wait">
              {!done ? (
                <motion.div key={ans.length} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.4, ease }}>
                  <p className="text-[13px]" style={{ color: C.mute }}>Question {ans.length + 1} of {QS.length}</p>
                  <h2 className="mt-3 text-[40px] font-light sm:text-[56px]" style={serif}>{QS[ans.length][0]}</h2>
                  <div className="mt-8 grid gap-px sm:grid-cols-2" style={{ background: C.line }}>
                    {QS[ans.length][1].map((o, k) => <button key={o} type="button" onClick={() => setAns([...ans, k])} className="p-6 text-left text-[17px] transition hover:text-white" style={{ background: "#F1EFE9" }} onMouseEnter={(e) => { e.currentTarget.style.background = C.ox; }} onMouseLeave={(e) => { e.currentTarget.style.background = "#F1EFE9"; }}>{o}</button>)}
                  </div>
                </motion.div>
              ) : (
                <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2 className="text-[40px] font-light sm:text-[56px]" style={serif}>You&rsquo;d speak with <em className="italic" style={{ color: C.ox }}>{ROUTE[ans[0]]}</em>.</h2>
                  {ans[1] === 2 && <p className="mt-4 max-w-xl text-[15px]" style={{ color: C.ox }}>Some claims have a three-year limit in Massachusetts. Call us today rather than filling in the form.</p>}
                  <form onSubmit={(e) => e.preventDefault()} className="mt-8 grid max-w-2xl gap-6 sm:grid-cols-2">
                    {["Name", "Phone or email"].map((l) => <label key={l} className="text-[13px]" style={{ color: C.mute }}>{l}<input className="mt-2 w-full border-b bg-transparent py-2 text-[17px] outline-none" style={{ borderColor: C.ink, color: C.ink }} /></label>)}
                    <label className="text-[13px] sm:col-span-2" style={{ color: C.mute }}>In a sentence or two, what happened?<textarea rows={2} className="mt-2 w-full border-b bg-transparent py-2 text-[17px] outline-none" style={{ borderColor: C.ink, color: C.ink }} /></label>
                    <div className="flex items-center gap-6 sm:col-span-2"><button className="px-8 py-4 text-[14px] text-white" style={{ background: C.ink }}>Request a call back</button><button type="button" onClick={() => setAns([])} className="text-[13px] underline" style={{ color: C.mute }}>Start again</button></div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8">
        <div className="flex flex-wrap justify-between gap-4 border-t pt-6 text-[12px]" style={{ borderColor: C.line, color: C.mute }}>
          <span>Whitmore & Reyes LLP · 75 State Street, Suite 1400, Boston MA 02109 · Attorney advertising</span>
          <span>Concept project · Muhammad Bilal</span>
        </div>
      </footer>
      <BackPill slug={site.slug} />
    </div>
  );
}
