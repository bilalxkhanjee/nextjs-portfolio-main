"use client";
import { useState } from "react";
import "@fontsource/sora/400.css";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/work-sans/400.css";
import "@fontsource/work-sans/600.css";

// Coded from "Evolve3" in the Figma file. The serif hero headline, the tilted service chips, photos,
// the video still, the CTA panel and footer artwork are the design captured with its live text hidden;
// navigation, buttons, quote, "What I do" copy, insight cards, CTA copy and the footer form are live code.
const A = (f) => `/live/evolve3/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const TEAL = "#3db8b6";
const CSS = `
.ev{--u:calc(min(100vw,1920px)/1920);font-family:'Sora',sans-serif;color:#111;background:#fff;overflow-x:hidden}
.ev .sec{position:relative}
.ev .layer{padding:22px 20px 32px}
.ev .ab{display:block}.ev .ab+.ab{margin-top:10px}
.ev .ws{font-family:'Work Sans',sans-serif}
.ev .cap{text-transform:capitalize}
.ev .card{background:#eef4ff;border-radius:14px;padding:16px;margin-top:14px}
.ev .btn{display:inline-block;border-radius:999px;padding:11px 22px;margin:12px 8px 0 0;background:${TEAL};color:#fff;text-align:center}
.ev .btn.w{background:#fff;color:#111;border:1px solid #ddd}
.ev .clamp{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.ev .fi{width:100%;border:1px solid #111;border-radius:8px;padding:9px 12px;background:#fff;color:#111;font:inherit;outline:none}
@media(min-width:1024px){
  .ev .layer{position:absolute;inset:0;padding:0}
  .ev .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .ev .ab.c{text-align:center}
  .ev .card,.ev .grp{display:contents}
  .ev .btn{background:transparent!important;border:0!important;padding:0;margin:0;border-radius:0}
  .ev .fi{border:0;padding:0;background:transparent;height:var(--h);border-radius:0}
  .ev .mob{display:none!important}
  .ev .nwd{white-space:nowrap}
}
@media(max-width:1023px){.ev .dsk{display:none!important}.ev .ab.c{text-align:left}.ev .blue{background:linear-gradient(135deg,#2c53a3,#3db8b6);color:#fff}}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, cls = "", children }) {
  return <section id={id} className={`sec ${cls}`}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 12, wt = 400, c, center, lh = 1.35, nw, cls = "", as: Tag = "p", children }) => (
  <Tag className={`ab ${center ? "c" : ""} ${nw ? "nwd" : ""} ${cls}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const B = ({ x, y, w, s = 20, href, white, onClick, children }) => {
  const st = { ...pos(x, y, w), fontSize: fs(s, 13), fontWeight: 700 };
  const cls = `ab nwd btn c ${white ? "w" : ""}`;
  return onClick ? <button onClick={onClick} className={cls} style={{ ...st, color: white ? "#202020" : "#fff" }}>{children}</button>
    : <a href={href} className={cls} style={{ ...st, color: white ? "#111" : "#fff" }}>{children}</a>;
};
const NAV = [["Home", "#top", 652, 56], ["What we do", "#what", 740, 113], ["Our impact", "#quote", 885, 103], ["About", "#what", 1020, 58], ["Contact", "#footer", 1110, 75], ["Criminal Activity", "#insights", 1217, 153], ["Blog", "#insights", 1402, 42]];
const WHAT = [
  "Everything I do is rooted in a forensic and justice-based lens, but it doesn’t feel like a lecture. It feels like stepping into something. A courtroom-style challenge. Training sessions and conversations that make you pause, question what you thought you knew, and look again.",
  "I work with schools, charities, community groups, small businesses and anyone open to exploring how decisions are made, how stories are shaped, and how easily we can accept something without really questioning it. Whether it’s through Battle of the Barristers, interactive workshops, or training built around your world, people don’t just sit and listen. They take part, they challenge, they change their minds, and they leave seeing things differently.",
  "Some sessions are designed to build confidence in young people. Others help teams slow down and look at situations from a different angle. Some simply create space for people to ask better questions about the world around them.",
  "No two groups are the same, and neither is the work. If there’s something you want to explore, I’ll build it with you."];
const POSTS = [
  ["AI Saved You Time. What Did You Do With It?", "We tend to assume that time saved becomes value created, but there’s nothing automatic about that. If somebody saves six hours a week using AI and those six hours are simply filled with more emails, more meetings or a higher expectation of output, the business has certainly increased its capacity. Whether it has become more innovative is another matter. It may simply have become faster."],
  ["You can’t ignore evidence just because it ruins your argument!", "We can now generate summaries of documents we might once have read ourselves, which is useful until the summary becomes a substitute for understanding. If something important has been omitted, we’d be blithely unaware."],
  ["Information is NOT evidence.", "A company can know more about its activity than ever before while still misunderstanding what’s happening within it. The most useful question is not whether it has enough information to act, but whether it has tested the story that the information appears to tell."]];
const PX = [157, 724, 1290];
const INTERESTS = ["Battle of the Barristers", "Ethics Training", "Gamification", "Charity Solutions", "Workshops"];

export default function Evolve3() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(-1);
  const [page, setPage] = useState(0);
  const [mail, setMail] = useState("");
  const [topic, setTopic] = useState("");
  const [sub, setSub] = useState(false);
  return (
    <div className="ev" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3 text-white" style={{ background: "#2c53a3" }}>
        <a href="#top" className="font-bold">Evolve3</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-black">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-2xl bg-white p-5 text-black shadow-lg">{[...NAV, ["Request A Session", "#footer"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Inspiring people to challenge the world around them — courtroom with Lady Justice statue">
        <div className="dsk">
          {NAV.map(([l, h, x, w]) => <a key={l} href={h} className="ab nwd" style={{ ...pos(x, 60, w), fontSize: fs(18, 10), color: "#fff", textAlign: "center" }}>{l}</a>)}
          <a href="#footer" className="ab nwd" style={{ ...pos(1505, 60, 194), fontSize: fs(18, 10), fontWeight: 700, color: "#111", textAlign: "center" }}>Request A Session</a>
        </div>
        <h1 className="sr-only">Inspiring people to challenge the world around them.</h1>
        <B x={221} y={714} w={192} href="#what">Explore Services</B>
        <B x={489} y={714} w={238} href="#footer" white>Book A Consultation</B>
      </Sec>

      <Sec id="quote" img="s-quote.jpg" alt="Battle of the Barristers session around a boardroom table">
        <T as="blockquote" x={1081} y={92} w={670} s={45} min={20} wt={700} lh={1.3}>‘Battle of the Barristers’ was an outstanding session—cleverly designed, thoroughly engaging, and exceptionally well led by Diane.</T>
        <B x={1140} y={536} w={127} href="#what">Learn More</B>
      </Sec>

      <Sec id="what" img="s-what.jpg" alt="Diane, founder of Evolve3">
        <T as="h2" x={131} y={96} s={73} min={30} wt={700} nw>What I do</T>
        <T x={131} y={209} w={987} s={24} min={15} wt={700} cls="ws cap" lh={1.55}>At Evolve3, I create experiences that get people curious, involved, and seeing things differently.</T>
        <div className="ab ws cap" style={{ ...pos(131, 322, 987), fontSize: fs(24, 15), lineHeight: 1.7 }}>
          {WHAT.map((p, i) => <p key={i} style={{ marginTop: i ? "1.55em" : 0 }}>{p}</p>)}
        </div>
      </Sec>

      <Sec id="video" img="s-video.jpg" alt="Welcome to Battle of the Barristers — video still of a session" />

      <Sec id="insights" img="s-ins.jpg" alt="Latest insights">
        <T as="h2" x={676} y={112} w={568} s={73} min={30} wt={700} center>Latest Insights</T>
        {POSTS.map(([t, b], i) => (
          <article key={t} className="card">
            <T as="h3" x={PX[i]} y={653} w={473} s={24} min={16} wt={700} lh={1.3}>{t}</T>
            <p className={`ab ws ${open === i ? "" : "clamp"}`} style={{ ...pos(PX[i], i === 2 ? 711 : 742, 473), fontSize: fs(20, 14), lineHeight: 1.6, background: open === i ? "#eef4ff" : undefined, zIndex: open === i ? 2 : undefined, paddingBottom: open === i ? 12 : 0 }}>{b}</p>
            <button onClick={() => setOpen(open === i ? -1 : i)} className="mob mt-2 text-sm font-semibold" style={{ color: TEAL }}>{open === i ? "Show less" : "Read more"}</button>
          </article>))}
        <div className="dsk">
          {PX.map((x, i) => <button key={x} aria-label={`Read ${POSTS[i][0]}`} onClick={() => setOpen(open === i ? -1 : i)} className="ab" style={{ ...pos(x - 15, 630, 520), height: u(220) }} />)}
        </div>
        <B x={797} y={952} w={100} s={20} white onClick={() => setPage(Math.max(0, page - 1))}>Previous</B>
        <B x={1046} y={952} w={55} s={20} onClick={() => setPage(page + 1)}>Next</B>
      </Sec>

      <Sec id="cta" img="s-cta.jpg" alt="Diane leading a session at her desk" cls="blue">
        <T as="h2" x={210} y={143} w={1000} s={60} min={26} wt={700} c="#fff" lh={1.45}>Challenge Perspectives. Create Change.</T>
        <T x={210} y={343} w={984} s={24} min={14} c="#fff" cls="ws cap" lh={1.6}>Ready to create meaningful conversations?  Explore workshops and experiences designed to challenge thinking and inspire change.</T>
        <B x={249} y={484} w={204} s={22} href="#footer" white>Contact Evolve3</B>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Evolve3 — ILM Level 3 Award in Leadership & Management" cls="blue">
        <T as="h2" x={460} y={94} w={832} s={60} min={24} wt={700} c="#fff" nw>Social Impact Experiences</T>
        <div className="grp">
          <T as="h3" x={133} y={291} s={32} min={18} c="#fff" nw>Our Services</T>
          <p className="ab ws" style={{ ...pos(133, 368, 349), fontSize: fs(21, 14), color: "#fff", lineHeight: 1.9 }}>Battle of the Barristers Ethics Training Gamification Charity Solutions Workshops</p>
        </div>
        <div className="grp">
          <T as="h3" x={536} y={291} s={32} min={18} c="#fff" nw>More From Us</T>
          <div className="ab ws" style={{ ...pos(536, 368, 349), fontSize: fs(21, 14), lineHeight: 1.9 }}>
            <a href="#what" className="block text-white">About</a><a href="#insights" className="block text-white">Blog</a>
          </div>
        </div>
        <div className="mt-5 rounded-2xl bg-white p-4 text-black lg:contents">
          <T as="h3" x={1305} y={338} w={428} s={28} min={18} wt={700} c="#111">Subscribe to our Newspaper</T>
          {sub ? <T x={1305} y={455} w={428} s={22} min={15} wt={600} c={TEAL}>Thanks — you&apos;re subscribed{topic ? ` to ${topic}` : ""}.</T> : (
            <form onSubmit={(e) => { e.preventDefault(); if (mail && topic) setSub(true); }} className="grid gap-2 lg:block">
              <label className="mob text-sm font-semibold">Email Address *</label>
              <input type="email" required value={mail} onChange={(e) => setMail(e.target.value)} placeholder="Your Email Here" className="ab fi" style={{ ...pos(1385, 452, 322, 34), fontSize: fs(20, 14) }} />
              <label className="mob text-sm font-semibold">Interested In *</label>
              <select required value={topic} onChange={(e) => setTopic(e.target.value)} className="ab fi" style={{ ...pos(1322, 570, 370, 40), fontSize: fs(20, 14), appearance: "none", color: topic ? "#111" : "#777" }}>
                <option value="">Select</option>{INTERESTS.map((o) => <option key={o}>{o}</option>)}
              </select>
              <button type="submit" className="btn mob">Subscribe</button>
            </form>)}
          <a href="#top" className="ab nwd" style={{ ...pos(1305, 659, 128), fontSize: fs(18, 12), fontWeight: 700, color: "#111", textDecoration: "underline" }}>Privacy Policy</a>
          <a href="#top" className="ab nwd" style={{ ...pos(1454, 659, 157), fontSize: fs(18, 12), fontWeight: 700, color: "#111", textDecoration: "underline" }}>Terms &amp; Services</a>
        </div>
        <T x={133} y={685} s={21} min={12} c="#fff" cls="ws">© Copyright 2026 | Evolve3 CIC | Registered Company Number: 14510627</T>
      </Sec>
    </div>
  );
}
