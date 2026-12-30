"use client";
import { useState } from "react";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "@fontsource/outfit/800.css";

// Coded from "Desktop - 1" (JMT Global) in the Figma file. Photos, glass panels, the two-tone headings,
// testimonial cards and icons are the design captured with its live text hidden; navigation, copy,
// buttons, course cards, faculty cards, the contact form and footer are live code.
const A = (f) => `/live/jmt-global/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const BLUE = "#006eef";
const INK = "#344054";
const MUTE = "#667085";
const CSS = `
.jg{--u:calc(min(100vw,1920px)/1920);font-family:'Outfit',sans-serif;color:${INK};background:#fff;overflow-x:hidden}
.jg .sec{position:relative}
.jg .layer{padding:22px 20px 34px}
.jg .ab{display:block}.jg .ab+.ab{margin-top:10px}
.jg .grp{margin-top:18px}.jg .grp>.ab+.ab{margin-top:6px}
.jg .card{border:1px solid #e4e7ec;border-radius:16px;padding:16px;margin-top:14px}
.jg .dark .card{border-color:rgba(255,255,255,.3)}
.jg .btn{display:inline-block;border-radius:999px;padding:11px 22px;margin-top:12px;margin-right:8px;background:${BLUE};color:#fff}
.jg .btn.o{background:transparent;border:1px solid currentColor;color:inherit}
.jg .fi{width:100%;border:1px solid #e4e7ec;border-radius:10px;padding:10px 12px;background:#fff;color:#141414;font:inherit;outline:none}
.jg .lnk>.ab{margin-top:0!important}
.jg .fi:focus{border-color:${BLUE}}
@media(min-width:1024px){
  .jg .layer{position:absolute;inset:0;padding:0}
  .jg .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .jg .ab.c{text-align:center}
  .jg .grp,.jg .card{display:contents}
  .jg .btn{background:transparent!important;border:0!important;padding:0;margin:0;border-radius:0}
  .jg .fi{border:0;padding:0;background:transparent;border-radius:0;height:var(--h)}
  .jg .mob{display:none!important}
  .jg .nwd{white-space:nowrap}
}
@media(max-width:1023px){.jg .mc{background:#0b4fd1!important;border:0}.jg .btn.o.w{color:${BLUE}!important}.jg .dsk{display:none!important}.jg .ab.c{text-align:left}.jg .dark{background:#0b4fd1;color:#fff}.jg .foot{background:#262626}}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, cls = "", children }) {
  return <section id={id} className={`sec ${cls}`}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 12, wt = 400, c, center, lh = 1.3, nw, cls = "", as: Tag = "p", children }) => (
  <Tag className={`ab ${center ? "c" : ""} ${nw ? "nwd" : ""} ${cls}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const B = ({ x, y, s = 23, href, o, c, children }) => (
  <a href={href} className={`ab nwd btn ${o ? "o" : ""} ${c === "#fff" ? "w" : ""}`} style={{ ...pos(x, y), fontSize: fs(s, 14), fontWeight: 500, ...(c ? { color: c } : {}) }}>{children}</a>
);
const NAV = [["Home", "#top", 594], ["About", "#about", 735], ["Faculty", "#faculty", 876], ["Courses", "#courses", 1028], ["Contact", "#contact", 1186]];
const WHY = [
  ["Expert-Led Curriculum", 180, 349, 469, "Our courses are designed and taught by industry professionals with years of real-world experience."],
  ["Flexible Learning Paths", 588, 350, 469, "Study at your own pace with lifetime access to course materials and resources."],
  ["Career-Focused Programs", 996, 333, 485, "Every course is designed to provide practical skills that directly apply to your career goals."],
  ["Global Community", 1403, 349, 469, "Connect with learners and professionals from around the world, expanding your network."]];
const ANY = "Learn from anywhere in the world with 24/7 access to our comprehensive course library and global community of learners.";
const FEAT = [["Worldwide Access", 324, ANY],
  ["Certified Courses", 561, "Earn industry-recognized certificates upon completion. Our courses are designed by experts and accredited by leading institutions."],
  ["Live Interactive Courses", 799, "Engage in real-time with instructors and peers through live video sessions, Q&A, and collaborative learning experiences."]];
const TABS = [["All", 555], ["Design", 680], ["Development", 853], ["Finance", 1097], ["Finance", 1262]];
const COURSE_BG = ["#e0f2fe", "#fde3cf", "#d5f5ea", "#e5defb", "#f9e0f0", "#eceff6"];
const FAC = [["Darrell Steward", "Ronald Richards", "Savannah Nguyen"], ["Bessie Cooper", "Kathryn Murphy", "Annette Black"], ["Bessie Cooper", "Kathryn Murphy", "Annette Black"]];
const FCOL = [158, 710, 1259];
const FROW = [463, 989, 1514];
const FOOTNAV = [["Home", "#top", 452], ["About Us", "#about", 505], ["Faculty", "#faculty", 559], ["Courses", "#courses", 613], ["Contact Us", "#contact", 666]];

export default function JmtGlobal() {
  const [menu, setMenu] = useState(false);
  const [tab, setTab] = useState("All");
  const [saved, setSaved] = useState({});
  const [form, setForm] = useState({ first: "", last: "", email: "", msg: "", ok: true });
  const [sent, setSent] = useState(false);
  const [mail, setMail] = useState("");
  const [sub, setSub] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: k === "ok" ? e.target.checked : e.target.value });
  const send = (e) => { e.preventDefault(); if (form.email && form.ok) setSent(true); };
  return (
    <div className="jg" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-white px-5 py-3" style={{ borderBottom: "1px solid #eaecf0" }}>
        <a href="#top" className="font-extrabold" style={{ color: BLUE }}>JMT GLOBAL</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-1.5 text-sm text-white" style={{ background: BLUE }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-2xl bg-white p-5 shadow-lg">{[...NAV, ["Sign Up", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Transform your future with JMT Global — smiling student holding books">
        <div className="dsk">
          <a href="#top" className="ab nwd" style={{ ...pos(275, 84), fontSize: fs(31, 14), fontWeight: 800, color: BLUE }}>JMT GLOBAL</a>
          {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab nwd" style={{ ...pos(x, 87), fontSize: fs(21, 10), color: "#141414" }}>{l}</a>)}
          <a href="#contact" className="ab nwd" style={{ ...pos(1496, 87), fontSize: fs(21, 10), color: "#141414" }}>Log In</a>
          <a href="#contact" className="ab nwd" style={{ ...pos(1637, 87), fontSize: fs(21, 10), color: "#fff" }}>Sign Up</a>
        </div>
        <h1 className="sr-only">Transform Your Future with JMT GLOBAL</h1>
        <T x={767} y={204} s={25} nw c="#141414">🌍 Global Online Education Platform</T>
        <T x={81} y={681} w={426} s={25} min={15} lh={1.35}>Join thousands of learners worldwide in our cutting-edge virtual learning environment. Access certified courses, live sessions, and expert instruction from anywhere.</T>
        <div className="grp">
          <T x={1476} y={681} s={58} min={26} wt={700} nw c="#141414">10 Years</T>
          <T x={1583} y={745} s={20} nw c="#141414">Experince</T>
        </div>
        <B x={690} y={1072} href="#courses">Start Learning Today</B>
        <B x={1075} y={1072} href="#about" o c="#fff">Learn More</B>
      </Sec>

      <Sec id="why" img="s-why.jpg" alt="Why choose JMT Global" cls="dark">
        <T x={992} y={103} w={768} s={27} min={15} c="#fff" lh={1.35}>We&apos;re not just another online learning platform. JMT Global offers a unique, dynamic approach to education that empowers you to learn, grow, and succeed on your own terms.</T>
        {WHY.map(([t, x, ty, dy, d]) => (
          <div key={t} className="card">
            <T x={x} y={ty} w={360} s={31} min={18} wt={500} c="#fff" lh={1.2}>{t}</T>
            <T x={x} y={dy} w={320} s={18} min={13} c="#fff" lh={1.35}>{d}</T>
          </div>))}
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="About JMT Global — team at a planning board and a student in an online class">
        <T as="h2" x={0} y={66} w={1920} s={73} min={30} wt={500} center>About JMT GLOBAL</T>
        <T x={340} y={180} w={1248} s={25} min={15} c={MUTE} center>A leading global e-learning platform dedicated to providing accessible, high-quality education to learners worldwide through innovative virtual learning solutions.</T>
        <T x={168} y={315} w={698} s={23} min={15} c={MUTE} lh={1.4}>Our platform is dedicated to providing world-class online education that prepares students for the challenges of tomorrow. We combine cutting-edge learning technology with expert instruction to create an engaging and effective virtual learning experience.</T>
        <T x={168} y={498} w={698} s={23} min={15} c={MUTE} lh={1.4}>With state-of-the-art digital tools, experienced international faculty, and a commitment to innovation, we ensure that every student receives personalized attention and support throughout their online learning journey, no matter where they are in the world.</T>
        <B x={225} y={731} href="#courses">Learn More</B>
        {[["Our Mission", 1029, 962], ["Our Value", 195, 1326], ["Our Vision", 1029, 1326]].map(([t, x, y]) => (
          <div key={t} className="card mc">
            <T as="h3" x={x} y={y} s={59} min={26} wt={500} c="#fff" nw cls="dskc">{t}</T>
            <T x={x} y={y + 80} w={680} s={29} min={15} c="#fff" lh={1.25}>{ANY}</T>
          </div>))}
      </Sec>

      <Sec id="features" img="s-feat.jpg" alt="Our unique features — student with folders" cls="dark">
        {FEAT.map(([t, y, d]) => (
          <div key={t} className="grp">
            <T as="h3" x={1123} y={y} s={53} min={22} wt={500} c="#fff" nw>{t}</T>
            <T x={1123} y={y + 71} w={592} s={27} min={14} c="#d0d5dd" lh={1.3}>{d}</T>
          </div>))}
      </Sec>

      <Sec id="courses" img="s-courses.jpg" alt="Our courses">
        <T as="h2" x={161} y={116} s={73} min={30} wt={500} nw>Our Courses</T>
        <B x={1639} y={146} s={21} href="#courses">See All</B>
        <div className="mt-3 flex flex-wrap gap-2 lg:block">
          {TABS.map(([l, x], i) => (
            <button key={i} onClick={() => setTab(l)} className="ab nwd rounded-full px-3 py-1 lg:p-0" style={{ ...pos(x, 285), fontSize: fs(21, 13), color: tab === l ? BLUE : "#141414", fontWeight: tab === l ? 600 : 400, background: "transparent" }}>{l}</button>))}
        </div>
        {[0, 1].flatMap((r) => [0, 1, 2].map((c) => {
          const dx = c * 550, dy = r * 603, k = r * 3 + c;
          return (
            <div key={k} className="card" style={{ background: COURSE_BG[k] }}>
              <T x={224 + dx} y={451 + dy} s={17} min={11} c="#141414" nw>Engineering</T>
              <button aria-label="Save course" onClick={() => setSaved({ ...saved, [k]: !saved[k] })} className="ab rounded-full" style={{ ...pos(570 + dx, 437 + dy), width: u(44), height: u(44), minWidth: 24, minHeight: 24, background: saved[k] ? BLUE : "transparent", opacity: saved[k] ? 0.35 : 1 }} />
              <T as="h3" x={204 + dx} y={495 + dy} s={32} min={18} wt={600} c="#141414" nw>Introduction to Computing</T>
              <T x={204 + dx} y={551 + dy} w={420} s={20} min={13} c={MUTE}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</T>
              {["12 Weeks", "24 Students Enrolled", "Dr. Sarah Johnson", "4.8 Rating"].map((m, i) => <T key={m} x={251 + dx} y={634 + dy + i * 54} s={20} min={13} c={INK} nw>{m}</T>)}
              <T x={179 + dx} y={877 + dy} s={34} min={18} wt={700} c={BLUE} nw>$299</T>
              <B x={501 + dx} y={884 + dy} s={19} href="#contact">View Details</B>
            </div>);
        }))}
      </Sec>

      <Sec id="testimonials" img="s-testi.jpg" alt="Testimonials that speak to our results" cls="dark">
        <T x={465} y={338} w={989} s={25} min={14} c="#fff" center lh={1.35}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed lobortis orci elementum egestas lobortis.</T>
      </Sec>

      <Sec id="faculty" img="s-fac.jpg" alt="Our distinguished faculty">
        <T as="h2" x={0} y={66} w={1920} s={73} min={30} wt={500} center>Our Distinguished Faculty</T>
        {FROW.flatMap((y, r) => FCOL.map((x, c) => (
          <div key={`${r}${c}`} className="card text-center">
            <T x={x} y={y - 37} w={500} s={15} min={11} c="#475467" center>Engineering</T>
            <T as="h3" x={x} y={y} w={500} s={30} min={18} wt={600} c="#141414" center>{FAC[r][c]}</T>
            <T x={x} y={y + 57} w={500} s={22} min={13} c={INK} center>Professor of Computer Science</T>
            <T x={x} y={y + 98} w={500} s={15} min={11} c={MUTE} center>Artificial Intelligence &amp; Machine Learning</T>
            <div className="lnk mt-2 flex justify-center gap-4 lg:block">
              <a href="mailto:jmtgolbal@gmail.com" className="ab nwd" style={{ ...pos(x + 157, y + 168), fontSize: fs(17, 12), color: "#141414" }}>G-Mail</a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="ab nwd" style={{ ...pos(x + 313, y + 168), fontSize: fs(17, 12), color: "#141414" }}>LinkedIn</a>
            </div>
          </div>)))}
      </Sec>

      <Sec id="ready" img="s-ready.jpg" alt="Ready to start your learning journey?">
        <T x={422} y={291} w={1077} s={25} min={14} c={INK} center>Join JMT Global today and unlock access to world-class education from anywhere in the world.</T>
        <B x={702} y={375} href="#contact">Get Started Free</B>
        <B x={1034} y={375} href="#courses" o c="#141414">Browse Courses</B>
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Contact JMT Global">
        <T x={160} y={155} s={17} min={12} c="#141414" nw>Connect with us</T>
        <T as="h2" x={160} y={189} s={73} min={30} wt={500} c="#141414" nw>Contact us</T>
        <T x={160} y={304} s={20} min={13} c="#98a2b3" nw>We&apos;re here to help – Reach out anytime</T>
        <div className="grp">
          <T x={275} y={609} s={23} min={14} c="#141414">Email</T>
          <a href="mailto:jmtgolbal@gmail.com" className="ab nwd" style={{ ...pos(275, 652), fontSize: fs(21, 13), color: "#98a2b3" }}>jmtgolbal@gmail.com</a>
          <T x={275} y={724} s={23} min={14} c="#141414">Phone</T>
          <a href="tel:+201143637341" className="ab nwd" style={{ ...pos(275, 768), fontSize: fs(21, 13), color: "#98a2b3" }}>+20 11 43 63 73 41</a>
        </div>
        {sent ? (
          <p className="ab" style={{ ...pos(926, 440, 830), fontSize: fs(27, 16), color: BLUE, fontWeight: 600 }}>Thanks {form.first || "there"} — we&apos;ll be in touch soon.</p>
        ) : (
          <form onSubmit={send} className="grid gap-2 lg:block">
            {[["FIRST NAME", 926, 131, "first", "John", 949, 201, 360], ["LAST NAME", 1360, 131, "last", "Doe", 1383, 201, 360], ["EMAIL", 926, 286, "email", "example@gmail.com", 949, 356, 790]].map(([l, x, y, k, p, ix, iy, w]) => (
              <label key={k} className="grp block lg:contents">
                <span className="ab nwd" style={{ ...pos(x, y), fontSize: fs(23, 12), fontWeight: 500, color: "#98a2b3" }}>{l}</span>
                <input type={k === "email" ? "email" : "text"} required={k === "email"} value={form[k]} onChange={set(k)} placeholder={p} className="ab fi" style={{ ...pos(ix, iy - 6, w, 40), fontSize: fs(21, 14) }} />
              </label>))}
            <label className="grp block lg:contents">
              <span className="ab nwd" style={{ ...pos(926, 440), fontSize: fs(23, 12), fontWeight: 500, color: "#98a2b3" }}>MESSAGE</span>
              <textarea value={form.msg} onChange={set("msg")} placeholder="I’d love to learn more about your services" rows={3} className="ab fi resize-none" style={{ ...pos(949, 506, 790, 180), fontSize: fs(21, 14) }} />
            </label>
            <label className="grp flex items-center gap-2 lg:contents">
              <input type="checkbox" checked={form.ok} onChange={set("ok")} className="ab" style={{ ...pos(925, 733), width: u(33), height: u(33), minWidth: 16, minHeight: 16, opacity: 0.01, margin: 0 }} />
              <span className="ab nwd" style={{ ...pos(983, 732), fontSize: fs(21, 13), color: "#141414" }}>I agree to the Terms and Condition</span>
            </label>
            <button type="submit" className="ab nwd btn" style={{ ...pos(960, 807), fontSize: fs(21, 14), fontWeight: 500 }}>Send now</button>
          </form>)}
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="JMT Global footer" cls="foot">
        <div className="text-white">
          <T x={95} y={52} s={85} min={32} wt={400} c="#fff" nw>Lets Connect there</T>
          <T x={225} y={421} s={31} min={18} wt={800} c={BLUE} nw>JMT GLOBAL</T>
          <T x={95} y={540} w={847} s={21} min={13} c="#fff" lh={1.35}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed lobortis orci elementum egestas lobortis.</T>
          <div className="grp">
            <T x={992} y={380} s={27} min={15} wt={500} c={BLUE} nw>Navigation</T>
            {FOOTNAV.map(([l, h, y]) => <a key={l} href={h} className="ab nwd" style={{ ...pos(992, y), fontSize: fs(21, 13), color: "#fff" }}>{l}</a>)}
          </div>
          <div className="grp">
            <T x={1170} y={380} s={27} min={15} wt={500} c={BLUE} nw>Contact</T>
            <a href="tel:+201143637341" className="ab nwd" style={{ ...pos(1170, 452), fontSize: fs(21, 13), color: "#fff" }}>+20 11 43 63 73 41</a>
            <a href="mailto:jmtglobal@gmail.com" className="ab nwd" style={{ ...pos(1170, 505), fontSize: fs(21, 13), color: "#fff" }}>JMTGLOBAL@gmail.com</a>
            <a href="#top" className="ab nwd" style={{ ...pos(1170, 559), fontSize: fs(21, 13), color: "#fff" }}>www.educaion.com</a>
          </div>
          <div className="grp">
            <T x={1420} y={380} s={27} min={15} wt={500} c={BLUE} nw>Get the latest information</T>
            {sub ? <T x={1439} y={463} s={21} min={13} c="#fff" nw>Subscribed — thank you!</T> : (
              <form onSubmit={(e) => { e.preventDefault(); if (mail) setSub(true); }} className="flex gap-2 lg:block">
                <input type="email" required value={mail} onChange={(e) => setMail(e.target.value)} placeholder="Email Address" className="ab fi" style={{ ...pos(1439, 457, 300, 40), fontSize: fs(19, 14) }} />
                <button type="submit" aria-label="Subscribe" className="ab rounded-lg px-3 text-white lg:p-0" style={{ ...pos(1765, 446), width: u(60), height: u(62), background: "transparent", minWidth: 40 }}><span className="mob">→</span></button>
              </form>)}
          </div>
          <a href="#top" className="ab nwd" style={{ ...pos(1310, 846), fontSize: fs(21, 13), color: "#fff" }}>User Terms &amp; Conditions | Privacy Policy</a>
        </div>
      </Sec>
    </div>
  );
}
