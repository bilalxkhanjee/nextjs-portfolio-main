"use client";
import { useState } from "react";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/700.css";

// Coded from the "1920w light" (Prof. Filer) Figma design — AI personality assessment.
// The mascot, gradient headings, display-font wordmarks, colour bands, sliders and pills are the
// design itself captured with body text hidden; copy, nav, the variable rows and review slider are live.
const A = (f) => `/live/prof-filer/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const G = "#5a5a59";
const CSS = `
.pf{--nw:normal;--u:calc(min(100vw,1920px)/1920);font-family:Poppins,system-ui,sans-serif;color:#252525;background:#fff;overflow-x:hidden}
.pf .sec{position:relative}
.pf .layer{padding:24px 20px 36px}
.pf .ab{display:block}.pf .ab+.ab{margin-top:14px}
.pf .lnk{position:relative;display:inline-block;white-space:nowrap;font-weight:700;text-transform:uppercase}
@media(min-width:1024px){
  .pf .layer{position:absolute;inset:0;padding:0}
  .pf .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .pf .ab.c{left:0;right:0;text-align:center}
  .pf .lnk::before{content:"";position:absolute;inset:-18px -70px -18px -34px}
  .pf .mob{display:none!important}
  .pf{--nw:nowrap}
}
@media(max-width:1023px){
  .pf .ab.c{text-align:center}.pf .dsk{display:none!important}
  .pf .lnk{background:#d32019;color:#fff!important;border-radius:999px;padding:10px 24px}
  .pf .band{background:var(--bg);color:#fff;border-radius:14px;padding:16px}
}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Go = ({ x, y, href = "#quiz", children }) => <div className="ab c lg:contents"><a href={href} className="ab lnk text-white" style={{ ...pos(x, y), fontSize: fs(21, 13) }}>{children}</a></div>;
const NAV = [["About", "#about", 747], ["The Methodology", "#method", 859], ["The Quiz", "#quiz", 1087]];
const VARS = [
  ["Energy (E vs. I)", "Describes where you draw your energy from: the outer world of people and activity, or the inner world of reflection and ideas. Are you more (E) extroverted or (I) introverted?", "#d32019"],
  ["Information (S vs. N)", "Explains how you prefer to take in information: through concrete facts and details, or through patterns, possibilities and big-picture insights. Are you more sensing (S) or intuitive (N)?", "#2e4f6b"],
  ["Decision-Making (T vs. F)", "Shows how you make choices: guided by logic and objective principles, or by empathy and personal values. Are you more thinking (T) or feeling (F)?", "#f9c49c"],
  ["Approach (J vs. P)", "Reveals how you like to live and organize your life: structured and planned, or flexible and spontaneous. Are you more judging (J) or perceiving (P)?", "#4f85ad"],
];
const STATS = [["66%", "Extraverted", "#e68e8a"], ["53%", "Intuitive", "#6cc27a"], ["75%", "Feeling", "#3ec9a0"], ["82%", "Judging", "#f0a688"], ["37%", "Turbulent", "#8d8d8d"]];
const REVIEWS = [["Colin B. (Florida, USA)", "“This assessment has given me a much better sense of self-awareness; how to succeed and who to collab with so I can do that.”"], ["Amara K. (London, UK)", "“Ten questions and I learned more about how I work than from any 80-question test I’ve taken.”"], ["Lena S. (Berlin, DE)", "“Spot on. My report finally explained why some team setups drain me and others energise me.”"]];
const body = { fontSize: fs(20, 15), lineHeight: 1.5, color: G };

export default function ProfFiler() {
  const [menu, setMenu] = useState(false);
  const [r, setR] = useState(0);
  return (
    <div className="pf" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-[#4f85ad] px-5 py-3 text-white">
        <a href="#top" className="font-bold tracking-widest">PROF. FILER</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full border border-white px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-2xl bg-[#4f85ad] p-5">{[...NAV, ["Log In", "#top"], ["Take Quiz", "#quiz"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Meet Prof. Filer — cartoon professor with a clipboard">
        <h1 className="sr-only">Meet Prof. Filer</h1>
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk text-white hover:opacity-80" style={{ ...pos(x, 38), fontSize: fs(20, 13), fontWeight: 500 }}>{l}</a>)}
        <a href="#top" className="ab dsk text-white" style={{ ...pos(1476, 39), fontSize: fs(20, 13), fontWeight: 500 }}>Log In</a>
        <a href="#quiz" className="ab dsk text-white font-bold" style={{ ...pos(1612, 48), fontSize: fs(20, 13) }}>Take Quiz</a>
        <p className="ab text-[#4f85ad] lg:text-white" style={{ ...pos(160, 333, 976), fontSize: fs(59, 26), fontWeight: 700, lineHeight: 1.1, letterSpacing: "-.02em", whiteSpace: "var(--nw)" }}>Your personality, decoded by AI.</p>
        <p className="ab text-[#333] lg:text-white" style={{ ...pos(160, 406, 1008), fontSize: fs(20, 15), fontWeight: 500, lineHeight: 1.5, letterSpacing: "-.01em" }}>Prof. Filer brings personality discovery into the age of artificial intelligence. Using a completely AI-driven process, it evaluates how you think, decide and connect. And then translates that into one of 16 distinctive personality profiles. Each profile sits within an intuitive four-quadrant grid, showing how your 1. energy, 2. processing, 3. decision-making, and 4. approach shape the way you work and relate to others</p>
        <Go x={192} y={601}>Take Quiz</Go>
      </Sec>

      <Sec id="about" img="s-intro.jpg" alt="Who is the who in you?">
        <p className="ab" style={{ ...pos(202, 312, 688), ...body }}>Prof. Filer is an expert at assessing personalities and making recommendations for successfully optimising each person’s unique traits and abilities. And he does this in a way that only AI can: no mess, no fuss.</p>
        {[[1039, 163, "Good-Bye Questionnaires!", "Forget the endless 80-question tests. Prof. Filer’s quick-fire 10-3-3 format keeps things simple: answer ten smart questions, upload three short documents, and three everyday emails — that’s it. (These are encrypted and Cloud-processed, and are never stored anywhere)."], [211, 640, "Your Profile", "You’ll instantly receive a free personality snapshot (and a customised report exploring your natural strengths, challenges and growth zones can be unlocked for a small fee thereafter if you’re curious to know more)."], [1039, 625, "The Methodology", "Built on a framework inspired by the well-known four-letter personality system originally introduced by Myers and Briggs, Prof. Filer delivers clarity and simplicity — reimagined with the precision, speed and insight only AI can provide (and without the long, boring questionnaires)."]].map(([x, y, t, d]) => (
          <div key={t} className="ab rounded-2xl bg-[#e1e4e8] p-5 lg:bg-transparent lg:p-0" style={pos(x, y, 671)}>
            <p style={{ fontSize: fs(45, 24), fontWeight: 700, lineHeight: 1.2 }}>{t}</p>
            <p style={{ ...body, fontWeight: 500, marginTop: u(22) }}>{d}</p>
          </div>
        ))}
        <Go x={847} y={1011} href="#method">Find out more</Go>
      </Sec>

      <Sec id="variables" img="s-vars.jpg" alt="Personality assessment variables">
        <p className="ab" style={{ ...pos(1164, 75, 597), ...body, fontSize: fs(20, 14) }}>Built on a framework inspired by the well-known four-letter personality system originally introduced by Myers and Briggs, Prof. Filer delivers clarity and simplicity — reimagined with the precision, speed and insight only AI can provide (and without the long, boring questionnaires).</p>
        {VARS.map(([t, d, c], i) => (
          <div key={t} className="lg:contents band mt-3 block" style={{ "--bg": c }}>
            <p className="ab" style={{ ...pos(372, [370, 587, 806, 1025][i], 567), fontSize: fs(42, 20), fontWeight: 700, color: "#fff" }}>{t}</p>
            <p className="ab" style={{ ...pos(1031, [351, 567, 786, 1005][i], 638), fontSize: fs(20, 14), fontWeight: i ? 400 : 500, lineHeight: 1.5, color: "#fff" }}>{d}</p>
          </div>
        ))}
        <Go x={848} y={1245} href="#method">Find out more</Go>
      </Sec>

      <Sec id="method" img="s-method.jpg" alt="Sample Prof. Filer personality profile">
        <div className="ab c lg:px-[calc(160*var(--u))]" style={{ ...pos(0, 174), ...body, fontSize: fs(20, 14) }}>
          <p>The Prof. Filer assessment uses a refined interpretation of the Myers-Briggs (MBTI) type framework. It is designed to explore how people gain energy, process information, make decisions, and approach the world.</p>
          <p style={{ marginTop: u(30) }}>It keeps the clarity and accessibility of the familiar four-letter format while re-imagining it through AI to deliver faster, more intuitive and personalized insights. Once this is plotted, it gives strong insights into how decisions are made, relationships are formed (and maintained) and how one operates in the workplace.</p>
          <p style={{ marginTop: u(30) }}>The original MBTI framework, that inspired Prof. Filer, maps personality across four key axes — Energy (Extraversion–Introversion (E or I)), Information (Sensing–Intuition (S or N)), Decision-Making (Thinking–Feeling (T or F)), and Approach (Judging–Perceiving (J or P)) — revealing how individuals naturally interact with the world. This sorts personalities into 16 different character types.</p>
        </div>
        {STATS.map(([p, w, c], i) => (
          <div key={w} className="lg:contents dsk">
            <p className="ab text-center" style={{ ...pos(351, 536 + i * 153, 814), fontSize: fs(24, 14), fontWeight: 500 }}><span style={{ color: c }}>{p}</span> {w}</p>
            <p className="ab" style={{ ...pos(376, 622 + i * 153), fontSize: fs(18, 11), fontWeight: 500 }}>Extraverted</p>
            <p className="ab" style={{ ...pos(1038, 622 + i * 153), fontSize: fs(18, 11), fontWeight: 500 }}>Introverted</p>
          </div>
        ))}
        <p className="ab text-center" style={{ ...pos(1217, 619, 337), fontSize: fs(32, 20), fontWeight: 500 }}><span style={{ color: "#3ec9a0" }}>62.6%</span> Feeling</p>
        <p className="ab text-center" style={{ ...pos(1195, 1059, 381), fontSize: fs(20, 15), fontWeight: 500, lineHeight: 1.5 }}>You likely value emotional expression and sensitivity, prioritizing empathy, social harmony, and cooperation.</p>
        <Go x={882} y={1377} href="#reviews">View All</Go>
      </Sec>

      <Sec id="reviews" img="s-reviews.jpg" alt="User reviews">
        <button aria-label="Previous review" onClick={() => setR((r + 2) % 3)} className="ab dsk rounded-full" style={{ ...pos(294, 390), width: u(60), height: u(60) }} />
        <button aria-label="Next review" onClick={() => setR((r + 1) % 3)} className="ab dsk rounded-full" style={{ ...pos(1556, 390), width: u(60), height: u(60) }} />
        <div className="ab c lg:px-[calc(472*var(--u))]" style={pos(0, 705)}>
          <p style={{ fontSize: fs(24, 16), fontWeight: 700, color: "#2b2b2b" }}>{REVIEWS[r][0]}</p>
          <p className="italic" style={{ fontSize: fs(24, 15), lineHeight: 1.6, marginTop: u(32) }}>{REVIEWS[r][1]}</p>
          <div className="mob mt-3 flex justify-center gap-3"><button onClick={() => setR((r + 2) % 3)} className="h-9 w-9 rounded-full bg-black text-white">‹</button><button onClick={() => setR((r + 1) % 3)} className="h-9 w-9 rounded-full bg-black text-white">›</button></div>
        </div>
      </Sec>

      <Sec id="quiz" img="s-cta.jpg" alt="Prof. Filer ran the numbers — you're fascinating">
        <p className="ab c text-[#333] lg:text-white lg:px-[calc(449*var(--u))]" style={{ ...pos(0, 283), fontSize: fs(20, 15), fontWeight: 500, lineHeight: 1.5 }}>Prof. Filer’s quick-fire 10-3-3 format keeps things simple: answer 10 smart questions, upload three short documents, and three everyday emails — that’s it. (These are encrypted and Cloud-processed, and are never stored anywhere).</p>
        <Go x={875} y={417} href="#top">Take Quiz</Go>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Footer">
        <div className="lg:contents grid gap-5 rounded-2xl bg-[#4f85ad] p-5 text-white">
          <p className="ab c text-white lg:px-[calc(160*var(--u))]" style={{ ...pos(0, 213), fontSize: fs(18, 12), lineHeight: 1.5 }}>Prof. Filer an independent AI-based personality assessment tool and is not affiliated with or endorsed by the Myers-Briggs Type Indicator® instrument or The Myers-Briggs Company. Prof. Filer provides insights for informational purposes only and makes no warranties, express or implied. By using this site, you agree to hold the site owners and distributors harmless from any loss or liability arising from its use. Prof. Filer is a mark of PPP Partners, Delaware.</p>
          <a href="#" className="ab text-white" style={{ ...pos(926, 336), fontSize: fs(20, 14), fontWeight: 500 }}>Instagram</a>
          {[[160, "Quick Links", 40, [["About", "#about"], ["The Methodology", "#method"], ["Personality Assessment", "#variables"]]], [533, "Legal Links", 41, [["Privacy Policy", "#"], ["Cookie Policy", "#"], ["Disclaimer", "#"], ["Copyright", "#"]]]].map(([x, t, g, ls]) => (
            <div key={t} className="ab text-white" style={pos(x, 443)}>
              <p style={{ fontSize: fs(24, 17) }}>{t}</p>
              <div className="grid" style={{ marginTop: u(30), rowGap: u(g - 30), fontSize: fs(20, 14) }}>{ls.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</div>
            </div>
          ))}
          <div className="ab text-white" style={pos(802, 443)}>
            <p style={{ fontSize: fs(24, 17) }}>Contacts</p>
            <a href="mailto:hello@prof-filer.com" className="block" style={{ fontSize: fs(20, 14), marginTop: u(30), paddingLeft: u(40) }}>hello@prof-filer.com</a>
          </div>
          <p className="ab text-white" style={{ ...pos(1275, 443, 471), fontSize: fs(25, 16), lineHeight: 1.2 }}>Prof. Filer: He Ran The Numbers You’re Fascinating.</p>
          <p className="ab c text-white" style={{ ...pos(0, 706), fontSize: fs(20, 12) }}>© 2025 Prof Filer Inc. All Rights Reserved. <i>See full usage and privacy policy <a href="#" className="underline">here</a>.</i></p>
        </div>
      </Sec>
    </div>
  );
}
