"use client";
import { useState } from "react";
import "@fontsource/koulen/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

// Coded from "Frame 2147226981" in the Figma file (Jacob Blanchard, author of "In the Messes She Left
// Behind"). Photography, the book mockups, butterflies, the angel art, buttons, the ABOUT THE AUTHOR
// lockup, LEMON MILK wordmarks and signatures are the design itself captured with text hidden; nav, copy,
// headings, the testimonial slider and the contact form are live code.
const A = (f) => `/live/jacob-blanchard/${f}`;
const Y = "#f2cf5b";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const SF = { fontFamily: "-apple-system, 'SF Pro Text', Inter, sans-serif" };
const KO = { fontFamily: "Koulen, Impact, sans-serif", lineHeight: 1, textTransform: "uppercase" };
const CSS = `
.jbl{--u:calc(min(100vw,1920px)/1920);font-family:-apple-system,'SF Pro Text',Inter,sans-serif;color:#111;background:#fffeee;overflow-x:hidden}
.jbl .sec{position:relative}
.jbl .layer{padding:24px 20px 36px}
.jbl .ab{display:block}.jbl .ab+.ab{margin-top:14px}
.jbl .btn{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;border-radius:6px;padding:10px 22px;background:${Y};color:#111;margin-right:8px}
.jbl .btn.w{background:#fff}
.jbl .fld{width:100%;background:transparent;outline:none;font-size:${fs(16, 14)}}
@media(min-width:1024px){
  .jbl .layer{position:absolute;inset:0;padding:0}
  .jbl .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .jbl .btn{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0;margin:0;background:transparent!important}
  .jbl .mob{display:none!important}
  .jbl .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0 ${u(16)};border:0}
  .jbl textarea.fld{padding:${u(14)} ${u(20)};resize:none}
}
@media(max-width:1023px){
  .jbl .dsk{display:none!important}
  .jbl .grp{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.jbl .grp .btn{margin:0}
  .jbl .fld{border:1px solid #e6d9a6;border-radius:6px;padding:10px 12px;margin-top:6px;display:block;background:#fff}
  .jbl .slide{display:flex;overflow-x:auto;gap:14px;scroll-snap-type:x mandatory;margin-top:18px}
  .jbl .slide>div{flex:0 0 82%;scroll-snap-align:start;background:#fffbea;border:1px solid #f2cf5b;border-radius:12px;padding:16px}
}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children, bg }) {
  return <section id={id} className="sec" style={{ background: bg }}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Btn = ({ x, y, w = 168, h = 50, href, white, children }) => <a href={href} className={`btn ${white ? "w" : ""}`} style={{ ...pos(x, y, w, h), ...SF, fontSize: fs(18, 14) }}>{children}</a>;
const P = ({ x, y, w, s = 18, cls = "", children }) => <p className={`ab ${cls}`} style={{ ...pos(x, y, w), ...SF, fontSize: fs(s, 14), lineHeight: 1.65 }}>{children}</p>;
const H2 = ({ x, y, w, s = 100, cls = "", children }) => <h2 className={`ab ${cls}`} style={{ ...pos(x, y, w), ...KO, fontSize: fs(s, 44) }}>{children}</h2>;
const NAV = [["Home", "#top", 626], ["About The Author", "#author", 749], ["About The Books", "#book", 972], ["Testimonials", "#testimonials", 1190]];
const L1 = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.";
const L2 = "It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.";
const Q = "“ Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to Lorem Ipsum is simply dummy text of the “";
const REV = [["Jerome Bell", 903], ["Devon Lane", 1309], ["Darrell Steward", 1715]];

export default function JacobBlanchard() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="jbl" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#fffeee", borderBottom: `2px solid ${Y}` }}>
        <a href="#top" style={{ ...KO, fontSize: 24 }}>Jacob Blanchard</a>
        <button onClick={() => setMenu(!menu)} className="rounded-md px-4 py-1.5 text-sm" style={{ background: Y }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5" style={{ background: Y }}>{[...NAV, ["Contact Us", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Smiling young woman in front of a colorful mural, blue butterflies and an angel holding a broken heart">
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk hover:underline" style={{ ...pos(x, 57), ...SF, fontSize: fs(18, 12) }}>{l}</a>)}
        <Btn x={1592} y={39} href="#contact"><span className="dsk">Contact Us</span><span className="mob">Contact Us</span></Btn>
        <h1 className="ab" style={{ ...pos(160, 691, 785), ...KO, fontSize: fs(125, 48), lineHeight: 0.9 }}>In the Messes She Left Behind</h1>
        <P x={1032} y={242} w={692}>Following the death of my daughter due to an intoxicated driver in 2020, I knew that my mission was to put an end to drinking and driving. I hope that after people read her story, they will realize the negative ripple effect that these crashes have on everyone that loves and knows the person that is killed. My daughter’s death will save lives. Drunk driving is a choice made sober.</P>
        <div className="grp">
          <Btn x={1032} y={416} href="#author">Read More</Btn>
          <Btn x={1210} y={416} href="#book">Buy Now</Btn>
        </div>
      </Sec>

      <Sec id="author" img="s-about.jpg" alt="About the author: Jacob Blanchard in a dark suit">
        <P x={836} y={1297 - 1019} w={926}>{L1}</P>
        <P x={836} y={1435 - 1019} w={926}>{L2}</P>
        <P x={836} y={1513 - 1019} w={926}>{L1}</P>
        <p className="mob" style={{ fontFamily: "'Brush Script MT', cursive", fontSize: 30, marginTop: 14 }}>Jacob Blanchard</p>
        <div className="grp"><Btn x={836} y={1750 - 1019} href="#book" white>Read More</Btn></div>
      </Sec>

      <Sec id="book" img="s-book.jpg" alt="Hardcover of In the Messes She Left Behind with its back cover">
        <H2 x={902} y={2175 - 2003} w={785}>About the Book</H2>
        <P x={902} y={2290 - 2003} w={754}>{L1}</P>
        <P x={902} y={2455 - 2003} w={785}>{L2}</P>
        <P x={902} y={2560 - 2003} w={785}>{L2}</P>
        <div className="grp">
          <Btn x={902} y={2665 - 2003} href="#contact">Read More</Btn>
          <Btn x={1080} y={2665 - 2003} href="#contact">Buy Now</Btn>
        </div>
      </Sec>

      <Sec id="testimonials" img="s-testi.jpg" alt="Reader testimonial cards and blue butterflies">
        <H2 x={160} y={3017 - 2885} w={478}>Testimonials</H2>
        <P x={160} y={3132 - 2885} w={567}>Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</P>
        <div className="slide">
          {REV.map(([n, x]) => (
            <div key={n}>
              <p className="ab" style={{ ...pos(x, 3150 - 2885, 327), ...SF, fontSize: fs(16, 14), lineHeight: 1.6, letterSpacing: "-0.01em" }}>{Q}</p>
              <p className="mob" style={{ fontFamily: "'Brush Script MT', cursive", fontSize: 26, marginTop: 10 }}>{n}</p>
              <p className="ab" style={{ ...pos(x + 4, 3478 - 2885), ...SF, fontWeight: 600, fontSize: fs(24, 16) }}>{n}</p>
            </div>
          ))}
        </div>
        <button aria-label="Previous testimonial" onClick={() => document.getElementById("testimonials").scrollIntoView({ behavior: "smooth" })} className="ab dsk" style={{ ...pos(914, 3544 - 2885, 50), height: u(50) }} />
        <button aria-label="Next testimonial" onClick={() => document.getElementById("testimonials").scrollIntoView({ behavior: "smooth" })} className="ab dsk" style={{ ...pos(974, 3544 - 2885, 50), height: u(50) }} />
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="The book standing beside a copy lying flat">
        <H2 x={980} y={3862 - 3729} w={413} cls="lg:text-center">Contact Us</H2>
        <P x={980} y={3977 - 3729} w={700}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</P>
        {sent ? (
          <p className="ab" style={{ ...pos(980, 4035 - 3729, 631), ...SF, fontSize: fs(20, 15), background: Y, padding: u(20), borderRadius: 8 }}>Thank you, your message has been sent.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            {[["First Name *", 980, 4012, "text"], ["Last Name *", 1299, 4012, "text"], ["Email *", 980, 4103, "email"], ["Phone", 1299, 4103, "tel"]].map(([l, x, y, t]) => (
              <label key={l} className="block" style={{ marginTop: 10 }}>
                <span className="ab" style={{ ...pos(x, y - 3729), ...SF, fontSize: fs(16, 13) }}>{l}</span>
                <input className="fld" type={t} required={l.includes("*")} aria-label={l} style={pos(x, y + 23 - 3729, 312, 47)} />
              </label>
            ))}
            <label className="block" style={{ marginTop: 10 }}>
              <span className="ab" style={{ ...pos(980, 4194 - 3729), ...SF, fontSize: fs(16, 13) }}>Message</span>
              <textarea className="fld" rows={4} placeholder="Write your message here..." style={{ ...pos(980, 4216 - 3729, 631, 112), fontSize: fs(14, 14) }} />
            </label>
            <div className="grp"><button type="submit" className="btn" style={{ ...pos(980, 4354 - 3729, 168, 50), ...SF, fontSize: fs(18, 14), background: "#e2b73c" }}>Submit</button></div>
          </form>
        )}
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Jacob Blanchard footer over a butterfly and flower illustration" bg="#f0b545">
        <P x={160} y={4697 - 4536} w={413} s={18}>Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</P>
        <div className="grid grid-cols-2 gap-4 lg:block">
          <div>
            <h4 className="mob" style={{ ...KO, fontSize: 22 }}>Quick Links</h4>
            {[...NAV, ["Contact Us", "#contact"]].map(([l, h], i) => <a key={l} href={h} className="ab hover:underline" style={{ ...pos(774, 4681 + i * 43 - 4536), ...SF, fontSize: fs(18, 14) }}>{l}</a>)}
          </div>
          <div>
            <h4 className="mob" style={{ ...KO, fontSize: 22 }}>Useful Links</h4>
            {["Privacy Policy", "Terms & Conditions"].map((l, i) => <a key={l} href="#top" className="ab hover:underline" style={{ ...pos(1137, 4681 + i * 43 - 4536), ...SF, fontSize: fs(18, 14) }}>{l}</a>)}
          </div>
        </div>
        <h4 className="mob" style={{ ...KO, fontSize: 22, marginTop: 18 }}>Contact Info</h4>
        <p className="ab" style={{ ...pos(1500, 4681 - 4536), fontFamily: "Inter", fontSize: fs(16, 13) }}>Phone</p>
        <a href="tel:123456789" className="ab" style={{ ...pos(1500, 4713 - 4536), fontFamily: "Inter", fontWeight: 500, fontSize: fs(20, 16) }}>123-456-789</a>
        <p className="ab" style={{ ...pos(1500, 4778 - 4536), fontFamily: "Inter", fontSize: fs(16, 13) }}>Email</p>
        <a href="mailto:Jacobblan14@gmail.com" className="ab" style={{ ...pos(1500, 4812 - 4536), fontFamily: "Inter", fontWeight: 500, fontSize: fs(16, 14) }}>Jacobblan14@gmail.com</a>
        <p className="mob text-center" style={{ fontSize: 13, marginTop: 24 }}>Copyright © 2026 <b>Jacob Blanchard</b> - All Rights Reserved.</p>
      </Sec>
    </div>
  );
}
