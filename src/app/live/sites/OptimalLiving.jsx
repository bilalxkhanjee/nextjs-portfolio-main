"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import "@fontsource-variable/syne";
import "@fontsource-variable/dm-sans";

const u = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
const OR = "#D94B1F", OR2 = "#E8763A", INK = "#121212";
const head = { fontFamily: '"Syne Variable", sans-serif' };
const IMG = {
  hero1: "1702648156180-25d8be9c9527", hero2: "1569508926450-cd832544c4ae", hero3: "1658314755707-1fbdf7c40145", hero4: "1540778339538-067eae485e9f",
  s1: "1628717341663-0007b0ee2597", s2: "1773227055624-07b515ba87c5", s3: "1760992003987-efc5259bcfbf",
  j1: "1765896387387-0538bc9f997e", j2: "1762955911431-4c44c7c3f408", j3: "1599059813005-11265ba4b4ce", j4: "1773227055624-07b515ba87c5", j5: "1560220604-1985ebfe28b1",
  n1: "1758599668429-121d54188b9c", n2: "1593113598332-cd288d649433", n3: "1702648156180-25d8be9c9527", n4: "1628717341663-0007b0ee2597",
};
const up = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } };

function Logo({ light }) {
  return (
    <a href="#top" className="flex items-center gap-2">
      <svg viewBox="0 0 40 40" className="h-9 w-9"><path d="M20 4 4 17h5v17h9v-9h4v9h9V17h5z" fill={light ? "#fff" : INK} /><path d="M20 15a6 6 0 1 0 0 12" stroke={OR} strokeWidth="4" fill="none" /></svg>
      <span className="rounded-md px-2.5 py-1 text-[15px] font-semibold leading-none text-white" style={{ background: OR, fontFamily: "Georgia, serif" }}>Optimal<br /><span className="text-[11px] tracking-wide">Living</span></span>
    </a>
  );
}

const NAV = ["Home", "About Us", "Services", "Training", "Contact", "Career"];
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-3">
        <Logo />
        <nav className="hidden items-center gap-7 text-[15px] text-[#121212] lg:flex">{NAV.map((n) => <a key={n} href={`#${n.toLowerCase().replace(" ", "")}`} className="hover:text-[#D94B1F]">{n}</a>)}</nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-medium text-white sm:flex" style={{ background: OR }}>Log In <span className="grid h-8 w-8 place-items-center rounded-full bg-black">↗</span></a>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-black/10 lg:hidden">☰</button>
        </div>
      </div>
      {open && <nav className="grid gap-1 border-t border-black/5 bg-white px-5 py-3 lg:hidden">{NAV.map((n) => <a key={n} onClick={() => setOpen(false)} href="#services" className="rounded-lg px-3 py-2.5 text-[15px] hover:bg-orange-50">{n}</a>)}</nav>}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pb-16 pt-14">
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-[60%] -translate-x-1/2 rounded-full blur-3xl" style={{ background: "radial-gradient(#f9c7b2,transparent 70%)" }} />
      <div className="relative mx-auto max-w-[1240px] px-5 text-center">
        <motion.h1 {...up} className="mx-auto max-w-4xl text-[40px] font-medium leading-[1.05] tracking-tight text-[#121212] sm:text-6xl lg:text-[76px]" style={head}>Services Are Flexible And Person Centered</motion.h1>
        <motion.p {...up} transition={{ delay: 0.1, duration: 0.6 }} className="mx-auto mt-5 max-w-2xl text-[16px] text-[#121212]/75 sm:text-lg">We provide services to help people build their confidence and develop independence to live a full life.</motion.p>
        <motion.div {...up} transition={{ delay: 0.2, duration: 0.6 }} className="mt-7 flex flex-wrap justify-center gap-3">
          <a href="#contact" className="rounded-full bg-[#121212] px-6 py-3 text-sm font-medium text-white">Send Us an Email</a>
          <a href="#join" className="rounded-full px-6 py-3 text-sm font-medium text-white" style={{ background: OR }}>Find a Care Home</a>
        </motion.div>
      </div>
      <div className="relative mx-auto mt-12 grid max-w-[1300px] grid-cols-2 gap-3 px-4 sm:gap-4 md:grid-cols-5 md:items-end">
        <motion.div {...up} className="flex flex-col gap-3">
          <div className="rounded-[22px] p-5 text-white" style={{ background: OR }}><p className="text-4xl font-medium" style={head}>65%</p><p className="mt-2 text-[13px] leading-snug opacity-90">of the people we support have moved toward safer, more independent living.</p></div>
          <div className="flex items-center gap-3 rounded-[22px] bg-[#121212] p-5 text-white"><span className="text-2xl">💬</span><p className="text-[15px]">Let them be heard</p></div>
        </motion.div>
        <motion.div {...up} transition={{ delay: 0.05, duration: 0.6 }} className="relative h-64 overflow-hidden rounded-[22px] md:h-72"><img src={u(IMG.hero1, 600)} alt="Support worker reading with a resident" className="h-full w-full object-cover grayscale" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" /><div className="absolute inset-x-4 bottom-4 text-white"><p className="text-sm font-semibold">Every Person Matters</p><p className="mt-1 text-[12px] opacity-80">Respect, care and opportunity regardless of circumstance.</p></div></motion.div>
        <motion.div {...up} transition={{ delay: 0.1, duration: 0.6 }} className="col-span-2 rounded-[22px] bg-[#DCE3E1] p-6 text-center md:col-span-1"><p className="text-2xl font-medium leading-tight" style={head}>Join 5,000+ People Helping Others</p><p className="mt-3 text-[13px] text-black/70">Together, our community creates brighter futures every day.</p></motion.div>
        <motion.div {...up} transition={{ delay: 0.15, duration: 0.6 }} className="relative h-64 overflow-hidden rounded-[22px] md:h-72"><img src={u(IMG.hero2, 600)} alt="Hands held together" className="h-full w-full object-cover grayscale" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" /><div className="absolute inset-x-4 bottom-4 text-white"><p className="text-sm font-semibold">Every Person Matters</p><p className="mt-1 text-[12px] opacity-80">Dignity first, in every home we support.</p></div></motion.div>
        <motion.div {...up} transition={{ delay: 0.2, duration: 0.6 }} className="flex flex-col gap-3">
          <div className="h-40 overflow-hidden rounded-[22px]" style={{ background: OR2 }}><img src={u(IMG.hero3, 500)} alt="Couple holding hands" className="h-full w-full object-cover mix-blend-multiply" /></div>
          <div className="flex items-center gap-3 rounded-[22px] bg-[#121212] p-5 text-white"><span className="text-2xl">🦆</span><p className="text-[15px]">Your Support Saves Lives</p></div>
        </motion.div>
      </div>
    </section>
  );
}

const SERVICES = [
  ["Out Reach Services", "We help people facing homelessness or social isolation with guidance, emergency support and access to community resources.", IMG.s1],
  ["Residential Services", "Our team helps people with autism, Down syndrome and disabilities build everyday life skills and live more independently.", IMG.s2],
  ["Support Living Services", "Safe spaces where people receive emotional support, counselling guidance and encouragement for personal growth.", IMG.s3],
];
function Services() {
  return (
    <section id="services" className="px-3 py-10 sm:px-5">
      <div className="mx-auto max-w-[1240px] rounded-[28px] px-5 py-14 text-center text-white sm:px-10" style={{ background: `linear-gradient(160deg, ${OR}, #c9411a)` }}>
        <motion.h2 {...up} className="text-4xl font-medium sm:text-5xl" style={head}>Our Services</motion.h2>
        <p className="mx-auto mt-3 max-w-xl text-white/85">We provide services to help people build their confidence and develop independence.</p>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {SERVICES.map(([t, d, img], i) => (
            <motion.div key={t} {...up} transition={{ delay: i * 0.08, duration: 0.6 }} className="group">
              <div className="mx-auto h-44 w-44 overflow-hidden rounded-full border-4 border-white/30 transition group-hover:border-white"><img src={u(img, 400)} alt={t} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" /></div>
              <h3 className="mt-6 text-xl font-semibold" style={head}>{t}</h3>
              <p className="mx-auto mt-2 max-w-xs text-[14px] leading-relaxed text-white/85">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ribbons() {
  const row = Array.from({ length: 12 }, () => "let's help each other");
  const R = ({ bg, rot, dir }) => (
    <div className="overflow-hidden py-2.5 text-white" style={{ background: bg, transform: `rotate(${rot}deg)` }}>
      <motion.div className="flex w-max gap-8 whitespace-nowrap text-lg font-medium" animate={{ x: dir ? ["0%", "-50%"] : ["-50%", "0%"] }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }}>
        {[...row, ...row].map((t, i) => <span key={i}>{t} <span className="ml-8">✱</span></span>)}
      </motion.div>
    </div>
  );
  return <div className="relative -mx-4 my-6"><R bg={OR} rot={-1.2} dir /><R bg={OR2} rot={1} /></div>;
}

const SUPPORT = [["🏆", "We can support with goal-setting"], ["☂️", "Strategies to keep safe"], ["🚑", "Accessing health care"], ["🚌", "Using public transport"], ["🛍️", "Support with going shopping"], ["💬", "Support to maintain relationships with family and friends"], ["💼", "Opportunities to go out and about in the community"], ["🏠", "Support with the transition from home to independent living"]];
function Support() {
  const [hov, setHov] = useState(2);
  return (
    <section id="about" className="mx-auto max-w-[1000px] px-5 py-16">
      <motion.div {...up} className="text-center"><h2 className="text-4xl font-medium" style={head}>Our Support</h2><p className="mx-auto mt-3 max-w-xl text-[15px] text-black/65">Our aim is to support people to be as independent as possible, helping them make informed decisions about their own lives.</p></motion.div>
      <ul className="relative mt-10 border-t border-black/15">
        {SUPPORT.map(([ic, t], i) => (
          <li key={t} onMouseEnter={() => setHov(i)} className="relative flex cursor-default items-center gap-5 border-b border-black/15 py-5 sm:gap-8">
            <span className="w-8 text-2xl">{ic}</span>
            <span className="text-lg transition sm:text-2xl" style={{ color: hov === i ? OR : INK, ...head }}>{t}</span>
            {hov === i && <motion.img layoutId="sup" src={u(IMG.n4, 300)} alt="" className="pointer-events-none absolute right-6 top-1/2 hidden h-28 w-28 -translate-y-1/2 rotate-12 rounded-2xl object-cover shadow-xl md:block" />}
          </li>
        ))}
      </ul>
    </section>
  );
}

const JOIN = [["Medication Training", IMG.j1], ["The Family Home", IMG.j2], ["College or Other Educational Settings", IMG.j3], ["Supported Living Accommodation", IMG.j4], ["Supported Living Services", IMG.j5]];
function Join() {
  return (
    <section id="join" className="mx-auto max-w-[1300px] px-5 py-14">
      <motion.div {...up} className="text-center"><h2 className="text-4xl font-medium" style={head}>Who can join us</h2><p className="mx-auto mt-3 max-w-xl text-[15px] text-black/65">We welcome individuals and families from all walks of life who need support, care, inclusion or guidance.</p></motion.div>
      <div className="mt-10 flex snap-x gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-5 md:items-start md:overflow-visible">
        {JOIN.map(([t, img], i) => (
          <motion.a key={t} href="#contact" {...up} transition={{ delay: i * 0.06, duration: 0.6 }} className={`group relative h-72 w-56 shrink-0 snap-start overflow-hidden rounded-[22px] md:w-auto ${i % 2 ? "md:mt-16" : ""}`}>
            <img src={u(img, 500)} alt={t} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <p className="absolute inset-x-4 bottom-4 text-center text-[17px] font-medium text-white" style={head}>{t}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

const AWARDS = [["2025", "Care Provider of the Year", "Regional Social Care Awards"], ["2024", "Outstanding Supported Living", "Care Quality Review"], ["2023", "Community Impact Award", "City Volunteer Network"], ["2022", "Best Small Charity Team", "Third Sector Honours"]];
function Awards() {
  return (
    <section className="px-3 py-8 sm:px-5">
      <div className="mx-auto max-w-[1240px] rounded-[28px] px-5 py-14 text-white sm:px-10" style={{ background: OR2 }}>
        <motion.div {...up} className="text-center"><h2 className="text-4xl font-medium sm:text-5xl" style={head}>Our Awards</h2><p className="mx-auto mt-3 max-w-xl text-white/85">Recognition earned by our support workers, volunteers and the people we serve.</p></motion.div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AWARDS.map(([y, t, b], i) => (
            <motion.div key={t} {...up} transition={{ delay: i * 0.07, duration: 0.6 }} className="rounded-[20px] border border-white/30 bg-white/10 p-6 backdrop-blur">
              <p className="text-4xl">🏅</p><p className="mt-5 text-sm opacity-80">{y}</p><p className="mt-1 text-xl font-semibold" style={head}>{t}</p><p className="mt-2 text-[13px] opacity-80">{b}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const REVIEWS = [["Sarah Whitfield", "Daughter of a resident", "Mum has her confidence back. She takes the bus to the market on her own now, which we never thought we'd see again."], ["Daniel Okafor", "Service user", "My support worker helped me set goals I could actually reach. I moved into my own flat in March."], ["Priya Nair", "Social worker", "Optimal Living are the team I call when a placement needs real care, not just a bed. They listen."], ["Tom Ellery", "Volunteer", "Two afternoons a week here gives me more than I give. The training is excellent."], ["Grace Mensah", "Family member", "They treated my brother as a person first, always. The difference in him after six months is huge."], ["Luis Moreno", "Care home partner", "Clear communication, safe transitions and staff who genuinely know each resident by name."]];
function Testimonials() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-16">
      <motion.h2 {...up} className="text-center text-4xl font-medium" style={head}>Our Testimonials</motion.h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {REVIEWS.map(([n, r, t], i) => (
          <motion.figure key={n} {...up} transition={{ delay: (i % 3) * 0.07, duration: 0.6 }} className="rounded-[20px] border border-black/10 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-white" style={{ background: i % 2 ? INK : OR }}>{n.split(" ").map((x) => x[0]).join("")}</span><div><p className="text-[14px] font-semibold">{n}</p><p className="text-[12px] text-black/50">{r}</p></div><span className="ml-auto text-amber-400">★★★★★</span></div>
            <blockquote className="mt-4 text-[15px] leading-relaxed text-black/75">“{t}”</blockquote>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

const NEWS = { All: 0, News: 1, Blogs: 2, "Success Stories": 3 };
const POSTS = [["News", "New supported-living home opens in Allentown", IMG.n1], ["Blogs", "Five small routines that build independence", IMG.n2], ["Success Stories", "From shared room to own front door: Daniel's year", IMG.n3], ["News", "Volunteer training dates for spring announced", IMG.n4]];
function News() {
  const [tab, setTab] = useState("All");
  const shown = POSTS.filter((p) => tab === "All" || p[0] === tab);
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-14">
      <motion.h2 {...up} className="text-4xl font-medium" style={head}>📰 All News and Blogs</motion.h2>
      <div className="mt-6 flex gap-6 overflow-x-auto border-b border-black/10">
        {Object.keys(NEWS).map((t) => <button key={t} onClick={() => setTab(t)} className="relative shrink-0 pb-3 text-[16px]" style={{ color: tab === t ? OR : "#a4a4a4" }}>{t}{tab === t && <motion.span layoutId="tab" className="absolute inset-x-0 -bottom-px h-0.5" style={{ background: OR }} />}</button>)}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map(([c, t, img]) => (
          <motion.a key={t} layout href="#contact" className="group">
            <div className="aspect-[4/3] overflow-hidden rounded-[18px]"><img src={u(img, 600)} alt={t} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
            <p className="mt-4 text-[13px] font-semibold" style={{ color: OR }}>16 May, 2026 · {c}</p>
            <p className="mt-1 text-[17px] font-medium leading-snug group-hover:underline">{t}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 lg:grid-cols-2 lg:items-center">
      <motion.div {...up}>
        <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: OR }}>Contact</p>
        <h2 className="mt-3 text-4xl font-medium sm:text-5xl" style={head}>Find the right support, together.</h2>
        <p className="mt-4 max-w-md text-black/65">Tell us a little about who needs support. A care coordinator replies within one working day.</p>
        <div className="mt-6 overflow-hidden rounded-[22px]"><img src={u(IMG.j2, 900)} alt="Care team" className="h-56 w-full object-cover" /></div>
      </motion.div>
      <motion.form {...up} onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="rounded-[24px] bg-[#FFF3EE] p-6 sm:p-8">
        <h3 className="text-3xl font-medium" style={head}>Get In <span style={{ color: OR }}>Touch</span></h3>
        {[["Full Name", "John Doe"], ["Email", "hello@example.com"], ["Phone", "+1 234 567 890"]].map(([l, p]) => <label key={l} className="mt-4 block text-[13px] font-medium">{l}<input required placeholder={p} className="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-[15px] outline-none focus:border-[#D94B1F]" /></label>)}
        <label className="mt-4 block text-[13px] font-medium">Message<textarea rows={4} placeholder="Write your message..." className="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-[15px] outline-none focus:border-[#D94B1F]" /></label>
        <button className="mt-5 rounded-full px-8 py-3 text-sm font-semibold text-white" style={{ background: OR }}>{sent ? "Thanks — we'll be in touch ✓" : "Submit"}</button>
      </motion.form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="mx-auto max-w-[1240px] rounded-[28px] bg-[#121212] px-6 py-12 text-white sm:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div><Logo light /><p className="mt-4 max-w-xs text-[14px] text-white/65">Person-centred care, supported living and outreach that helps people live full, independent lives.</p><div className="mt-5 flex gap-2">{["f", "𝕏", "in"].map((s) => <span key={s} className="grid h-9 w-9 place-items-center rounded-full border border-white/25 text-sm">{s}</span>)}</div></div>
          <div><p className="font-semibold">Quick Links</p><ul className="mt-3 space-y-2 text-[14px] text-white/65">{["Home", "About Us", "Services", "Training", "Contact", "Career"].map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul></div>
          <div><p className="font-semibold">Resources</p><ul className="mt-3 space-y-2 text-[14px] text-white/65"><li>Privacy Policy</li><li>Terms & Conditions</li><li>Disclaimer</li></ul></div>
          <div><p className="font-semibold">Contact Info</p><ul className="mt-3 space-y-2 text-[14px] text-white/65"><li>4140 Parker Rd, Allentown, New Mexico 31134</li><li>(603) 555-0123</li><li>info@optimal-living.org</li></ul></div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-center text-[13px] text-white/50">© 2026 Optimal Living. All rights reserved. · Designed & built by Muhammad Bilal</p>
      </div>
    </footer>
  );
}

export default function OptimalLiving() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#121212]" style={{ fontFamily: '"DM Sans Variable", system-ui, sans-serif' }}>
      <Header /><Hero /><Services /><Ribbons /><Support /><Join /><Awards /><Testimonials /><News /><Contact /><Footer />
    </div>
  );
}
