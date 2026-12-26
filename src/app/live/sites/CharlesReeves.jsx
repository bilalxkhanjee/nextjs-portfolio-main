"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/acme/400.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/700.css";
import "@fontsource/poppins/500.css";
import "@fontsource/dancing-script/500.css";

// Coded from the "Frame 4" Figma design (Charles N. Reeves — Reynaldo the Recycling Raccoon).
// Artwork (night sky, raccoon, book mockups, moon testimonial bubbles, form shape) is the
// design itself, captured with text hidden; text, buttons, slider and forms are live code.
const A = (f) => `/live/charles-reeves/${f}`;
const Y = "#f8df8c", NAVY = "#062337";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const AC = { fontFamily: "Acme, sans-serif", fontWeight: 400, lineHeight: 1.05 };
const SIG = { fontFamily: "'Dancing Script', cursive", fontWeight: 500 };
const CSS = `
.cr{--u:calc(min(100vw,1920px)/1920);font-family:Outfit,system-ui,sans-serif;color:#fff;background:#062337;overflow-x:hidden}
.cr .sec{position:relative}
.cr .layer{padding:24px 20px 36px}
.cr .ab{display:block}.cr .ab+.ab{margin-top:14px}
@media(min-width:1024px){
  .cr .layer{position:absolute;inset:0;padding:0}
  .cr .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .cr .ab.c{left:0;right:0;text-align:center}
}
@media(max-width:1023px){.cr .ab.c{text-align:center}.cr .dsk{display:none!important}}
.cr .pill{display:inline-grid;place-items:center;border-radius:999px;height:max(38px,calc(57*var(--u)));width:max(120px,calc(170*var(--u)));font-weight:500;font-size:max(13px,calc(16*var(--u)));transition:transform .3s,box-shadow .3s}
.cr .pill:hover{transform:translateY(-2px);box-shadow:0 10px 26px rgba(248,223,140,.35)}
@media(min-width:1024px){.cr .pill.ghost{background:transparent!important}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Pills = ({ x, y, dark2 }) => (
  <div className="ab flex gap-3" style={{ ...pos(x, y), gap: u(18) }}>
    <a href="#book" className="pill ghost" style={{ background: Y, color: NAVY }}>Read More</a>
    <a href="#contact" className="pill ghost" style={{ background: dark2 ? NAVY : "#fff", color: dark2 ? "#fff" : NAVY }}>Buy Now</a>
  </div>
);
const LINKS = [["Home", "#top"], ["About The Author", "#author"], ["About the Book", "#book"], ["Testimonials", "#reviews"], ["Merchandise corner", "#book2"]];
const REVIEWS = [["Esther Howard", 269], ["Cody Fisher", 800], ["Jane Cooper", 1331]];
const Q = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";

export default function CharlesReeves() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const [sub, setSub] = useState(false);
  const line = "w-full border-b border-[#222] bg-transparent text-[#0d0d0d] outline-none placeholder:text-[#0d0d0d]/60 focus:border-[#062337]";
  return (
    <div className="cr">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="relative">
        <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 lg:px-[calc(160*var(--u))]" style={{ height: "max(64px, calc(120 * var(--u)))" }}>
          <a href="#top" style={{ ...SIG, fontSize: fs(50, 28) }}>Charles N. Reeves</a>
          <nav className="hidden lg:flex" style={{ gap: u(38), fontFamily: "Poppins", fontWeight: 500, fontSize: fs(16, 13) }}>{LINKS.map(([l, h]) => <a key={l} href={h} className="hover:text-[#f8df8c]">{l}</a>)}</nav>
          <a href="#contact" className="pill hidden sm:inline-grid lg:!bg-transparent" style={{ background: Y, color: "#0d0d0d", fontFamily: "Poppins" }}>Contact Us</a>
          <button aria-label="Menu" onClick={() => setMenu(!menu)} className="grid h-11 w-11 place-items-center rounded-full lg:hidden" style={{ background: Y, color: NAVY }}>{menu ? "✕" : "☰"}</button>
          <AnimatePresence>{menu && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute inset-x-4 top-full grid gap-1 rounded-2xl bg-[#0b3352] p-3 shadow-2xl lg:hidden">{LINKS.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)} className="rounded-lg px-3 py-3 hover:bg-white/10">{l}</a>)}</motion.div>}</AnimatePresence>
        </header>
        <Sec id="top" img="s-hero.jpg" alt="Reynaldo the raccoon under a moonlit sky">
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="ab c uppercase" style={{ ...pos(0, 250), ...AC, color: Y }}>
            <span className="block" style={{ fontSize: fs(117.8, 46) }}>Reynaldo</span>
            <span className="block normal-case" style={{ fontSize: fs(75, 30), marginTop: u(4) }}>The</span>
            <span className="block" style={{ fontSize: fs(117.8, 40), marginTop: u(-4) }}>Recycling Raccoon:</span>
          </motion.h1>
          <p className="ab c" style={{ ...pos(0, 571), fontSize: fs(24, 16) }}>The Case of the Mixed-Up Bins</p>
          <div className="ab c" style={pos(0, 620)}><div className="inline-flex" style={{ gap: u(18) }}><a href="#book" className="pill ghost" style={{ background: Y, color: NAVY }}>Read More</a><a href="#contact" className="pill ghost" style={{ background: NAVY, color: "#fff" }}>Buy Now</a></div></div>
        </Sec>
      </div>
      <Sec id="author" img="s-about.jpg" alt="Portrait of author Charles N. Reeves">
        <h2 className="ab" style={{ ...pos(216, 82), ...AC, fontSize: fs(100, 40) }}>About THE</h2>
        <p className="ab uppercase" style={{ ...pos(576, 174), ...AC, fontSize: fs(122.4, 46), color: "#fff599" }}>aUTHOR</p>
        <p className="ab leading-[1.6]" style={{ ...pos(839, 344, 920), fontSize: fs(18, 15) }}>Charles Reeves is not a typical writer. He was born and raised in the South. A former computer engineering educator with an extensive background in science and technology. Since his youth, he developed an affinity for animals and the environment that grew stronger each year. He took that love of furry friends into adulthood by adopting a festive feline named Zoey. Due to natural causes, Zoey is no longer with us. That loss inspired him to combine all of his talents into children’s books with hopes of bringing awareness to recycling, increasing efforts to protect the environment, and spreading his love of educating to new students.</p>
        <p className="ab font-bold uppercase" style={{ ...pos(839, 555), fontSize: fs(22, 16) }}>By Notable Nimrod Creations</p>
        <p className="ab" style={{ ...pos(839, 745), ...SIG, fontSize: fs(50, 30) }}>Charles N. Reeves</p>
        <div className="ab" style={pos(839, 847)}><a href="#book" className="pill ghost" style={{ background: "#fff599", color: "#0d0d0d" }}>Read More</a></div>
      </Sec>
      <Sec id="book" img="s-book1.jpg" alt="Reynaldo the Recycling Raccoon book mockups in a night alley">
        <h2 className="ab c uppercase" style={{ ...pos(0, 6), ...AC, fontSize: fs(100, 40), color: Y }}>About the Book</h2>
        <div className="ab c" style={pos(0, 150)}><p className="mx-auto leading-[1.6]" style={{ fontSize: fs(18, 15), maxWidth: "max(300px, calc(1300 * var(--u)))" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p></div>
        <div className="ab c" style={pos(0, 950)}><div className="inline-flex" style={{ gap: u(18) }}><a href="#book" className="pill ghost" style={{ background: Y, color: NAVY }}>Read More</a><a href="#contact" className="pill ghost" style={{ background: "#fff", color: NAVY }}>Buy Now</a></div></div>
      </Sec>
      <Sec id="reviews" img="s-testi.jpg" alt="Moon-shaped testimonial bubbles">
        <h2 className="ab c uppercase" style={{ ...pos(0, 60), ...AC, fontSize: fs(100, 40) }}>Testimonials</h2>
        <div className="ab c" style={pos(0, 167)}><p className="mx-auto leading-[1.6]" style={{ fontSize: fs(18, 15), maxWidth: "max(300px, calc(1300 * var(--u)))" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p></div>
        {REVIEWS.map(([n, x], k) => (
          <div key={n} className={`ab text-center text-[#141414] ${k ? "dsk" : ""}`} style={pos(x, 470, 290)}>
            <p className="leading-[1.45] lg:text-[#141414] max-lg:text-white" style={{ fontSize: fs(14, 14) }}>{Q}</p>
            <p className="lg:text-[#141414] max-lg:text-[#f8df8c]" style={{ ...AC, fontSize: fs(23.2, 18), marginTop: u(20) }}>{n}</p>
          </div>
        ))}
      </Sec>
      <Sec id="book2" img="s-book2.jpg" alt="Reynaldo coloring book mockup">
        <h2 className="ab uppercase" style={{ ...pos(162, 171), ...AC, fontSize: fs(100, 40), color: Y }}>About the Book</h2>
        <p className="ab leading-[1.6]" style={{ ...pos(162, 296, 800), fontSize: fs(18, 15) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
        <p className="ab leading-[1.6]" style={{ ...pos(162, 448, 800), fontSize: fs(18, 15) }}>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
        <Pills x={162} y={610} />
      </Sec>
      <section id="contact" className="sec">
        <img src={A("s-contact.jpg")} alt="Reynaldo with a magnifying glass under the moon" className="block w-full" />
        <div className="layer">
          <h2 className="ab c uppercase" style={{ ...pos(0, 63), ...AC, fontSize: fs(100, 40) }}>Contact Us</h2>
          <div className="ab c" style={pos(0, 170)}><p className="mx-auto leading-[1.6]" style={{ fontSize: fs(18, 15), maxWidth: "max(300px, calc(1300 * var(--u)))" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p></div>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="ab rounded-[28px] bg-[#fff599] p-6 lg:bg-transparent lg:p-0" style={{ ...pos(1000, 440, 597), fontFamily: "Helvetica, Arial, sans-serif" }}>
            {sent ? <p className="text-[#062337] lg:pt-[calc(120*var(--u))]" style={{ ...AC, fontSize: fs(40, 26) }}>Thanks! Reynaldo will deliver your note.</p> : (<>
              {[["Name", "text"], ["Email Address", "email"], ["Phone No.", "tel"], ["Message", "text"]].map(([l, t], k) => (
                <label key={l} className="block text-[#0d0d0d]" style={{ height: k === 3 ? "max(90px, calc(130 * var(--u)))" : "max(60px, calc(89 * var(--u)))" }}>
                  <span className="uppercase" style={{ fontSize: fs(20, 13) }}>{l}</span>
                  <input required={k < 2} type={t} className={line} style={{ fontSize: fs(18, 14), height: k === 3 ? "max(52px, calc(84 * var(--u)))" : "max(28px, calc(44 * var(--u)))" }} />
                </label>
              ))}
              <div className="text-center lg:mt-[calc(26*var(--u))]"><button className="pill ghost" style={{ background: NAVY, color: "#fff599" }}>Submit</button></div>
            </>)}
          </form>
          <h3 className="ab c" style={{ ...pos(0, 1437), ...AC, fontSize: fs(65.6, 28) }}>Subscribe For Inspiring Stories And<br />Exciting Book Updates.</h3>
          <form onSubmit={(e) => { e.preventDefault(); setSub(true); }} className="ab flex items-center overflow-hidden rounded-full border border-[#f8df8c] lg:border-transparent" style={{ ...pos(661, 1585, 600), height: "max(46px, calc(64 * var(--u)))" }}>
            <input type="email" required placeholder={sub ? "You're subscribed — thank you!" : "Enter your email"} className="min-w-0 flex-1 bg-transparent px-6 text-white outline-none placeholder:text-white" style={{ fontSize: fs(19.2, 14) }} />
            <button className="h-full rounded-full px-7 font-medium lg:bg-transparent" style={{ background: Y, color: NAVY, fontSize: fs(19.2, 14), width: "max(120px, calc(142 * var(--u)))" }}>Subscribe</button>
          </form>
        </div>
      </section>
      <Sec img="s-foot.jpg" alt="Grass along the footer">
        <div className="ab" style={pos(189, 30, 420)}><p style={{ ...SIG, fontSize: fs(50, 30) }}>Charles N. Reeves</p><p className="mt-3 leading-[1.45]" style={{ fontSize: fs(22, 15) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s.</p></div>
        <div className="ab" style={pos(947, 41, 260)}><p style={{ fontSize: fs(24, 18) }}>Quick Links</p><ul className="grid" style={{ gap: u(12), marginTop: u(22), fontSize: fs(21.3, 15) }}>{LINKS.map(([l, h]) => <li key={l}><a href={h} className="hover:text-[#f8df8c]">{l}</a></li>)}<li><a href="#contact" className="hover:text-[#f8df8c]">Contact Us</a></li></ul></div>
        <div className="ab" style={pos(1249, 41, 260)}><p style={{ fontSize: fs(24, 18) }}>Legal Links</p><ul className="grid" style={{ gap: u(12), marginTop: u(22), fontSize: fs(21.3, 15) }}><li><a href="#top" className="hover:text-[#f8df8c]">Privacy Policy</a></li><li><a href="#top" className="hover:text-[#f8df8c]">Term &amp; Conditions</a></li></ul></div>
        <div className="ab" style={pos(1554, 41, 260)}><p style={{ fontSize: fs(24, 18) }}>Social Media</p><ul className="grid lg:pl-[calc(78*var(--u))]" style={{ gap: "max(14px, calc(48 * var(--u)))", marginTop: "max(14px, calc(56 * var(--u)))", fontSize: fs(21.3, 15) }}>{["Facebook", "Instagram", "Twitter"].map((s) => <li key={s}><a href="#top" className="hover:text-[#f8df8c]">{s}</a></li>)}</ul></div>
        <p className="ab c" style={{ ...pos(0, 584), fontSize: fs(16, 12) }}>Copyright © 2026 <b>Charles N. Reeves</b>. All Rights Reserved.</p>
      </Sec>
    </div>
  );
}
