"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/saira-extra-condensed/400.css";
import "@fontsource/cinzel/400.css";
import "@fontsource/dancing-script/500.css";

// Coded from the "Home" (Richard Simmons — author) Figma design. Section artwork is the design
// itself, captured from the file with text and buttons hidden; text, buttons, sliders and
// forms are live code on top. Desktop follows the 1920px canvas via --u; on phones the art
// sits above the text.
const A = (f) => `/live/richard-simmons/${f}`;
const BLUE = "#1f5fd1";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const AG = { fontFamily: "'Saira Extra Condensed', 'Agency FB', sans-serif", fontWeight: 400, lineHeight: 1.05, letterSpacing: "0.04em" };
const CSS = `
.rs{--u:calc(min(100vw,1920px)/1920);font-family:Helvetica,Arial,sans-serif;color:#fff;background:#001a4a;overflow-x:hidden}
.rs .sec{position:relative}
.rs .layer{padding:26px 20px 38px}
.rs .ab{display:block}.rs .ab+.ab{margin-top:16px}
@media(min-width:1024px){
  .rs .layer{position:absolute;inset:0;padding:0}
  .rs .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .rs .ab.c{left:0;right:0;text-align:center}
}
@media(max-width:1023px){.rs .ab.c{text-align:center}.rs .mob-hide{display:none}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Btn({ children, href = "#contact", type }) {
  const T = type ? "button" : "a";
  return <T type={type} href={type ? undefined : href} className="inline-grid place-items-center rounded-[10px] uppercase tracking-wide transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(31,95,209,.55)]" style={{ background: `linear-gradient(180deg,#2c6be0,#1747a6)`, boxShadow: "inset 0 1px 0 rgba(255,255,255,.25)", height: "max(40px, calc(52 * var(--u)))", padding: "0 max(20px, calc(34 * var(--u)))", fontSize: fs(16, 12) }}>{children}</T>;
}
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const LINKS = [["Home", "#top"], ["About The Author", "#about"], ["Books", "#books"], ["Blogs", "#journey"], ["Podcast", "#podcast"], ["Contact Us", "#contact"]];

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 lg:px-[calc(161*var(--u))]" style={{ height: "max(64px, calc(118 * var(--u)))" }}>
      <a href="#top" style={{ fontFamily: "Cinzel, serif", fontSize: fs(30, 20) }}>Richard Simmons</a>
      <nav className="hidden lg:flex" style={{ gap: u(42), fontSize: fs(16, 13) }}>{LINKS.map(([l, h]) => <a key={l} href={h} className="uppercase tracking-wide transition hover:text-[#9cc0ff]">{l}</a>)}</nav>
      <div className="flex items-center gap-2"><span className="hidden sm:block"><Btn href="#contact">Subscribe</Btn></span>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-[10px] lg:hidden" style={{ background: BLUE }}>{open ? "✕" : "☰"}</button></div>
      <AnimatePresence>{open && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute inset-x-4 top-full grid gap-1 rounded-2xl bg-[#0a2a6e] p-3 shadow-2xl lg:hidden">{LINKS.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 hover:bg-white/10">{l}</a>)}</motion.div>}</AnimatePresence>
    </header>
  );
}

const REVIEWS = [["John Doe", "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley"], ["Jane Smith", "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley"], ["John Doe", "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley"]];

export default function RichardSimmons() {
  const [sent, setSent] = useState(false);
  const [vid, setVid] = useState(false);
  const inp = "w-full rounded-[10px] bg-[#f7f7f7] px-5 text-[#222] outline-none transition placeholder:text-[#979797] focus:ring-2 focus:ring-[#2c6be0] lg:bg-transparent";
  return (
    <div className="rs">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="relative">
        <Nav />
        <Sec id="top" img="s-hero.jpg" alt="Richard Simmons in front of blue mountains with glowing hands">
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="ab c" style={{ ...pos(0, 280), ...AG, fontSize: fs(150, 58) }}>Richard Simmons</motion.h1>
          <p className="ab c uppercase tracking-[0.08em]" style={{ ...pos(0, 527), fontSize: fs(25, 15) }}>From Darkness to light</p>
          <div className="ab c" style={pos(0, 600)}><p className="mx-auto leading-[1.5]" style={{ fontSize: fs(25, 15), maxWidth: "max(300px, calc(880 * var(--u)))" }}>From Prison To Enlightenment - A Journey Of Redemption And Spiritual Awakening</p></div>
          <div className="ab c" style={pos(0, 700)}><Btn href="#about">Learn More</Btn></div>
        </Sec>
      </div>
      <Sec id="about" img="s-about.jpg" alt="Hands breaking free from chains behind prison bars">
        <h2 className="ab" style={{ ...pos(194, 55), ...AG, fontSize: fs(150, 54) }}>About THE Author</h2>
        <p className="ab leading-[1.75]" style={{ ...pos(907, 283, 830), fontSize: fs(18, 14) }}>Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been The Industry&apos;s Standard Dummy Text Ever Since The 1500s, When An Unknown Printer Took A Galley Of Type And Scrambled It To Make A Type Specimen Book.</p>
        <p className="ab leading-[1.75]" style={{ ...pos(907, 460, 830), fontSize: fs(18, 14) }}>It Has Survived Not Only Five Centuries, But Also The Leap Into Electronic Typesetting, Remaining Essentially Unchanged. It Was Popularised In The 1960s With The Release Of Letraset Sheets Containing Lorem Ipsum Passages, And More Recently With Desktop Publishing Software Like Aldus PageMaker Including Versions Of Lorem Ipsum.</p>
        <p className="ab text-center" style={{ ...pos(907, 699, 820), fontSize: fs(25, 16) }}>Lorem Ipsum Is Simply Dummy Text Of The Printing</p>
        <p className="ab" style={{ ...pos(907, 870), fontFamily: "'Dancing Script', cursive", fontSize: fs(75, 40) }}>Richard Simmons</p>
        <div className="ab" style={pos(907, 1020)}><Btn href="#books">Read More</Btn></div>
      </Sec>
      <Sec id="books" img="s-books.jpg" alt="Book covers: Broken Chains, Seeking the Light, Awakening Soul">
        <h2 className="ab c" style={{ ...pos(0, 75), ...AG, fontSize: fs(120, 46) }}>Books by Richard Simmons</h2>
        <p className="ab c" style={{ ...pos(0, 229), fontSize: fs(25, 15) }}>Stories Of Redemption &amp; Hope</p>
        <div className="ab c" style={pos(0, 918)}><Btn href="#books">View All Books</Btn></div>
      </Sec>
      <Sec id="journey" img="s-journey.jpg" alt="Hands in cuffs and a meditating figure among stars">
        <h2 className="ab c" style={{ ...pos(0, 36), ...AG, fontSize: fs(120, 46) }}>My Journey</h2>
        {[[0, "Life Behind Bars", "Crime & Despair"], [960, "Finding the Light", "Path to Spiritual Awakening"]].map(([x, a, b]) => (
          <div key={a} className="mob-hide">
            <p className="ab text-center" style={{ ...pos(x, 293, 960), ...AG, fontSize: fs(55, 28) }}>{a}</p>
            <p className="ab text-center" style={{ ...pos(x, 830, 960), ...AG, fontSize: fs(45, 24) }}>{b}</p>
          </div>
        ))}
        <div className="grid grid-cols-2 gap-3 text-center lg:hidden" style={AG}><p className="text-[22px]">Life Behind Bars · Crime &amp; Despair</p><p className="text-[22px]">Finding the Light · Spiritual Awakening</p></div>
      </Sec>
      <Sec id="podcast" img="s-pod.jpg" alt="Podcast video and episode thumbnails">
        <h2 className="ab c" style={{ ...pos(0, 40), ...AG, fontSize: fs(120, 46) }}>Podcast</h2>
        <p className="ab c" style={{ ...pos(0, 220), fontSize: fs(25, 15) }}>Interviews &amp; Press Releases</p>
        <button aria-label="Play the latest episode" onClick={() => setVid(true)} className="ab mob-hide rounded-full transition hover:scale-110 hover:bg-white/10" style={{ ...pos(905, 560, 110), height: u(110) }} />
        <AnimatePresence>{vid && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setVid(false)} className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-6"><div className="max-w-lg rounded-2xl bg-[#0a2a6e] p-8 text-center"><p style={{ ...AG, fontSize: 36 }}>Episode coming soon</p><p className="mt-2 text-white/80">New interviews drop every month — subscribe to get notified.</p><button className="mt-5 rounded-lg bg-white/15 px-5 py-2">Close</button></div></motion.div>}</AnimatePresence>
      </Sec>
      <Sec img="s-light.jpg" alt="Handcuffs and a glowing meditating figure">
        <h2 className="ab c" style={{ ...pos(0, 64), ...AG, fontSize: fs(120, 46) }}>From Darkness to Light</h2>
        {[[466, "My Past", "The Struggles, The Crime, The Time Behind Bars"], [1266, "My Transformation", "Embracing Spirituality and Finding Inner Peace"]].map(([x, t, d]) => (
          <div key={t} className="ab" style={pos(x, 325, 440)}><p style={{ ...AG, fontSize: fs(50, 30) }}>{t}</p><p className="mt-3 leading-[1.4]" style={{ fontSize: fs(25, 15) }}>{d}</p></div>
        ))}
      </Sec>
      <Sec img="s-testi.jpg" alt="">
        <h2 className="ab c" style={{ ...pos(0, 40), ...AG, fontSize: fs(120, 46) }}>Testimonials</h2>
        {REVIEWS.map(([n, q], k) => (
          <div key={k} className={`ab ${k ? "mob-hide" : ""}`} style={pos([224, 879, 1534][k], 259, 380)}>
            <p className="uppercase" style={{ fontSize: fs(22, 16) }}>{n}</p>
            <p className="mt-3 leading-[1.6]" style={{ fontSize: fs(17, 14) }}>{q}</p>
            <p className="mt-3 text-right" style={{ fontSize: fs(17, 13) }}>8 Months ago</p>
          </div>
        ))}
      </Sec>
      <section id="contact" className="sec">
        <img src={A("s-contact.jpg")} alt="Handcuffs over a blue prison-bars background" className="block w-full" />
        <div className="layer">
          <h2 className="ab" style={{ ...pos(275, 92), ...AG, fontSize: fs(100, 46) }}>Contact Us</h2>
          <p className="ab leading-[1.6]" style={{ ...pos(275, 235, 700), fontSize: fs(18.4, 14) }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="ab rounded-2xl bg-white p-5 lg:bg-transparent lg:p-0" style={pos(1074, 90, 545)}>
            <p className="text-black" style={{ fontSize: fs(30, 22) }}>Get In Touch</p>
            {sent ? <p className="mt-6 text-[#1747a6]" style={{ fontSize: fs(20, 16) }}>Thank you — Richard&apos;s team will reply soon.</p> : (<div className="grid" style={{ marginTop: "max(16px, calc(30 * var(--u)))", gap: "max(10px, calc(15 * var(--u)))" }}>
              {[["Your Name", "text"], ["Your Email Address", "email"], ["Your Phone Number", "tel"]].map(([p, t]) => <input key={p} required={t !== "tel"} type={t} placeholder={p} className={inp} style={{ height: "max(46px, calc(74 * var(--u)))", fontSize: fs(18.4, 14) }} />)}
              <textarea placeholder="Message" className={`${inp} py-4`} style={{ height: "max(110px, calc(132 * var(--u)))", fontSize: fs(18.4, 14) }} />
              <div style={{ marginTop: "max(8px, calc(18 * var(--u)))" }}><Btn type="submit">Submit</Btn></div>
            </div>)}
          </form>
        </div>
      </section>
      <Sec img="s-foot.jpg" alt="">
        <p className="ab c" style={{ ...pos(0, 60), fontFamily: "Cinzel, serif", fontSize: fs(60.2, 30) }}>Richard Simmons</p>
        <div className="ab c" style={pos(0, 165)}><p className="mx-auto leading-[1.6]" style={{ fontSize: fs(16, 13), maxWidth: "max(300px, calc(840 * var(--u)))" }}>Lorem ipsum dolor sit amet, consectetur adipiscin elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua labore.Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p></div>
        <nav className="ab c flex flex-wrap justify-center" style={{ ...pos(0, 246), gap: u(42), fontSize: fs(16, 13) }}>{LINKS.map(([l, h]) => <a key={l} href={h} className="uppercase tracking-wide hover:text-[#cfe0ff]">{l}</a>)}</nav>
        <p className="ab c" style={{ ...pos(0, 310), ...AG, fontSize: fs(30, 20) }}>Follow Us On</p>
        <p className="ab c uppercase" style={{ ...pos(0, 445), fontSize: fs(16, 12) }}>Copyright © 2026 Richard Simmons - All Rights Reserved.</p>
      </Sec>
    </div>
  );
}
