"use client";
import { useState } from "react";
import "@fontsource/acme/400.css";

// Coded from "Slide 16:9 - 10" in the Figma file (Nachshon Yisrael, author of "Concrete Flowers").
// Book mockups, roses, illustrations, the author portrait, the ABOUT THE AUTHOR lockup, signature,
// outlined buttons and form lines are the design itself captured with text hidden; nav, copy,
// headings, the testimonial switcher, contact and subscribe forms and footer are live code.
const A = (f) => `/live/nachshon-yisrael/${f}`;
const RED = "#690311";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const HV = { fontFamily: "Helvetica, Arial, sans-serif" };
const AC = { fontFamily: "Acme, sans-serif", lineHeight: 1.2, textTransform: "capitalize" };
const CSS = `
.nyl{--wc:#fff;--u:calc(min(100vw,1920px)/1920);font-family:Helvetica,Arial,sans-serif;color:#141414;background:#fdebdd;overflow-x:hidden}
.nyl .sec{position:relative}
.nyl .layer{padding:24px 20px 36px}
.nyl .ab{display:block}.nyl .ab+.ab{margin-top:14px}
.nyl .btn{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;border:2px solid currentColor;border-radius:10px;padding:10px 22px;margin-right:8px;color:var(--bc,#fff)}
.nyl .fld{width:100%;background:transparent;outline:none}
.nyl .fld::placeholder{color:currentColor;opacity:.9}
@media(min-width:1024px){
  .nyl .layer{position:absolute;inset:0;padding:0}
  .nyl .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .nyl .ab.c{left:0;right:0;text-align:center}
  .nyl .btn{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0;margin:0;border:0}
  .nyl .mob{display:none!important}
  .nyl .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);border:0}
}
@media(max-width:1023px){
  .nyl{--wc:#141414}
  .nyl .ab.c{text-align:center}.nyl .dsk{display:none!important}
  .nyl .grp{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.nyl .grp .btn{margin:0}
  .nyl .dark{background:${RED};--wc:#fff;color:#fff;--sb:#fff}
  .nyl .fld{border-bottom:1px solid #141414;padding:8px 0;margin-bottom:8px;display:block}
}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children, cls = "" }) {
  return <section id={id} className={`sec ${cls}`}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Btn = ({ x, y, w = 200, h = 59, href, c, children }) => <a href={href} className="btn" style={{ ...pos(x, y, w, h), "--bc": c, ...HV, fontSize: fs(18, 14) }}>{children}</a>;
const P = ({ x = 0, y, w, s = 22, c = "#141414", cls = "", st, children }) => <p className={`ab ${cls}`} style={{ ...pos(x, y, w), ...HV, fontSize: fs(s, 14), lineHeight: 1.2, color: c, ...st }}>{children}</p>;
const NAV = [["Home", "#top", 686], ["About the author", "#author", 787], ["About the Book", "#book", 977]];
const PEOPLE = [
  ["Samantha Green", "\"Concrete Flowers reminded me how small acts of kindness truly matter. Nachshon Yisrael’s storytelling is heartfelt and genuine, my kids and I couldn’t put it down!\""],
  ["Marcus Lee", "\"A beautiful reminder that kindness grows anywhere. My students asked for it again and again.\""],
  ["Aisha Brooks", "\"Warm, hopeful and real. The illustrations and the message stayed with my daughter for days.\""],
  ["David Ortiz", "\"I read it with my sons at bedtime and we talked about it all week. A gift of a book.\""],
  ["Linda Morales", "\"Heartfelt storytelling that every family should share. Concrete Flowers truly blooms.\""],
  ["Jamal Carter", "\"Nachshon captures our neighborhoods with love. It made me proud and it made me smile.\""],
];

export default function NachshonYisrael() {
  const [menu, setMenu] = useState(false);
  const [t, setT] = useState(0);
  const [sent, setSent] = useState(false);
  const [sub, setSub] = useState(false);
  return (
    <div className="nyl" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3 text-white" style={{ background: RED }}>
        <a href="#top" style={{ ...AC, fontSize: 22 }}>Nachshon Yisrael</a>
        <button onClick={() => setMenu(!menu)} className="rounded-lg border border-white px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5 capitalize" style={{ background: RED }}>{[...NAV, ["Contact Us", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Concrete Flowers book cover: two boys and a red rose growing through cracked concrete" cls="dark">
        <p className="ab dsk text-white" style={{ ...pos(160, 26), ...AC, fontSize: fs(45, 20) }}>Nachshon Yisrael</p>
        {NAV.map(([l, h, x], i) => <a key={l} href={h} className="ab dsk capitalize text-white hover:underline" style={{ ...pos(x, 44), ...HV, fontWeight: i ? 400 : 700, fontSize: fs(18, 12) }}>{l}</a>)}
        <a href="#contact" className="ab dsk text-white" style={{ ...pos(1561, 24, 199), height: u(59), lineHeight: u(59), textAlign: "center", ...HV, fontSize: fs(18, 12) }}>Contact Us</a>
        <p className="ab" style={{ ...pos(160, 311), ...HV, fontSize: fs(20, 13), color: "var(--wc)" }}>WELCOME TO</p>
        <h1 className="ab" style={{ ...pos(160, 350 - 16, 900), ...AC, fontSize: fs(100, 44), color: "var(--wc)" }}>Concrete Flowers</h1>
        <p className="ab" style={{ ...pos(160, 445 - 9, 700), ...AC, fontSize: fs(50, 24), color: "var(--wc)" }}>Give people their flowers</p>
        <P x={160} y={505} w={711} s={20} c="var(--wc)">Two boys, a school journey, and kindness that blooms against all odds, Concrete Flowers shows compassion thriving in unexpected places.</P>
        <div className="grp"><Btn x={161} y={565} href="#author">Read More</Btn></div>
      </Sec>

      <Sec id="author" img="s-author.jpg" alt="About the author: Nachshon Yisrael in a navy suit">
        <P x={837} y={1286 - 936} w={920}>Nachshon Yisrael is a devoted father, husband, and brother whose life revolves around inspiring the next generation. As an educator and coach, he brings energy, passion, and dedication to every student he mentors, shaping minds while igniting curiosity and confidence. His classroom isn’t just a place of learning, it’s a space where potential is recognized and dreams are encouraged to grow.</P>
        <P x={837} y={1488 - 936} w={900} s={25} st={{ fontWeight: 700, letterSpacing: "-0.01em" }}>Passionate guide, devoted father, Nachshon sparks growth and imagination.</P>
        <div className="grp"><Btn x={836} y={1745 - 936} c={RED} href="#book">Read More</Btn></div>
      </Sec>

      <Sec id="book" img="s-book.jpg" alt="Front, spine and back cover of Concrete Flowers" cls="dark">
        <h2 className="ab c" style={{ ...pos(0, 2109 - 2009 - 10), ...AC, fontSize: fs(75, 32), color: "var(--wc)" }}>About The Book</h2>
        <P y={2186 - 2009} c="var(--wc)" cls="c lg:px-[calc(303*var(--u))]">Concrete Flowers follows two boys on a school-day adventure, showing how small acts of kindness can bloom against all odds, transforming a tough neighborhood into a place full of hope.</P>
        <div className="grp justify-center">
          <Btn x={749} y={2885 - 2009} href="#contact">Read More</Btn>
          <Btn x={974} y={2885 - 2009} href="#contact">Buy Now</Btn>
        </div>
      </Sec>

      <Sec id="testimonials" img="s-testi.jpg" alt="Six reader portraits above a quote card">
        <h2 className="ab c" style={{ ...pos(0, 3153 - 3044 - 10), ...AC, fontSize: fs(75, 32), color: "#000" }}>Client’s Testimonials</h2>
        <P y={3233 - 3044} c="#000" cls="c lg:px-[calc(438*var(--u))]">Readers are raving! Concrete Flowers touches hearts, sparks hope, and inspires kindness, proving Nachshon Yisrael’s stories leave lasting impressions on both children and adults alike.</P>
        {PEOPLE.map(([n], i) => <button key={n} aria-label={`Show ${n}'s review`} onClick={() => setT(i)} className="ab dsk rounded-full" style={{ ...pos(479 + i * 157.4, 3350 - 3044, 116), height: u(116), outline: t === i ? `3px solid ${RED}` : "none", outlineOffset: 3 }} />)}
        <button aria-label="Previous review" onClick={() => setT((t + 5) % 6)} className="ab dsk" style={{ ...pos(362, 3384 - 3044, 50), height: u(50) }} />
        <button aria-label="Next review" onClick={() => setT((t + 1) % 6)} className="ab dsk" style={{ ...pos(1450, 3384 - 3044, 50), height: u(50) }} />
        <div className="mt-4 rounded-lg p-5 text-white lg:mt-0 lg:rounded-none lg:p-0" style={{ background: "var(--qb,#690311)" }}>
          <p className="ab c lg:px-[calc(526*var(--u))]" style={{ ...pos(0, 3622 - 3044), ...HV, fontSize: fs(18, 15), lineHeight: 1.45, color: "#fff" }}>{PEOPLE[t][1]}</p>
          <p className="ab c" style={{ ...pos(0, 3770 - 3044), ...HV, fontWeight: 700, fontSize: fs(28, 18), color: "#fff" }}>{PEOPLE[t][0]}</p>
          <div className="mob mt-3 flex justify-center gap-2">{PEOPLE.map(([n], i) => <button key={n} aria-label={n} onClick={() => setT(i)} className="h-2.5 w-2.5 rounded-full" style={{ background: t === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
        </div>
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Concrete Flowers book with a rose, and a grandmother reading to children on a porch">
        <h2 className="ab c" style={{ ...pos(0, 4085 - 3955 - 10), ...AC, fontSize: fs(75, 32), color: RED }}>Contact Us</h2>
        <p className="ab uppercase" style={{ ...pos(1051, 4241 - 3955), ...HV, fontWeight: 700, fontSize: fs(31, 20) }}>Let’s connect</p>
        <P x={1051} y={4289 - 3955} w={597}>Have questions or want to share your thoughts? Reach out today, we’d love to hear from you and keep the conversation going!</P>
        {sent ? (
          <p className="ab" style={{ ...pos(1051, 4389 - 3955, 597), ...HV, fontSize: fs(20, 15), background: RED, color: "#fff", padding: u(24), borderRadius: 8 }}>Thank you — your message has been sent.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            {[["Name", 4389, "text"], ["Email Address", 4478, "email"], ["Phone No.", 4567, "tel"]].map(([l, y, ty]) => (
              <label key={l} className="block" style={{ marginTop: 12 }}>
                <span className="ab uppercase" style={{ ...pos(1051, y - 3955), ...HV, fontSize: fs(20, 13) }}>{l}</span>
                <input className="fld" type={ty} required={l !== "Phone No."} aria-label={l} style={{ ...pos(1051, y + 26 - 3955, 597, 40), ...HV, fontSize: fs(18, 15) }} />
              </label>
            ))}
            <label className="block" style={{ marginTop: 12 }}>
              <span className="ab uppercase" style={{ ...pos(1051, 4656 - 3955), ...HV, fontSize: fs(20, 13) }}>Message</span>
              <textarea className="fld" rows={3} aria-label="Message" style={{ ...pos(1051, 4682 - 3955, 597, 98), ...HV, fontSize: fs(18, 15), resize: "none" }} />
            </label>
            <div className="grp"><button type="submit" className="btn" style={{ ...pos(1041, 4819 - 3955, 609, 59), "--bc": RED, ...HV, fontSize: fs(18, 14) }}>Submit</button></div>
          </form>
        )}
        <div className="dark mt-8 rounded-2xl p-5 lg:mt-0 lg:p-0">
          <h2 className="ab c lg:px-[calc(459*var(--u))]" style={{ ...pos(0, 5129 - 3955 - 10), ...AC, fontSize: fs(66, 26), color: "var(--sc,#fff)" }}>Subscribe for inspiring stories and exciting book updates.</h2>
          {sub ? (
            <p className="ab c" style={{ ...pos(0, 5296 - 3955), ...HV, fontSize: fs(19, 15), color: "var(--sc,#fff)" }}>You’re subscribed — thank you!</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSub(true); }} className="flex gap-2 lg:block">
              <input className="fld" type="email" required placeholder="Enter your email" aria-label="Email" style={{ ...pos(688, 5281 - 3955, 420, 62), ...HV, fontSize: fs(19, 15), color: "var(--sc,#fff)" }} />
              <button type="submit" className="ab" style={{ ...pos(1112, 5285 - 3955, 144), height: u(54), ...HV, fontSize: fs(19, 14), color: "#131313", background: "var(--sb,transparent)", borderRadius: 999, padding: "0 14px" }}>Subscribe</button>
            </form>
          )}
        </div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Nachshon Yisrael footer with a red rose" cls="dark">
        <p className="ab" style={{ ...pos(191, 5668 - 5570 - 6), ...AC, fontSize: fs(45, 24), color: "#fff" }}>Nachshon Yisrael</p>
        <P x={191} y={5750 - 5570} w={414} c="#fff">Nachshon Yisrael inspires young minds as an educator, coach, and storyteller, turning everyday experiences into heartfelt lessons of kindness and growth.</P>
        <div className="grid grid-cols-2 gap-4 text-white lg:block" style={HV}>
          <div>
            <h4 className="ab" style={{ ...pos(949, 5624 - 5570), fontSize: fs(24, 18) }}>Quick Links</h4>
            {[["Home", "#top"], ["About The Author", "#author"], ["About The Book", "#book"], ["Contact Us", "#contact"]].map(([l, h], i) => <a key={l} href={h} className="ab hover:underline" style={{ ...pos(949, [5673, 5709, 5745, 5780][i] - 5570), fontSize: fs(21, 14) }}>{l}</a>)}
          </div>
          <div>
            <h4 className="ab" style={{ ...pos(1248, 5624 - 5570), fontSize: fs(24, 18) }}>Legal Links</h4>
            {["Privacy Policy", "Term & Conditions"].map((l, i) => <a key={l} href="#top" className="ab hover:underline" style={{ ...pos(1248, [5673, 5709][i] - 5570), fontSize: fs(21, 14) }}>{l}</a>)}
            <h4 className="ab" style={{ ...pos(1556, 5624 - 5570), fontSize: fs(24, 18) }}>Social Media</h4>
            {[["Facebook", 5687], ["Instagram", 5765], ["Tiktok", 5842]].map(([l, y]) => <a key={l} href="#top" className="ab hover:underline" style={{ ...pos(1634, y - 5570), fontSize: fs(21, 14) }}>{l}</a>)}
          </div>
        </div>
        <p className="ab c" style={{ ...pos(0, 5970 - 5570), ...HV, fontSize: fs(16, 12), color: "#fff", marginTop: 20 }}>Copyright © 2025 Nachshon Yisrael. All Rights Reserved.</p>
      </Sec>
    </div>
  );
}
