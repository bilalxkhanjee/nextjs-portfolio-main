"use client";
import { useState } from "react";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/montserrat/700.css";

// Coded from "Frame 47" in the Figma file (Sharon B Wild — The Wild Reset). The display headings
// (Aeriast), script wordmark, gold buttons, book mockups, photography, icons and stone art are the design
// itself captured with copy hidden; all body copy, checklists, the FAQ answer, review, contact form,
// footer details and every button link are live code.
const A = (f) => `/live/sharon-b-wild/${f}`;
const GOLD = "#e9a23b";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const DM = { fontFamily: "'DM Sans', sans-serif" };
const SERIF = { fontFamily: "'Cormorant Garamond', 'Times New Roman', serif", fontWeight: 400, letterSpacing: ".02em" };
const CSS = `
.sbw{--u:calc(min(100vw,1920px)/1920);font-family:'DM Sans',sans-serif;color:#000;background:#f3f0ed;overflow-x:hidden}
.sbw .sec{position:relative}
.sbw .layer{padding:22px 20px 34px}
.sbw .ab{display:block}.sbw .ab+.ab{margin-top:10px}
.sbw .lk{display:inline-flex;align-items:center;justify-content:center;padding:10px 18px;margin:6px 6px 0 0;background:${GOLD};color:#111;font-family:'Times New Roman',serif;box-shadow:0 3px 6px rgba(0,0,0,.2)}
.sbw .fld{width:100%;background:transparent;outline:none;border:0}
@media(min-width:1024px){
  .sbw .layer{position:absolute;inset:0;padding:0}
  .sbw .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .sbw .ab.c{left:0;right:0;text-align:center}
  .sbw .lk{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:${u(50)};padding:0;margin:0;background:transparent;box-shadow:none;color:transparent}
  .sbw .mob{display:none!important}
  .sbw .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h)}
}
@media(max-width:1023px){
  .sbw .dsk{display:none!important}
  .sbw .ab.c{text-align:center}
  .sbw .fld{border-bottom:1px solid #555;padding:8px 0;margin-bottom:10px;display:block}
}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
// T: [x, y, w, size, text, opts]
const T = ({ base, items }) => items.map(([x, y, w, s, t, o = {}], i) => (
  <p key={i} className={`ab ${o.c ? "c" : ""}`} style={{ ...pos(x, y - base, o.c ? undefined : w), ...DM, fontSize: fs(s, 13), lineHeight: o.lh || 1.5, fontWeight: o.b ? 600 : 400, color: o.col || "#000", textAlign: o.tc ? "center" : undefined, whiteSpace: "pre-line", ...(o.c ? { paddingLeft: u(x), paddingRight: u(1920 - x - w) } : {}) }}>
    {o.chk && <span className="mob">✓ </span>}{t}
  </p>
));
const L = ({ x, y, w, base, href = "#book", children }) => <a href={href} className="lk" style={{ ...pos(x - 16, y - 15 - base, w + 32), fontSize: 15 }}>{children}</a>;
const H = ({ children }) => <h2 className="mob" style={{ ...SERIF, fontSize: 30, lineHeight: 1.15, margin: "6px 0 10px" }}>{children}</h2>;
const NAV = [["Home", "#top"], ["About The Author", "#author"], ["About The Book", "#book"], ["Testimonials", "#reviews"], ["Contact Us", "#contact"]];

export default function SharonBWild() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="sbw" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#f3f0ed", borderBottom: `2px solid ${GOLD}` }}>
        <a href="#top" style={{ fontFamily: "cursive", fontSize: 22 }}>Sharon B Wild</a>
        <button onClick={() => setMenu(!menu)} className="px-4 py-1.5 text-sm" style={{ background: GOLD }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 p-5" style={{ background: "#e3c995" }}>{NAV.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Stop Fighting Your Body. Start Understanding It. — The Wild Reset book beside a vase">
        {[["Home", "#top", 584, 48], ["About The Author", "#author", 732, 159], ["About The Book", "#book", 991, 141], ["Testimonials", "#reviews", 1232, 103]].map(([l, h, x, w]) => <a key={l} href={h} className="ab dsk" style={{ ...pos(x, 48, w), height: u(30) }} aria-label={l} />)}
        <a href="#contact" className="ab dsk" style={{ ...pos(1562, 38, 198), height: u(60) }} aria-label="Contact Us" />
        <T base={0} items={[[160, 632, 794, 20, "Your body isn’t broken. It’s overwhelmed.\nAnd once you understand why… everything starts to change."], [160, 712, 722, 20, "If you’ve tried diets, routines, or “plans” that never stick—this will show you what they missed."]]} />
        <L x={179} y={817} w={178} base={0}>Get the Book Now</L>
        <L x={405} y={817} w={290} base={0} href="#reading">Explore the Reset Experience</L>
      </Sec>

      <Sec id="why" img="s-why.jpg" alt="Why most health advice fails you">
        <T base={1176} items={[[208, 1522, 435, 17, "You’ve been told to push harder when your body needed something different"], [743, 1522, 435, 17, "You’ve followed plans that ignore how your body actually responds"], [1278, 1522, 435, 17, "You’ve blamed yourself when the system itself was flawed"]].map((r) => [...r, { tc: 1 }])} />
        <L x={825} y={1622} w={270} base={1176} href="#different">See What This Changes →</L>
      </Sec>

      <Sec id="different" img="s-diff.jpg" alt="A woman jogging on a tree-lined path">
        <T base={1716} items={[
          [1023, 2060, 542, 22, "This Isn’t Another Plan. It’s a Different Way to Think.", { b: 1 }],
          [1060, 2113, 560, 18, "Learn to read your body’s signals instead of ignoring them", { chk: 1 }],
          [1060, 2166, 560, 18, "Replace extreme routines with simple habits that actually stick", { chk: 1 }],
          [1060, 2219, 560, 18, "Build Steady progress without burnout or constant restarts", { chk: 1 }],
          [1021, 2272, 400, 18, "This is how real, lasting health begins."],
        ]} />
        <L x={1039} y={2344} w={322} base={1716}>Start Reading The Wild Reset →</L>
      </Sec>

      <Sec id="author" img="s-author.jpg" alt="Sharon B Wild, author and Executive Director at Balance for Life Florida">
        <H>Why People Trust Sharon B Wild</H>
        <T base={2569} items={[
          [754, 2798, 1006, 18, "Sharon B Wild has spent years helping people who felt stuck, frustrated, and out of options finally regain control of their health."],
          [754, 2874, 1006, 18, "As Executive Director at Balance for Life Florida, she has guided real people through real change—not theory, not trends."],
          [793, 2982, 600, 18, "Real-world experience working with individuals at every stage", { chk: 1 }],
          [793, 3030, 600, 18, "A deep understanding of how the body actually responds", { chk: 1 }],
          [793, 3078, 600, 18, "A focus on practical, sustainable change that fits real life", { chk: 1 }],
          [754, 3126, 1006, 18, "This isn’t guesswork. It’s proven through experience."],
        ]} />
        <L x={781} y={3203} w={266} base={2569} href="#about">Learn More About Sharon</L>
        <L x={1125} y={3203} w={407} base={2569} href="#reading">See Her Work at Balance for Life Florida</L>
        <a href="#book" className="ab dsk" style={{ ...pos(754, 3268, 505), height: u(26) }} aria-label="Get the Book Sharon Recommends You Start With" />
      </Sec>

      <Sec id="changes" img="s-changes.jpg" alt="A smiling woman chopping vegetables in a bright kitchen">
        <H>What Changes When You Finally Understand Your Body</H>
        <T base={3497} items={[
          [195, 3966, 520, 18, "Wake up with more energy instead of feeling drained", { chk: 1 }],
          [195, 4019, 520, 18, "Stop starting over every few weeks", { chk: 1 }],
          [195, 4072, 520, 18, "Feel clear, focused, and in control again", { chk: 1 }],
          [195, 4125, 520, 18, "Build habits that don’t fall apart under stress", { chk: 1 }],
          [195, 4178, 520, 18, "Move through your day without constant fatigue", { chk: 1 }],
          [195, 4231, 520, 18, "Feel confident in the choices you make for your health", { chk: 1 }],
          [156, 4284, 700, 18, "This is what happens when you stop fighting your body… and start working with it."],
        ]} />
        <L x={174} y={4356} w={293} base={3497}>I Want This. Show Me How →</L>
      </Sec>

      <Sec id="insight" img="s-insight.jpg" alt="Why your body needs this insight — five benefit cards">
        <T base={4593} items={[
          [191, 5088, 453, 17, "Stop repeating patterns that lead to frustration, helping your body reset naturally by removing confusion and building clarity around real health signals."],
          [733, 5082, 453, 18, "Learn why your body pushes back against strict plans, revealing how stress, mixed signals, and pressure disrupt natural balance and progress."],
          [1275, 5088, 453, 18, "Support your body’s internal systems so energy, digestion, and overall well-being improve without forcing extreme routines or unsustainable habits daily."],
          [191, 5520, 453, 18, "Create simple, repeatable habits that align with your lifestyle, making it easier to maintain progress without constantly starting over or losing motivation."],
          [733, 5520, 453, 18, "Gain clarity and confidence in your health decisions, allowing you to trust your body and respond to its needs effectively."],
        ].map(([x, y, w, s, t]) => [x, y, w, s, t, { lh: 1.4 }])} />
        <L x={1420} y={5488} w={163} base={4593} href="#reading">Learn More Info</L>
      </Sec>

      <Sec id="stuck" img="s-stuck.jpg" alt="A woman stretching on a yoga mat at home">
        <T base={5732} items={[
          [1036, 6011, 500, 22, "Why You’ve Felt Stuck (Until Now)", { b: 1 }],
          [1073, 6068, 600, 18, "You’ve been stuck in a cycle of starting and stopping.", { chk: 1 }],
          [1073, 6121, 600, 18, "Your body has been resisting strict plans — and you didn’t know why", { chk: 1 }],
          [1073, 6174, 600, 18, "You’ve been trying to force change instead of understanding it", { chk: 1 }],
          [1073, 6227, 600, 18, "You’ve been told what to do, but never why it works", { chk: 1 }],
          [1034, 6280, 600, 18, "Once you understand these patterns... everything shifts."],
        ]} />
        <L x={1042} y={6352} w={343} base={5732}>Start Breaking The Cycle Today →</L>
      </Sec>

      <Sec id="faq" img="s-faq.jpg" alt="FAQ — a woman running under cherry blossoms">
        <H>FAQ</H>
        <T base={6585} items={[
          [181, 6925, 558, 18, "Will this work if nothing else has?"],
          [181, 6978, 531, 17, "Most programs fail because they force your body into compliance. This approach teaches you how your body actually responds—so you stop working against it.", { col: "#222" }],
          [181, 7112, 558, 18, "Is this just another diet or plan?"],
          [181, 7190, 558, 18, "Do I need extreme discipline for this to work?"],
          [181, 7268, 558, 18, "Can anyone benefit from this?"],
        ]} />
        <L x={207} y={7340} w={178} base={6585}>Get the Book Now</L>
      </Sec>

      <Sec id="reviews" img="s-reviews.jpg" alt="Client reviews with a stack of white stones">
        <H>Client Reviews</H>
        <T base={7546} items={[[160, 7825, 1104, 20, "“This completely changed how I view my health. I finally understand my body and feel more energetic without forcing strict routines.”"]]} />
        <p className="ab" style={{ ...pos(964, 7933 - 7546), fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: fs(40, 20), color: "#1a1a1a" }}>~ Emily Parker</p>
      </Sec>

      <Sec id="reading" img="s-reading.jpg" alt="Reading this is step one — The Wild Reset books">
        <H>Reading This Is Step One. Living It Changes Everything</H>
        <T base={8064} items={[
          [961, 8408, 761, 17, "The book gives you understanding."],
          [961, 8448, 761, 17, "The retreat gives you the environment to apply it."],
          [961, 8488, 761, 17, "At Balance for Life Florida, this approach comes to life through a guided, immersive experience designed to help your body reset, recover, and respond."],
          [959, 8556, 761, 17, "Instead of trying to do it alone... you step into a space built for real change."],
          [1000, 8604, 600, 18, "Remove the noise and daily distractions", { chk: 1 }],
          [1000, 8644, 600, 18, "Experience guided support every step of the way", { chk: 1 }],
          [1000, 8684, 600, 18, "Allow your body to reset in the right environment", { chk: 1 }],
          [961, 8732, 761, 17, "This is where understanding turns into real results."],
        ]} />
        <L x={981} y={8804} w={306} base={8064} href="#contact">Explore The Reset Experience</L>
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Two women jogging together in a park">
        <H>Get In Touch</H>
        <T base={9027} items={[[180, 9251, 681, 17, "Have questions or want guidance? Connect with us today to explore how practical, body-smart strategies can help you restore energy, build lasting habits, and create real wellness in life."]]} />
        {sent ? (
          <p className="ab" style={{ ...pos(180, 9372 - 9027, 655), ...DM, fontSize: fs(20, 15), background: GOLD, padding: u(24) }}>Thank you — we’ll be in touch soon.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            {[["Full Name", 9372, 9421, "text"], ["Email Address", 9461, 9511, "email"], ["Phone Number", 9538, 9587, "tel"], ["Message", 9615, 9713, "text"]].map(([l, y, ly, t]) => (
              <label key={l} className="block">
                <span className="ab" style={{ ...pos(180, y - 9027), ...DM, fontSize: fs(18, 13) }}>{l}</span>
                <input className="fld" type={t} required={l !== "Phone Number"} aria-label={l} style={{ ...pos(180, y + 24 - 9027, 655, ly - y - 26), ...DM, fontSize: fs(17, 14) }} />
              </label>
            ))}
            <button type="submit" className="lk" style={{ ...pos(180, 9749 - 9027, 252), fontSize: 15 }}>Submit</button>
          </form>
        )}
      </Sec>

      <Sec id="book" img="s-book.jpg" alt="About the book: The Wild Reset by Sharon B Wild">
        <H>The Wild Reset</H>
        <T base={9885} items={[
          [974, 10308, 761, 17, "If you feel stuck, tired, or like nothing is working anymore…"],
          [974, 10348, 761, 17, "it’s not because you’ve failed."],
          [974, 10388, 761, 17, "It’s because you’ve been given the wrong approach."],
          [1013, 10496, 600, 18, "Why your body resists strict plans", { chk: 1 }],
          [1013, 10536, 600, 18, "How to work with your system instead of against it", { chk: 1 }],
          [1013, 10576, 600, 18, "What actually creates steady energy, clarity, and progress", { chk: 1 }],
          [974, 10620, 761, 17, "No extremes. No confusion. Just a clear path forward."],
        ]} />
        <L x={1000} y={10687} w={178} base={9885}>Get the Book Now</L>
        <L x={1245} y={10687} w={226} base={9885} href="#reading">Start Your Reset Today</L>
      </Sec>

      <Sec id="plan" img="s-plan.jpg" alt="You don’t need another plan">
        <H>You Don’t Need Another Plan.</H>
        <T base={10784} items={[
          [287, 10972, 1347, 20, "You Need a Different Approach.", { c: 1 }],
          [287, 11004, 1347, 16, "Start by understanding what your body has been trying to tell you.", { c: 1 }],
          [286, 11044, 1347, 16, "Then decide how far you want to take it.", { c: 1 }],
        ]} />
        <L x={734} y={11121} w={184} base={10784}>Get the Book Now</L>
        <L x={992} y={11121} w={192} base={10784} href="#reading">Explore the Retreat</L>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Sharon B Wild footer over a river of stones at sunset">
        <L x={893} y={11454} w={134} base={11230} href="#contact">Get In Touch</L>
        <div className="grid grid-cols-2 gap-4 lg:block" style={{ marginTop: 14 }}>
          <div>
            {NAV.map(([l, h], i) => <a key={l} href={h} className="ab uppercase hover:underline" style={{ ...pos(482, [11655, 11693, 11731, 11770, 11809][i] - 11230), ...DM, fontWeight: 600, fontSize: fs(18, 13) }}>{l}</a>)}
          </div>
          <div>
            <a href="tel:123456789" className="ab uppercase" style={{ ...pos(1269, 11655 - 11230), ...DM, fontWeight: 600, fontSize: fs(18, 13) }}>Phone : 123-456-789</a>
            <a href="mailto:info@gmail.com" className="ab" style={{ ...pos(1269, 11708 - 11230), ...DM, fontWeight: 600, fontSize: fs(18, 13) }}>EMAIL : info@gmail.com</a>
            <p className="ab uppercase" style={{ ...pos(1269, 11761 - 11230), ...DM, fontWeight: 600, fontSize: fs(18, 13) }}>location : usa</p>
          </div>
        </div>
        <p className="ab c" style={{ ...pos(0, 11928 - 11230), ...DM, fontSize: fs(18, 12), color: "#121212", marginTop: 16 }}>Copyright @ 2026 Sharon B Wild . all rights reserved</p>
      </Sec>
    </div>
  );
}
