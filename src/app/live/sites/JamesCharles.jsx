"use client";
import { useState } from "react";
import "@fontsource/el-messiri/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/700.css";
import "@fontsource/dancing-script/500.css";

// Coded from the "Slide 16:9 - 15" Figma design (James Charles — The Shadow of an Unseen Human).
// Artwork (stained-glass hero, portrait, book mockups, podcast photos, blog photos) is the design
// itself captured with text hidden; copy, nav, buttons, form and links are live code on top.
const A = (f) => `/live/james-charles/${f}`;
const GOLD = "#e9dca7", RUST = "#9a3a12";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const EM = { fontFamily: "'El Messiri', serif", fontWeight: 400, textTransform: "uppercase", lineHeight: 1.05 };
const CSS = `
.jc{--nw:normal;--u:calc(min(100vw,1920px)/1920);font-family:Inter,system-ui,sans-serif;color:#fff;background:#03080c;overflow-x:hidden}
.jc .sec{position:relative}
.jc .layer{padding:26px 20px 40px}
.jc .ab{display:block}.jc .ab+.ab{margin-top:14px}
@media(min-width:1024px){
  .jc .layer{position:absolute;inset:0;padding:0}
  .jc .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .jc .ab.c{left:0;right:0;text-align:center}
  .jc{--nw:nowrap}
  .jc .sbm{position:absolute;top:var(--t);left:0}
  .jc .pl{height:${u(46)};width:var(--pw)}
  .jc .pl.ar{padding-right:${u(46)}}
}
@media(max-width:1023px){
  .jc .ab.c{text-align:center}.jc .dsk{display:none!important}
  .jc .pl{height:44px;padding:0 54px 0 26px;border:1px solid rgba(255,255,255,.25);background:#05090d;position:relative}
  .jc .pl.ar::after{content:"›";position:absolute;right:6px;top:6px;width:30px;height:30px;border-radius:50%;background:${RUST};display:grid;place-items:center;font-size:18px;line-height:28px;text-align:center}
  .jc .pl.or{background:${RUST}}
}
.jc .pl{display:inline-flex;align-items:center;justify-content:center;border-radius:999px;font-size:${fs(16, 13)};transition:transform .3s,box-shadow .3s}
.jc .pl:hover{transform:translateY(-2px);box-shadow:0 10px 26px rgba(154,58,18,.45)}
.jc .fld{width:100%;background:transparent;border:0;outline:none;color:#fff;font-size:${fs(14, 14)}}
.jc .fld::placeholder{color:rgba(255,255,255,.45)}
@media(min-width:1024px){.jc .mob{display:none!important}}
@media(max-width:1023px){.jc .fld{border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:12px 14px;margin-top:6px}}
.jc a.ul{text-decoration:underline;text-underline-offset:3px;color:${GOLD}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Btn = ({ x, y, w, href = "#", label, arrow = true, orange, c }) => (
  <a href={href} className={`ab ${c ? "" : ""} pl ${arrow ? "ar" : ""} ${orange ? "or" : ""}`} style={{ ...pos(x, y - 5), "--pw": u(w) }}>{label}</a>
);
const LOREM = "Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";
const BLOG = "Lorem Ipsum is simply dummy text of the printing and typesetting industry.";
const NAV = [["Home", "#top", 768], ["About The Author", "#author", 859], ["About The Book", "#book", 1028], ["Media & Speaking", "#media", 1186], ["Testimonials", "#stories", 1358], ["Blogs", "#blogs", 1491]];
const body = { fontSize: fs(18, 15), lineHeight: 1.55, color: "#e8e8e8" };

export default function JamesCharles() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const [page, setPage] = useState(0);
  const names = page ? [["Kristin Watson", "Leslie Alexander"], ["Leslie Alexander", "Kristin Watson"]] : [["Leslie Alexander", "Kristin Watson"], ["Kristin Watson", "Leslie Alexander"]];
  return (
    <div className="jc" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="flex items-center justify-between px-5 pt-4 lg:block lg:p-0">
          <a href="#top" className="lg:absolute" style={{ ...EM, color: GOLD, fontSize: fs(37, 24), left: u(160), top: u(52) }}>James Charles</a>
          <button onClick={() => setMenu(!menu)} className="lg:hidden rounded-full border border-white/30 px-4 py-2 text-sm">{menu ? "Close" : "Menu"}</button>
        </div>
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="hidden lg:block absolute hover:text-[#e9dca7]" style={{ left: u(x), top: u(58), fontSize: fs(16, 12) }}>{l}</a>)}
        <a href="#contact" className="hidden lg:flex absolute items-center justify-center rounded-full" style={{ left: u(1579), top: u(48), width: u(177), height: u(47), paddingRight: u(46), fontSize: fs(16, 12) }}>Contact</a>
        {menu && <nav className="lg:hidden mx-5 mt-3 grid gap-3 rounded-2xl bg-[#05090d]/95 p-5 text-sm border border-white/10">{[...NAV, ["Contact", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </header>

      <Sec id="hero" img="s-hero.jpg" alt="Every human carries a shadow — stained glass face">
        <p className="ab c" style={{ ...pos(0, 650), ...EM, fontSize: fs(36, 20) }}>Understanding it is the beginning of empathy.</p>
        <p className="ab c" style={{ ...pos(0, 698), ...EM, fontSize: fs(23, 14), color: "#ddd" }}>Author • Psychologist • Cultural Observer</p>
        <div className="ab flex flex-wrap justify-center gap-3 lg:contents">
          <Btn x={750} y={751} w={200} href="#book" label="Discover the Book" />
          <Btn x={967} y={751} w={202} href="#author" label="Meet the Author" orange />
        </div>
      </Sec>

      <Sec id="author" img="s-about.jpg" alt="Portrait of James Charles McHie">
        <h2 className="ab lg:text-right" style={{ ...pos(293, 102, 473), ...EM, fontSize: fs(88, 36) }}>About The</h2>
        <h2 className="ab" style={{ ...pos(628, 185, 584), ...EM, color: RUST, fontSize: fs(151, 52) }}>Author</h2>
        <p className="ab" style={{ ...pos(909, 380, 810), ...body }}>James Charles McHie is an internationally trained psychologist whose work spans cultural analysis, group therapy dynamics, and environmental psychology through feng shui.</p>
        <p className="ab" style={{ ...pos(909, 451, 810), ...body }}>Rooted in a richly layered heritage—West Indian, Scottish, Irish, and Jewish—his life and work explore how identity is shaped by history, power structures, and human connection. Influenced by mentors such as Shoshana, Dr. Roger Branche, and Dr. Veronica Estrada, McHie’s perspective bridges academic insight with lived experience.</p>
        <p className="ab" style={{ ...pos(909, 578, 810), ...body }}>Through The Shadow of an Unseen Human, he invites readers into a process of reflection that transforms inherited pain into awareness, and awareness into empathy.</p>
        <p className="ab" style={{ ...pos(921, 676, 800), fontSize: fs(24, 16), whiteSpace: "var(--nw)", lineHeight: 1.25, textTransform: "uppercase", fontWeight: 500 }}>Turning poison into medicine is not survival—it is awakening</p>
        <p className="ab" style={{ ...pos(909, 830, 420), whiteSpace: "nowrap", fontFamily: "'Dancing Script', cursive", fontSize: fs(70, 40), color: GOLD, lineHeight: 1.1 }}>James Charles</p>
        <Btn x={910} y={984} w={200} href="#book" label="Read More" />
      </Sec>

      <Sec id="book" img="s-book.jpg" alt="The Shadow of an Unseen Human book">
        <h2 className="ab c" style={{ ...pos(0, 57), ...EM, fontSize: fs(88, 34), padding: `0 ${u(358)}` }}>The Shadow of an Unseen Human</h2>
        <p className="ab c" style={{ ...pos(0, 240), ...EM, fontSize: fs(30, 16) }}>A Journey of Identity, Acceptance, and Empathy</p>
        <p className="ab c" style={{ ...pos(0, 315), ...body }}>A reflective memoir exploring identity, historical trauma, and human connection—woven through global travel, psychology, and lived experience.</p>
        <div className="ab flex flex-wrap justify-center gap-3 lg:contents">
          <Btn x={751} y={371} w={200} href="#author" label="Read More" />
          <Btn x={969} y={371} w={201} href="#contact" label="Buy the Book" orange />
        </div>
      </Sec>

      <Sec id="media" img="s-media.jpg" alt="Podcast and speaking appearances">
        <h2 className="ab c" style={{ ...pos(0, 119), ...EM, fontSize: fs(88, 34) }}>Media & Speaking</h2>
        <p className="ab c" style={{ ...pos(0, 202), ...body, padding: "0 4%" }}>A reflective memoir exploring identity, historical trauma, and human connection—woven through global travel, psychology, and lived experience.</p>
        <ul className="ab mob grid gap-2 text-sm text-white/80">
          {["Collective Trauma & Empathy", "Identity & Cultural Perception", "Psychological Healing Across Generations"].map((t) => <li key={t} style={EM}>• {t}</li>)}
        </ul>
        <div className="ab flex justify-center lg:contents"><Btn x={845} y={902} w={229} href="#contact" label="Invite James to Speak" /></div>
      </Sec>

      <Sec id="stories" img="s-stories.jpg" alt="Reader testimonials">
        <h2 className="ab" style={{ ...pos(160, 59, 969), ...EM, fontSize: fs(50, 26) }}>Success Stories from Our Customers</h2>
        <button aria-label="Previous" onClick={() => setPage(0)} className="ab dsk" style={{ ...pos(1640, 82), width: u(56), height: u(40) }} />
        <button aria-label="Next" onClick={() => setPage(1)} className="ab dsk" style={{ ...pos(1716, 82), width: u(56), height: u(40) }} />
        {[[426, 243, 0, 0], [1256, 243, 0, 1], [426, 534, 1, 0], [1256, 534, 1, 1]].map(([x, y, r, c]) => (
          <div key={x + "" + y} className="ab" style={pos(x, y, 484)}>
            <p style={{ fontSize: fs(18, 14), lineHeight: 1.5, color: "#ddd" }}>“{LOREM}”</p>
            <p className="font-bold" style={{ fontSize: fs(22, 16), marginTop: u(14) }}>{names[r][c]}</p>
          </div>
        ))}
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Contact form and blog posts">
        <h2 className="ab c" style={{ ...pos(0, 115), ...EM, fontSize: fs(88, 34) }}>Contact Us</h2>
        <form className="ab" style={pos(1035, 300, 616)} onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <h3 style={{ ...EM, fontSize: fs(50, 26) }}>Get in touch</h3>
          {sent ? <p className="mt-6" style={{ color: GOLD, fontSize: fs(18, 15) }}>Thank you — James will be in touch soon.</p> : <>
            <label className="block lg:absolute" style={{ top: u(63), left: 0, right: 0, fontSize: fs(16, 13) }}>Full Name*<input required className="fld lg:absolute" style={{ top: u(44), left: u(35) }} placeholder="Enter your Name" /></label>
            <label className="block mt-4 lg:mt-0 lg:absolute" style={{ top: u(176), left: 0, right: 0, fontSize: fs(16, 13) }}>Email*<input required type="email" className="fld lg:absolute" style={{ top: u(44), left: u(35) }} placeholder="Enter your email" /></label>
            <label className="block mt-4 lg:mt-0 lg:absolute" style={{ top: u(289), left: 0, right: 0, fontSize: fs(16, 13) }}>Message<textarea rows={5} className="fld lg:absolute resize-none" style={{ top: u(52), left: u(35), width: "88%" }} placeholder="Enter your message" /></label>
            <button className="pl sbm mt-5 lg:mt-0" style={{ "--t": u(558), "--pw": u(176) }}>Submit</button>
          </>}
        </form>
        <h2 id="blogs" className="ab" style={{ ...pos(160, 1135), ...EM, fontSize: fs(88, 34) }}>Blogs</h2>
        {[[160, 1832], [565, 1263], [970, 1832], [1375, 1263]].map(([x, y]) => (
          <div key={x} className="ab" style={pos(x, y, 385)}>
            <p style={{ fontSize: fs(20, 15), fontWeight: 500, lineHeight: 1.4 }}>{BLOG}</p>
            <a href="#blogs" className="ul" style={{ fontSize: fs(20, 14), display: "inline-block", marginTop: u(12) }}>Read More</a>
          </div>
        ))}
        <div className="ab flex justify-center lg:contents"><Btn x={860} y={1982} w={200} href="#blogs" label="View All" /></div>
      </Sec>

      <Sec id="foot" img="s-foot.jpg" alt="Footer">
        <div className="ab" style={pos(156, 80, 431)}>
          <p style={{ ...EM, color: GOLD, fontSize: fs(37, 24) }}>James Charles</p>
          <p style={{ fontSize: fs(18, 14), fontWeight: 600, lineHeight: 1.75, marginTop: u(14) }}>{LOREM}</p>
        </div>
        {[[745, "Quick Links", [["Home", "#top"], ["About the Author", "#author"], ["About the Book", "#book"], ["Media & Speaking", "#media"], ["Blogs", "#blogs"], ["Testimonials", "#stories"], ["Contact", "#contact"]]], [1106, "Useful Links", [["Privacy Policy", "#"], ["Terms & Conditions", "#"]]]].map(([x, t, ls]) => (
          <div key={t} className="ab" style={pos(x, 89)}>
            <p style={{ fontSize: fs(20, 15), fontWeight: 600 }}>{t}</p>
            <div className="grid" style={{ marginTop: u(16), rowGap: u(14), fontSize: fs(18, 14) }}>{ls.map(([l, h]) => <a key={l} href={h} className="hover:text-[#e9dca7]">{l}</a>)}</div>
          </div>
        ))}
        <div className="ab" style={pos(1497, 89)}>
          <p style={{ fontSize: fs(20, 15), fontWeight: 600 }}>Contact Info</p>
          <a href="mailto:contact@jamescharles.com" className="block font-bold" style={{ marginTop: u(17), paddingLeft: u(34), fontSize: fs(18, 14) }}>contact@jamescharles.com</a>
          <a href="tel:+1234567890" className="block font-bold" style={{ marginTop: u(17), paddingLeft: u(34), fontSize: fs(18, 14) }}>+1 234 567890</a>
        </div>
        <p className="ab c" style={{ ...pos(0, 514), fontSize: fs(18, 13) }}>Copyright © 2026 <b>James Charles</b> - All Rights Reserved.</p>
      </Sec>
    </div>
  );
}
