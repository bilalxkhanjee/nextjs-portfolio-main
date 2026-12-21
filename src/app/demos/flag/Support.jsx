"use client";
import { useEffect, useState } from "react";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/geist-mono/400.css";
import { img } from "../../work/data/photos";
import { glass, Float } from "./fx";
import { In, BackPill, ease } from "./kit";
import { motion, AnimatePresence } from "framer-motion";

const C = { bg: "#F4F2ED", white: "#FFFFFF", ink: "#1B1A17", mute: "#75726A", hi: "#FFD84D", line: "rgba(27,26,23,.12)", ok: "#2E7D4F" };
const serif = { fontFamily: '"Instrument Serif", Georgia, serif' };
const mono = { fontFamily: '"Geist Mono", ui-monospace, monospace' };

const TICKETS = [
  { from: "Priya S.", sub: "Charged twice for my order #48213", t: "2m", conf: 94, src: "Refund policy §2 · Stripe: 2 charges found", draft: "Hi Priya — you're right, I can see two charges of $64.00 on Dec 19. The second one is a duplicate and I've refunded it just now. It usually shows on your card in 3–5 working days. Sorry about that! — Sam" },
  { from: "Marco D.", sub: "Can I change my delivery address?", t: "6m", conf: 88, src: "Shipping FAQ · Order status: not yet packed", draft: "Hi Marco — good timing, your order hasn't been packed yet, so I can still change it. Could you reply with the new address? I'll update it straight away. — Sam" },
  { from: "Laura K.", sub: "Your product broke after a week and I'm furious", t: "11m", conf: 61, src: "Warranty policy · Low confidence: angry customer", draft: "Hi Laura — I'm really sorry, that's not okay. I'd like to send you a replacement today, no need to return the broken one. Could you confirm…", flag: "Tone is sensitive. We'd suggest a person writes this one." },
];

export default function Support({ site }) {
  const [sel, setSel] = useState(0);
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState({});
  const tk = TICKETS[sel];
  useEffect(() => {
    setTyped(""); let i = 0;
    const id = setInterval(() => { i += 3; setTyped(tk.draft.slice(0, i)); if (i >= tk.draft.length) clearInterval(id); }, 18);
    return () => clearInterval(id);
  }, [sel, tk.draft]);
  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.ink, fontFamily: '"Instrument Sans", system-ui, sans-serif' }}>
      <header className="relative z-20 mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 text-white sm:px-8">
        <a href="#top" className="text-[24px] italic" style={serif}>ReplyFlow</a>
        <nav className="hidden gap-7 text-[14px] text-white/80 md:flex"><a href="#demo">How it works</a><a href="#rules">Guardrails</a><a href="#pricing">Pricing</a></nav>
        <a href="#pricing" className="rounded-full px-4 py-2 text-[14px]" style={glass(true)}>Try it on your inbox</a>
      </header>

      <section id="top" className="relative -mt-16 overflow-hidden" style={{ background: "linear-gradient(180deg,#6E86C4 0%,#A9B6E0 40%,#E9C3C9 100%)" }}>
        <img src={img("1786641745828-5e35f159858d", 2200)} alt="" className="absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-95" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(60,80,150,.35), transparent 35%, rgba(27,26,23,.25))" }} />
        <div className="relative mx-auto max-w-[1200px] px-5 pb-28 pt-36 text-center text-white sm:px-8">
          <In><h1 className="mx-auto max-w-[900px] text-[13vw] leading-[0.95] tracking-[-0.02em] sm:text-[84px] lg:text-[100px]" style={serif}>It drafts the reply. <em>Your team</em> decides.</h1></In>
          <In d={0.08}><p className="mx-auto mt-5 max-w-[540px] text-[18px] text-white/90">AI drafts for every support ticket, checked against your policies and order data. Nothing is sent until a person presses send.</p></In>
          <In d={0.14}><a href="#demo" className="mt-8 inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[15px]" style={glass(true)}>See it on real tickets <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-black">→</span></a></In>
          <div className="relative mx-auto mt-16 hidden h-[340px] max-w-[1100px] text-left md:block">
            <Float d={0.4} className="absolute left-0 top-0 w-[300px]"><div className="rounded-[20px] p-5 text-[14px]" style={glass(true)}><p className="text-[12px] uppercase tracking-[0.12em] opacity-70">New ticket · 2m</p><p className="mt-2 font-medium">“Charged twice for order #48213”</p><p className="mt-3 rounded-[12px] bg-white/15 p-3 text-[13px] opacity-95">Found 2 charges on Dec 19. Draft ready: refund the duplicate.</p></div></Float>
            <Float d={0.6} amp={8} className="absolute left-[34%] top-[40px] w-[340px]"><div className="rounded-[20px] p-5 text-[14px]" style={glass(false)}><p className="text-[12px] uppercase tracking-[0.12em]" style={{ color: C.mute }}>Draft · confidence 94%</p><p className="mt-2 leading-relaxed" style={{ color: C.ink }}>Hi Priya — you&rsquo;re right, the second charge is a duplicate and I&rsquo;ve refunded it just now…</p><div className="mt-4 flex gap-2"><span className="rounded-full px-3 py-1.5 text-[12px] text-white" style={{ background: C.ink }}>Approve & send</span><span className="rounded-full border px-3 py-1.5 text-[12px]" style={{ borderColor: C.line, color: C.ink }}>Edit</span></div></div></Float>
            <Float d={0.8} amp={12} className="absolute right-0 top-[10px] w-[250px]"><div className="rounded-[20px] p-5 text-[14px]" style={glass(true)}><p className="text-[12px] uppercase tracking-[0.12em] opacity-70">Today</p><p className="mt-2 text-[40px] leading-none" style={serif}>4 min</p><p className="text-[13px] opacity-85">median first response</p><div className="mt-3 h-1.5 rounded-full bg-white/20"><div className="h-full w-[72%] rounded-full bg-white" /></div></div></Float>
            <Float d={1} amp={6} className="absolute bottom-0 right-[22%] w-[230px]"><div className="flex items-center gap-3 rounded-full py-2 pl-2 pr-4 text-[13px]" style={glass(true)}><span className="grid h-8 w-8 place-items-center rounded-full bg-[#FFD84D] text-black">!</span>Angry customer — written by a person</div></Float>
          </div>
        </div>
      </section>

      {/* inbox demo — signature */}
      <section id="demo" className="mx-auto max-w-[1200px] px-5 pb-24 pt-20 sm:px-8">
        <div className="grid overflow-hidden rounded-[14px] border md:grid-cols-[320px_1fr]" style={{ borderColor: C.line, background: C.white }}>
          <ul className="border-b md:border-b-0 md:border-r" style={{ borderColor: C.line }}>
            <li className="px-4 py-3 text-[12px]" style={{ ...mono, color: C.mute }}>INBOX · 3 open</li>
            {TICKETS.map((x, i) => (
              <li key={x.sub}><button type="button" onClick={() => setSel(i)} className="w-full border-t px-4 py-4 text-left" style={{ borderColor: C.line, background: sel === i ? "#FAF8F2" : "transparent" }}>
                <span className="flex justify-between text-[14px] font-medium"><span>{x.from}</span><span style={{ ...mono, color: C.mute, fontSize: 12 }}>{done[i] ? "sent ✓" : x.t}</span></span>
                <span className="mt-1 block truncate text-[14px]" style={{ color: C.mute }}>{x.sub}</span>
              </button></li>
            ))}
          </ul>
          <div className="p-6 sm:p-8">
            <p className="text-[13px]" style={{ color: C.mute }}>{tk.from} · {tk.t} ago</p>
            <p className="mt-1 text-[22px] font-medium tracking-tight">{tk.sub}</p>
            <div className="mt-6 rounded-[10px] border p-5" style={{ borderColor: C.line }}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]" style={mono}>
                <span style={{ color: C.mute }}>DRAFT · uses {tk.src}</span>
                <span className="rounded-full px-2 py-0.5" style={{ background: tk.conf > 80 ? "#E3F1E8" : C.hi, color: tk.conf > 80 ? C.ok : C.ink }}>confidence {tk.conf}%</span>
              </div>
              <p className="mt-4 min-h-[110px] text-[16px] leading-relaxed">{typed}<motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="ml-0.5 inline-block h-4 w-[2px] align-middle" style={{ background: C.ink }} /></p>
              {tk.flag && <p className="mt-3 rounded-[8px] px-3 py-2 text-[13px]" style={{ background: C.hi }}>{tk.flag}</p>}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" onClick={() => setDone({ ...done, [sel]: true })} className="rounded-full px-5 py-2.5 text-[14px]" style={{ background: C.ink, color: C.white }}>{done[sel] ? "Sent" : "Approve & send"}</button>
              <button type="button" className="rounded-full border px-5 py-2.5 text-[14px]" style={{ borderColor: C.line }}>Edit first</button>
              <button type="button" className="rounded-full px-5 py-2.5 text-[14px]" style={{ color: C.mute }}>Write it myself</button>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-[13px]" style={{ color: C.mute }}>A demo with made-up tickets. In your account it connects to Zendesk, Help Scout, Gorgias or Front.</p>
      </section>

      <section className="border-y" style={{ borderColor: C.line, background: C.white }}>
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 px-5 sm:px-8 md:grid-cols-4">
          {[["41%", "of tickets sent with no edits, on average"], ["4 min", "median first response, down from 3 h"], ["0", "replies sent without a person, by default"], ["14 days", "free on your real inbox"]].map(([n, l], i) => <div key={l} className={`py-8 ${i ? "md:border-l md:pl-6" : ""} ${i % 2 ? "border-l pl-5" : ""}`} style={{ borderColor: C.line }}><p className="text-[44px] leading-none" style={serif}>{n}</p><p className="mt-2 text-[14px]" style={{ color: C.mute }}>{l}</p></div>)}
        </div>
      </section>

      <section id="rules" className="mx-auto grid max-w-[1200px] gap-12 px-5 py-24 sm:px-8 md:grid-cols-[1fr_1.5fr]">
        <In><h2 className="text-[52px] leading-none sm:text-[64px]" style={serif}>Guardrails you can read</h2></In>
        <ol>{["It only answers from your help centre, policies and order data. If it can't find the answer, it says so.", "Refunds over a limit you set always go to a person.", "Angry, legal or medical messages are flagged, never auto-drafted with confidence.", "Every draft shows which document it used, so you can check it in one click.", "Your data isn't used to train anyone's model. Delete it any time."].map((r, i) => (
          <In key={i} d={i * 0.04}><li className="grid grid-cols-[40px_1fr] border-t py-5 text-[17px]" style={{ borderColor: C.line }}><span style={{ ...mono, color: C.mute }}>0{i + 1}</span>{r}</li></In>
        ))}</ol>
      </section>

      <section id="pricing" className="mx-auto max-w-[1200px] px-5 pb-24 sm:px-8">
        <div className="rounded-[18px] p-8 sm:p-12" style={{ background: C.ink, color: C.bg }}>
          <div className="grid gap-10 md:grid-cols-2">
            <div><h2 className="text-[48px] leading-none sm:text-[64px]" style={serif}>$0.40 per resolved ticket.</h2><p className="mt-4 text-[16px] opacity-70">You only pay when a draft is sent. Drafts you throw away are free. Most teams spend less than one part-time hire.</p></div>
            <form onSubmit={(e) => e.preventDefault()} className="self-end"><label className="block text-[13px] opacity-70">Work email<input className="mt-2 w-full rounded-[10px] bg-white/10 px-4 py-3.5 text-[16px] outline-none" /></label><button className="mt-3 w-full rounded-full py-3.5 text-[15px]" style={{ background: C.hi, color: C.ink }}>Start the 14-day trial</button></form>
          </div>
        </div>
        <p className="mt-8 flex flex-wrap justify-between gap-3 text-[13px]" style={{ color: C.mute }}><span>ReplyFlow Labs, Inc. · SOC 2 Type II · Privacy · Status</span><span>Concept project · Muhammad Bilal</span></p>
      </section>
      <BackPill slug={site.slug} />
    </div>
  );
}
