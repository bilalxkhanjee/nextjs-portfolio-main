"use client";
import { useState } from "react";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";

// Coded from the "Crystal Fairbain" Figma design (Surrender — The Art of Letting Go and Letting God).
// Photos, neon script lockups, SURRENDER watermarks, tan title tags and icons are the design itself
// captured with body text hidden; paragraphs, nav, buttons, cards and both forms are live code.
const A = (f) => `/live/crystal-fairbairn/${f}`;
const NAVY = "#0b2e4a";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const CSS = `
.cf{--gc:#fff;--u:calc(min(100vw,1920px)/1920);font-family:Poppins,system-ui,sans-serif;color:#252525;background:#fffbf7;overflow-x:hidden}
.cf .sec{position:relative}
.cf .layer{padding:24px 20px 36px}
.cf .ab{display:block}.cf .ab+.ab{margin-top:14px}
.cf .go{position:relative;display:inline-block;font-family:Helvetica,Arial,sans-serif;font-size:${fs(20, 14)};white-space:nowrap}
.cf .fld{width:100%;background:transparent;outline:none;font-size:${fs(18, 14)};color:#222}
.cf .fld::placeholder{color:#383838}
@media(min-width:1024px){
  .cf .layer{position:absolute;inset:0;padding:0}
  .cf .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .cf .ab.c{left:0;right:0;text-align:center}
  .cf .go::before{content:"";position:absolute;inset:-14px -10px -14px -78px}
  .cf .mob{display:none!important}
  .cf .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding-left:${u(31)};border:0}
  .cf textarea.fld{padding-top:${u(14)}}
}
@media(max-width:1023px){
  .cf .ab.c{text-align:center}.cf .dsk{display:none!important}
  .cf .go{border:1px solid currentColor;border-radius:999px;padding:9px 22px}
  .cf .fld{border:1px solid #d7cfc6;border-radius:8px;padding:12px 14px;margin-top:10px;display:block}
  .cf{--gc:#0b2e4a}
  .cf .rv *{color:#111!important}
  .cf .onDark{background:${NAVY};color:#fff;border-radius:16px;padding:20px}
}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Go = ({ x, y, href, label, color = "#fff" }) => <a href={href} className="ab go" style={{ ...pos(x, y), color }}>{label}</a>;
const LOREM = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";
const CARD = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,";
const QUOTE = "“ Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to Lorem Ipsum is simply dummy text of the “";
const NAV = [["Home", "#top", 734], ["About the Author", "#author", 844], ["About the Book", "#book", 1064], ["Workshops", "#workshops", 1266], ["Testimonials", "#reviews", 1427], ["Contact", "#contact", 1603]];
const p20 = { fontSize: fs(20, 15), lineHeight: 1.75 };

export default function CrystalFairbairn() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const [mail, setMail] = useState("");
  const [sub, setSub] = useState(false);
  return (
    <div className="cf" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3 text-white" style={{ background: NAVY }}>
        <a href="#top" style={{ fontFamily: "cursive", fontSize: 22 }}>Crystal Sandoval</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full border border-white/50 px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-2xl p-5 shadow-lg" style={{ background: NAVY }}>{NAV.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Surrender — a couple on a wooden bridge at dusk">
        <h1 className="sr-only">Surrender: The Art of Letting Go and Letting God</h1>
        <a href="#top" aria-label="Crystal Sandoval home" className="ab dsk" style={{ ...pos(225, 45), width: u(250), height: u(60) }} />
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk text-white hover:text-[#e4c7aa]" style={{ ...pos(x, 55), fontSize: fs(20, 13) }}>{l}</a>)}
        <div className="ab flex justify-center gap-3 lg:contents">
          <Go x={859} y={620} href="#author" label="Read More" />
          <Go x={1077} y={620} href="#book" label="Buy Now" />
        </div>
      </Sec>

      <Sec id="author" img="s-about.jpg" alt="Crystal speaking on stage">
        <div className="ab" style={{ ...pos(161, 249, 460), ...p20, lineHeight: 1.75 }}>
          <p>Crystal Fairbairn is a motivational speaker, author and entrepreneur dedicated to helping others embrace the transformative power of surrender. As the author of “Surrender: The Art of Letting Go and Letting God”, Crystal shares her personal journey of surrendering with resilience, faith, and profound transformation through hardship.</p>
          <p style={{ marginTop: u(18) }}>Crystal lives in New York City, Crystal’s story is one of courage and trust. She launched her successful carpet cleaning business, Crystal Clean, inspired by a dream and guided by a deep spiritual calling. In a bold act of faith, she sold her home in Colorado and moved to NYC on a one-way ticket — a leap she credits to surrendering control and trusting the universe’s plan.</p>
        </div>
        <div className="ab" style={{ ...pos(1300, 249, 460), ...p20 }}>
          <p>Her experience includes personal loss, and the vulnerability of entrepreneurship. Through it all, Crystal emphasizes that true surrender is not about giving up but about flowing with life’s rhythms while actively participating in growth, healing and our life’s purpose.</p>
          <p style={{ marginTop: u(18) }}>Crystal’s voice blends wisdom, authenticity, and warmth, empowering her audiences — especially women in business — to face life’s uncertainties with grace, strength, and hope. She incorporates practical tools and techniques in her coaching and speaking, such as the “3-Breath Reset,” to help individuals reconnect with their inner power and divine guidance.</p>
        </div>
        <Go x={1397} y={907} href="#book" label="Read More" color={NAVY} />
      </Sec>

      <Sec id="book" img="s-book.jpg" alt="Surrender book cover">
        <p className="ab c onDark lg:px-[calc(285*var(--u))]" style={{ ...pos(0, 387), ...p20, lineHeight: 1.6, color: "#fff" }}>{LOREM}</p>
        <div className="ab flex justify-center gap-3 lg:contents">
          <Go x={859} y={475} href="#author" label="Read More" color="var(--gc)" />
          <Go x={1077} y={475} href="#contact" label="Buy Now" color="var(--gc)" />
        </div>
      </Sec>

      <Sec id="mission" img="s-mission.jpg" alt="Family playing in a meadow">
        <div className="ab c lg:px-[calc(203*var(--u))]" style={{ ...pos(0, 236), fontSize: fs(23, 15), lineHeight: 1.6, color: "#222" }}>
          <p>JustSurrender.org Educates, empowers, and advocates for healing and resurrection through the 9-Step SURRENDER Program. Surrendering is the key to your healing.</p>
          <p style={{ marginTop: u(36) }}>We guide survivors of narcissistic abuse through the transformative power of surrender, faith-based principles, and the 9 steps to reclaim their lives and break destructive patterns.</p>
        </div>
        {[[663, 464, "Insight-led creativity"], [663, 528, "Scalable impact"], [984, 464, "Audience-centric thinking"], [984, 528, "Strategy meets storytelling"]].map(([x, y, t]) => (
          <p key={t} className="ab" style={{ ...pos(x, y), fontSize: fs(24, 15), color: "#222" }}><span className="mob">• </span>{t}</p>
        ))}
      </Sec>

      <Sec id="workshops" img="s-work.jpg" alt="Online workshops">
        <p className="ab c onDark lg:px-[calc(286*var(--u))]" style={{ ...pos(0, 184), ...p20, lineHeight: 1.6, color: "#fff" }}>{LOREM}</p>
        {[[202, 566, 646, 802, 455, 24, 22], [720, 548, 633, 798, 482, 26, 23], [1264, 566, 646, 802, 455, 24, 22]].map(([x, ty, dy, ry, w, tf, df], i) => (
          <div key={x} className="lg:contents mt-4 block rounded-xl bg-white p-4">
            <p className="ab uppercase" style={{ ...pos(x, ty, w - 60), fontSize: fs(tf, 15), color: "#111", lineHeight: 1.2 }}>Survivors from narcissistic abuse Workshops</p>
            <p className="ab" style={{ ...pos(x, dy, w), fontSize: fs(df - 1, 14), color: "#111", lineHeight: 1.6, letterSpacing: "-.005em" }}>{CARD}</p>
            <a href="#contact" className="ab underline" style={{ ...pos(x, ry), fontSize: fs(df, 14), color: "#111" }}>Read More →</a>
          </div>
        ))}
        <div className="ab flex justify-center lg:contents"><Go x={974} y={912} href="#workshops" label="View All" color="var(--gc)" /></div>
      </Sec>

      <Sec id="videos" img="s-videos.jpg" alt="Public speaking videos">
        <a href="#videos" aria-label="Play video" className="ab dsk" style={{ ...pos(870, 420), width: u(180), height: u(130) }} />
      </Sec>

      <Sec id="seeker" img="s-seeker.jpg" alt="Crystal on stage with a microphone">
        <div className="onDark lg:contents">
          <p className="ab" style={{ ...pos(944, 303, 807), ...p20, color: "#fff" }}>Crystal’s voice blends wisdom, authenticity, and warmth, empowering her audiences — especially women in business — to face life’s uncertainties with grace, strength, and hope. She incorporates practical tools and techniques in her coaching and speaking, such as the “3-Breath Reset,” to help individuals reconnect with their inner power and divine guidance.</p>
          <p className="ab" style={{ ...pos(944, 503, 807), ...p20, color: "#fff" }}>Whether speaking on stage, teaching workshops, or through her writing, Crystal inspires others by having faith, getting comfortable in the uncomfortable, and trusting in the miraculous possibilities that surrender brings.</p>
          <p className="ab uppercase" style={{ ...pos(944, 633, 651), fontSize: fs(30, 18), fontWeight: 700, lineHeight: 1.5, color: "#fff" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          <Go x={1041} y={765} href="#contact" label="Read More" />
        </div>
      </Sec>

      <Sec id="reviews" img="s-reviews.jpg" alt="Reader testimonials">
        {[[187, "Jerome Bell", "#111"], [593, "Annette Black", "#fff"], [1000, "Devon Lane", "#111"], [1406, "Darrell Steward", "#111"]].map(([x, n, c]) => (
          <div key={n} className="rv lg:contents mt-4 block rounded-xl border border-[#0b2e4a]/40 p-4">
            {n !== "Annette Black" && <p className="ab" style={{ ...pos(x, 451, 327), fontFamily: "'Segoe UI', system-ui, sans-serif", fontSize: fs(17, 14), lineHeight: 1.5, color: "var(--rc)", "--rc": c }}>{QUOTE}</p>}
            <p className="ab font-semibold" style={{ ...pos(x + 4, 773), fontFamily: "'Segoe UI', system-ui, sans-serif", fontSize: fs(24, 16), color: "var(--rc)", "--rc": c }}>{n}</p>
          </div>
        ))}
        <div className="ab flex justify-center lg:contents"><Go x={974} y={865} href="#reviews" label="View All" color={NAVY} /></div>
      </Sec>

      <Sec id="blogs" img="s-blogs.jpg" alt="Blog posts">
        <p className="ab c onDark lg:px-[calc(286*var(--u))]" style={{ ...pos(0, 139), ...p20, lineHeight: 1.6, color: "#fff" }}>{LOREM}</p>
        {[353, 784, 1215].map((x) => (
          <a key={x} href="#blogs" className="ab block" style={pos(x, 645, 353)}>
            <p style={{ fontSize: fs(22, 16), fontWeight: 600, color: "#202020" }}>Lorem Ipsum is simply</p>
            <p className="truncate" style={{ fontSize: fs(18, 14), color: "#202020", marginTop: u(8) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          </a>
        ))}
        <div className="ab flex justify-center lg:contents"><Go x={974} y={793} href="#blogs" label="View All" color="var(--gc)" /></div>
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Portrait of Crystal">
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="lg:contents">
          {sent ? <p className="ab" style={{ ...pos(890, 320), fontSize: fs(22, 16), color: NAVY }}>Thank you — Crystal will be in touch soon.</p> : <>
            <input required className="fld" style={{ ...pos(890, 301, 425), "--h": u(63) }} placeholder="First Name" />
            <input className="fld" style={{ ...pos(1331, 301, 425), "--h": u(63) }} placeholder="Last Name" />
            <input required type="email" className="fld" style={{ ...pos(890, 397, 425), "--h": u(63) }} placeholder="Email" />
            <input className="fld" style={{ ...pos(1331, 397, 425), "--h": u(63) }} placeholder="Phone Number" />
            <textarea rows={5} className="fld resize-none" style={{ ...pos(890, 493, 866), "--h": u(188) }} placeholder="Write your Message..." />
            <button className="ab go mt-4" style={{ ...pos(988, 724), color: NAVY }}>Submit</button>
          </>}
        </form>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Footer">
        <div className="onDark lg:contents" style={{ color: "#fff" }}>
          {[[162, "Menu", 48, NAV.map(([l, h]) => [l === "Contact" ? "Contact Us" : l, h])], [403, "Useful Links", 54, [["Privacy Policy", "#"], ["Terms & Condition", "#"], ["Return Policy", "#"]]]].map(([x, t, g, ls]) => (
            <div key={t} className="ab" style={{ ...pos(x, 201), color: "#fff" }}>
              <p style={{ fontSize: fs(27, 18), fontWeight: 600 }}>{t}</p>
              <div className="grid" style={{ marginTop: u(28), rowGap: u(g - 31), fontSize: fs(21, 14) }}>{ls.map(([l, h]) => <a key={l} href={h} className="hover:text-[#e4c7aa]">{l}</a>)}</div>
            </div>
          ))}
          <div className="ab" style={{ ...pos(760, 201), color: "#fff", fontSize: fs(21, 14) }}>
            <p style={{ fontSize: fs(27, 18), fontWeight: 600 }}>Contact Info</p>
            <p style={{ marginTop: u(28) }}><b className="font-semibold">Email:</b> <a href="mailto:example@gmail.com" className="font-semibold">example@gmail.com</a></p>
            <p style={{ marginTop: u(16) }}><b className="font-semibold">Phone No:</b> <a href="tel:+12345667890">+1 234 5667890</a></p>
          </div>
          <div className="ab" style={{ ...pos(1226, 201, 530), color: "#fff" }}>
            <p style={{ fontSize: fs(27, 18), fontWeight: 600 }}>Subscribe to Newsletter</p>
            <p className="lg:max-w-[calc(341*var(--u))]" style={{ fontSize: fs(19, 14), marginTop: u(28), lineHeight: 1.5 }}>Sign up for exclusive offers, original stories, events and more.</p>
            {sub ? <p style={{ marginTop: u(50), fontWeight: 600 }}>Thanks — you’re subscribed!</p> :
              <form onSubmit={(e) => { e.preventDefault(); if (mail) setSub(true); }} className="relative" style={{ marginTop: u(36), height: u(77) }}>
                <input type="email" required value={mail} onChange={(e) => setMail(e.target.value)} placeholder="Email Address" className="h-full w-full rounded-full bg-white lg:bg-transparent text-[#222] outline-none placeholder:text-[#222]" style={{ paddingLeft: u(32), fontSize: fs(21, 14), minHeight: 44 }} />
                <button aria-label="Subscribe" className="absolute right-0 top-0 h-full rounded-full" style={{ width: u(80) }} />
              </form>}
          </div>
          <p className="ab" style={{ ...pos(162, 579), fontSize: fs(20, 14), fontWeight: 700, color: "#fff" }}>DISCLAIMER</p>
          <p className="ab" style={{ ...pos(162, 608, 1596), fontSize: fs(18, 12), lineHeight: 1.55, color: "#fff" }}>Important: JustSurrender.org is not a substitute for professional mental health treatment. Crystal is not a licensed therapist, counselor, or psychiatrist. If you are in crisis or experiencing severe mental health symptoms, please reach out to a mental health professional or crisis helpline immediately.</p>
          <p className="ab c" style={{ ...pos(0, 716), fontSize: fs(19, 12), color: "#fff" }}>© 2026 Crystal Sandoval - All Rights Reserved</p>
        </div>
      </Sec>
    </div>
  );
}
