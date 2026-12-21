"use client";
import { useEffect, useState } from "react";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/geist-mono/400.css";
import { motion } from "framer-motion";
import { img } from "../../work/data/photos";
import { glass, Float } from "./fx";
import { Pro, Logos, Sec, Heading, Bento, Steps, Plans, Story, Reviews, Faq, Contact, Btn, useT, heading } from "./pro";
import { ease } from "./kit";

const T = {
  page: "#DCD9D1", paper: "#F4F2ED", ink: "#1B1A17", mute: "#75726A", soft: "#EBE8E1", line: "rgba(27,26,23,.11)",
  a: "#3F5BB5", a2: "#FFD84D", a3: "#2A3F87", dark: "#1B1A17", hl: "#3F5BB5", em: true,
  hf: '"Instrument Serif", Georgia, serif', hw: 400, up: false, ls: "-0.02em", lh: 0.95, bf: '"Instrument Sans", system-ui, sans-serif',
  r: 22, star: "✦", logoF: '"Instrument Serif", Georgia, serif',
  panel: "radial-gradient(ellipse at 85% 0%, rgba(110,134,196,.55), transparent 55%), radial-gradient(ellipse at 10% 100%, rgba(233,195,201,.35), transparent 50%), #1B1A17",
};
const mono = { fontFamily: '"Geist Mono", ui-monospace, monospace' };
const TICKETS = [
  { from: "Priya S.", sub: "Charged twice for my order #48213", t: "2m", conf: 94, src: "Refund policy §2 · Stripe: 2 charges found", draft: "Hi Priya — you're right, I can see two charges of $64.00 on Dec 19. The second one is a duplicate and I've refunded it just now. It usually shows on your card in 3–5 working days. Sorry about that! — Sam" },
  { from: "Marco D.", sub: "Can I change my delivery address?", t: "6m", conf: 88, src: "Shipping FAQ · Order status: not yet packed", draft: "Hi Marco — good timing, your order hasn't been packed yet, so I can still change it. Could you reply with the new address? I'll update it straight away. — Sam" },
  { from: "Laura K.", sub: "Your product broke after a week and I'm furious", t: "11m", conf: 61, src: "Warranty policy · Low confidence: angry customer", draft: "Hi Laura — I'm really sorry, that's not okay. I'd like to send you a replacement today, no need to return the broken one. Could you confirm…", flag: "Tone is sensitive. We'd suggest a person writes this one." },
];

function SkyHero() {
  return (
    <section id="top" className="relative overflow-hidden" style={{ background: "linear-gradient(180deg,#6E86C4 0%,#A9B6E0 40%,#E9C3C9 100%)" }}>
      <img src={img("1786641745828-5e35f159858d", 2200)} alt="" className="absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-95" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(60,80,150,.35), transparent 35%, rgba(27,26,23,.25))" }} />
      <div className="relative px-4 pb-24 pt-36 text-center text-white sm:px-8">
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease }} className="mx-auto max-w-[960px] text-[13vw] leading-[0.95] tracking-[-0.02em] sm:text-[88px] lg:text-[108px]" style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}>It drafts the reply. <em>Your team</em> decides.</motion.h1>
        <p className="mx-auto mt-5 max-w-[560px] text-[18px] text-white/90">AI drafts for every support ticket, checked against your policies and order data. Nothing is sent until a person presses send.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Btn href="#demo">See it on real tickets</Btn><Btn href="#pricing" solid={false} light>Pricing</Btn></div>
        <div className="relative mx-auto mt-16 hidden h-[340px] max-w-[1100px] text-left md:block">
          <Float d={0.4} className="absolute left-0 top-0 w-[300px]"><div className="rounded-[20px] p-5 text-[14px]" style={glass(true)}><p className="text-[12px] uppercase tracking-[0.12em] opacity-70">New ticket · 2m</p><p className="mt-2 font-medium">“Charged twice for order #48213”</p><p className="mt-3 rounded-[12px] bg-white/15 p-3 text-[13px]">Found 2 charges on Dec 19. Draft ready: refund the duplicate.</p></div></Float>
          <Float d={0.6} amp={8} className="absolute left-[34%] top-[40px] w-[340px]"><div className="rounded-[20px] p-5 text-[14px]" style={glass(false)}><p className="text-[12px] uppercase tracking-[0.12em] text-[#75726A]">Draft · confidence 94%</p><p className="mt-2 leading-relaxed text-[#1B1A17]">Hi Priya — you&rsquo;re right, the second charge is a duplicate and I&rsquo;ve refunded it just now…</p><div className="mt-4 flex gap-2"><span className="rounded-full bg-[#1B1A17] px-3 py-1.5 text-[12px] text-white">Approve & send</span><span className="rounded-full border px-3 py-1.5 text-[12px] text-[#1B1A17]">Edit</span></div></div></Float>
          <Float d={0.8} amp={12} className="absolute right-0 top-[10px] w-[250px]"><div className="rounded-[20px] p-5 text-[14px]" style={glass(true)}><p className="text-[12px] uppercase tracking-[0.12em] opacity-70">Today</p><p className="mt-2 text-[44px] leading-none" style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}>4 min</p><p className="text-[13px] opacity-85">median first response</p><div className="mt-3 h-1.5 rounded-full bg-white/20"><div className="h-full w-[72%] rounded-full bg-white" /></div></div></Float>
          <Float d={1} amp={6} className="absolute bottom-0 right-[22%] w-[240px]"><div className="flex items-center gap-3 rounded-full py-2 pl-2 pr-4 text-[13px]" style={glass(true)}><span className="grid h-8 w-8 place-items-center rounded-full bg-[#FFD84D] text-black">!</span>Angry customer — a person writes it</div></Float>
        </div>
      </div>
    </section>
  );
}
function Inbox() {
  const T = useT(); const [sel, setSel] = useState(0); const [typed, setTyped] = useState(""); const [done, setDone] = useState({}); const tk = TICKETS[sel];
  useEffect(() => { setTyped(""); let i = 0; const id = setInterval(() => { i += 3; setTyped(tk.draft.slice(0, i)); if (i >= tk.draft.length) clearInterval(id); }, 18); return () => clearInterval(id); }, [sel, tk.draft]);
  return (
    <Sec id="demo">
      <Heading kicker="Live demo" a="Three real tickets," b="three drafts" sub="Click a ticket. Watch the draft write itself, with the sources it used and how sure it is." />
      <div className="mx-auto mt-12 grid max-w-[1200px] overflow-hidden md:grid-cols-[320px_1fr]" style={{ borderRadius: T.r, background: "#fff", boxShadow: "0 40px 100px -40px rgba(63,91,181,.45)" }}>
        <ul className="border-b md:border-b-0 md:border-r" style={{ borderColor: T.line }}>
          <li className="px-4 py-3 text-[12px]" style={{ ...mono, color: T.mute }}>INBOX · 3 open</li>
          {TICKETS.map((x, i) => <li key={x.sub}><button type="button" onClick={() => setSel(i)} className="w-full border-t px-4 py-4 text-left" style={{ borderColor: T.line, background: sel === i ? "#F4F6FC" : "transparent" }}><span className="flex justify-between text-[14px] font-medium"><span>{x.from}</span><span style={{ ...mono, color: T.mute, fontSize: 12 }}>{done[i] ? "sent ✓" : x.t}</span></span><span className="mt-1 block truncate text-[14px]" style={{ color: T.mute }}>{x.sub}</span></button></li>)}
        </ul>
        <div className="p-6 sm:p-8">
          <p className="text-[13px]" style={{ color: T.mute }}>{tk.from} · {tk.t} ago</p>
          <p className="mt-1 text-[22px] font-medium tracking-tight">{tk.sub}</p>
          <div className="mt-6 border p-5" style={{ borderColor: T.line, borderRadius: 14 }}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]" style={mono}><span style={{ color: T.mute }}>DRAFT · uses {tk.src}</span><span className="rounded-full px-2 py-0.5" style={{ background: tk.conf > 80 ? "#E3F1E8" : T.a2, color: tk.conf > 80 ? "#2E7D4F" : T.ink }}>confidence {tk.conf}%</span></div>
            <p className="mt-4 min-h-[110px] text-[16px] leading-relaxed">{typed}<motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="ml-0.5 inline-block h-4 w-[2px] align-middle" style={{ background: T.ink }} /></p>
            {tk.flag && <p className="mt-3 px-3 py-2 text-[13px]" style={{ background: T.a2, borderRadius: 10 }}>{tk.flag}</p>}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={() => setDone({ ...done, [sel]: true })} className="rounded-full px-5 py-2.5 text-[14px] text-white" style={{ background: T.ink }}>{done[sel] ? "Sent" : "Approve & send"}</button>
            <button type="button" className="rounded-full border px-5 py-2.5 text-[14px]" style={{ borderColor: T.line }}>Edit first</button>
            <button type="button" className="rounded-full px-5 py-2.5 text-[14px]" style={{ color: T.mute }}>Write it myself</button>
          </div>
        </div>
      </div>
    </Sec>
  );
}
function Guardrails() {
  const T = useT();
  const RULES = [["Never sends on its own", "Every draft waits for a person. There is no ‘auto-send’ setting, on any plan."], ["Shows its sources", "Policy section, order data, past ticket — linked under every draft."], ["Says when it's unsure", "Below 70% confidence it flags the ticket and suggests a person writes it."], ["Won't promise money", "Refunds over your limit, discounts and legal questions always go to a human."], ["Your data stays yours", "Not used to train any model. Deleted 30 days after you leave."]];
  return (
    <section id="rules" className="px-2 py-2 sm:px-3">
      <div className="grid gap-10 px-5 py-20 text-white sm:px-12 lg:grid-cols-[.8fr_1.2fr]" style={{ background: T.panel, borderRadius: T.r + 10 }}>
        <Heading light center={false} a="Guardrails," b="in plain words" sub="The rules the AI follows, written so your legal team doesn't need a translator." />
        <ol>{RULES.map(([t, d], i) => <li key={t} className="grid grid-cols-[48px_1fr] gap-4 border-t py-5" style={{ borderColor: "rgba(255,255,255,.14)" }}><span className="text-[13px] opacity-60" style={mono}>0{i + 1}</span><span><span className="block text-[22px]" style={heading(T)}>{t}</span><span className="mt-1 block text-[15px] opacity-70">{d}</span></span></li>)}</ol>
      </div>
    </section>
  );
}

export default function Support({ site }) {
  return (
    <Pro theme={T} site={site} brand={<em>ReplyFlow</em>} nav={[["Demo", "#demo"], ["Guardrails", "#rules"], ["How it works", "#process"], ["Pricing", "#pricing"]]} cta="Try it">
      <SkyHero />
      <Logos label="Drafting replies for 1,400 support teams, including" items={["Loop Bikes", "Fernway", "Pantry Co.", "Kindred", "Northpaw", "Sundial"]} />
      <Inbox />
      <Bento h={{ a: "Faster replies,", b: "same humans" }} items={[
        { t: "Drafts in your voice", d: "Learns from your last 2,000 sent replies, not a generic tone.", img: "1517048676732-d65bc937f952" },
        { t: "median first response", v: "4 min" },
        { t: "of drafts sent with no edits", v: { to: 62, s: "%" } },
        { t: "Works in your helpdesk", d: "Zendesk, Front, Gorgias, Help Scout, Intercom. Five-minute setup.", img: "1606836591695-4d58a73eba1e" },
        { t: "languages drafted", v: { to: 31 } },
      ]} />
      <Guardrails />
      <Steps id="process" h={{ a: "Set up before", b: "your coffee cools" }} items={[["2 min", "Connect your helpdesk", "OAuth into Zendesk, Front or Gorgias. Read-only until you say so."], ["3 min", "Add your policies", "Paste your refund and shipping pages, or link the help centre."], ["Overnight", "It reads your history", "Your last 2,000 replies, to learn tone and common answers."], ["Morning", "Drafts appear", "On every new ticket. Approve, edit, or write it yourself."]]} />
      <Plans h={{ a: "Pay for", b: "drafts, not seats", sub: "Your whole team can use it. We charge for the drafts you actually send." }} items={[
        { n: "Starter", p: "$0", per: "first 200 drafts", d: "Try it on real tickets.", f: ["One helpdesk", "All guardrails", "Email support"], cta: "Start free" },
        { n: "Team", p: "$0.20", per: "/ sent draft", d: "What most teams pay: about $180 a month.", f: ["Unlimited agents", "Order data from Shopify & Stripe", "31 languages", "Slack support"], hot: true, cta: "Start a 14-day trial" },
        { n: "Volume", p: "Custom", per: "", d: "Over 20,000 tickets a month.", f: ["SSO and audit log", "Custom data retention", "A named engineer"], cta: "Talk to us" },
      ]} />
      <Story h={{ a: "Why we won't", b: "build auto-send", sub: "We ran support teams for eight years. The worst moment is a bot confidently promising something you can't deliver. So ReplyFlow drafts — and people decide." }} img="1573164574572-cb89e39749b4" points={[["Built by support leads", "Founders ran CX at two Shopify brands."], ["Audited quarterly", "Independent review of every guardrail."], ["SOC 2 Type II", "Report available under NDA."]]} />
      <Reviews h={{ a: "Support leads", b: "on ReplyFlow" }} items={[
        ["First response went from 3 hours to 6 minutes. Same team of four.", "Hana M.", "Head of CX, Fernway"],
        ["The confidence score is the feature. My team trusts it because it admits doubt.", "Leo R.", "Support lead, Loop Bikes"],
        ["It flagged the angry ones for us. Exactly the ones that need a human.", "Asha K.", "Pantry Co."],
        ["$0.20 a sent reply. Cheapest hire we've made.", "Dan W.", "Founder, Northpaw"],
      ]} />
      <Faq h={{ a: "Things support", b: "leads ask" }} items={[
        ["Can it send replies automatically?", "No. There is no auto-send on any plan. A person always presses send."],
        ["Is our customer data used for training?", "Never. Your data is used only to draft your replies and is deleted 30 days after you leave."],
        ["Which helpdesks does it work with?", "Zendesk, Front, Gorgias, Help Scout and Intercom. Freshdesk is in beta."],
        ["What if a draft is wrong?", "Edit it before sending. Your edits teach it, and you only pay for drafts you send."],
      ]} />
      <Contact title={["Try it on", "your inbox"]} places={[["Company", "ReplyFlow Inc.\nBrooklyn, NY"], ["Security", "SOC 2 Type II\nsecurity@replyflow.ai"]]} fields={[["Work email", "email"]]} select={["Zendesk", "Front", "Gorgias", "Help Scout", "Intercom"]} button="Start free — 200 drafts" done="Check your inbox to connect your helpdesk." legal="ReplyFlow Inc. © 2026" socials={["X", "in", "GH"]} />
    </Pro>
  );
}
