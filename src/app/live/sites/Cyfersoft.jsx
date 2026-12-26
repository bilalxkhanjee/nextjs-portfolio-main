"use client";
import { useState } from "react";
import "@fontsource/urbanist/400.css";
import "@fontsource/urbanist/500.css";
import "@fontsource/urbanist/600.css";
import "@fontsource/urbanist/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";

// Coded from "Cyfersoft Desktop" in the Figma file. The particle sphere, chrome display headings, client
// logos, award badges, counters, cards, tech icons, engagement diagrams, photography and icons are the design
// captured with its live text hidden; navigation, copy, buttons, card text, testimonial, blog titles and the
// full footer sitemap are live code.
const A = (f) => `/live/cyfersoft/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const BLUE = "#006eef";
const CSS = `
.cyf{--u:calc(min(100vw,1920px)/1920);font-family:Urbanist,sans-serif;color:#fff;background:#0b0c0e;overflow-x:hidden}
.cyf .sec{position:relative}
.cyf .layer{padding:22px 20px 34px}
.cyf .ab{display:block}.cyf .ab+.ab{margin-top:10px}
.cyf .grp>.ab+.ab{margin-top:6px}
.cyf .pill{display:inline-block;padding:10px 20px;border-radius:999px;background:${BLUE};font-weight:700;margin-top:12px}
@media(min-width:1024px){
  .cyf .layer{position:absolute;inset:0;padding:0}
  .cyf .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .cyf .ab.c{text-align:center}
  .cyf .nw{white-space:nowrap}
  .cyf .pill{background:transparent;padding:0;border-radius:0}
  .cyf .mob{display:none!important}
}
@media(max-width:1023px){.cyf .dsk{display:none!important}.cyf .ab.c{text-align:center}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 400, c, center, lh = 1.3, as: Tag = "p", children }) => (
  <Tag className={`ab ${center ? "c" : ""} ${Array.isArray(children) && children.length > 1 ? "nw" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const Pill = ({ x, y, href = "#contact", children }) => (
  <a href={href} className="ab pill" style={{ ...pos(x, y), fontSize: fs(27, 15) }}>{children}</a>
);
const br = (s) => s.split("|").map((l, i, a) => <span key={i}>{l}{i < a.length - 1 && <br />}</span>);
const NAV = [["Smart AI", 690, BLUE], ["Development", 812], ["Consultancy", 981], ["Cloud & Data", 1138], ["Solutions", 1308], ["Expertise", 1429]];
const COUNTERS = [["Years Of Expertise", 217], ["IT Professionals", 675], ["Industries Covered", 1107], ["Success Stories", 1564]];
const TECH = [["Web Application Development", 266, 3219, 285, "Front-end technologies are the tools used to|develop the interface of a website or application|— essentially, everything a visitor of the site or app|sees and interacts with.", 181, 3540, 3743],
  ["Application Security", 884, 3113, 189, "Cybersecurity technologies protect websites,|applications, and data from malicious threats,|ensuring robust defenses, secure transactions, and|user privacy in a digital-first world.", 751, 3434],
  ["AI Technologies", 905, 3656, 148, "AI technologies enable intelligent solutions by|analyzing data, automating tasks, and providing|predictive insights, creating smarter and more|efficient applications.", 751, 3977],
  ["Server-Side Development", 1425, 3219, 246, "Backend technologies power the behind-the-|scenes functionality of websites and applications|— managing databases, server-side logic, and|ensuring seamless data processing.", 1321, 3540, 3743]];
const INDUSTRIES = [["Education Tech", 4782, "#fff"], ["Government Tech", 4934], ["Automotive", 5086], ["Digital Healthcare", 5238], ["FinTech", 5390], ["Retail Innovation", 5542]];
const MODELS = [["Project-Based Development", "Assign dedicated PMs & developers for your|software development project.", 181], ["Team-Based Development", "Deploy a cohesive team to deliver end-to-end,|custom software solutions.", 751], ["Staff Augmentation", "Integrate top-tier app developers into your team|for enhanced project success.", 1321]];
const FOOT = [["Smart AI", 127, 10091, ["Generative AI", "Computer Vision", "Natural Language Processing (NLP)", "Machine Learning", "MLOps", "Predictive Analytics", "Pre-Build Models", "Technology"]],
  ["Development", 550, 10091, ["AI-Based Software Development", "Blockchain Development", "Custom Software Development", "Mobile Application Development", "Product Design Development", "Legacy System Modernization", "Game Development", "Ecommerce Solutions"]],
  ["Consultancy", 973, 10091, ["POC Development", "Technical Feasibility Study", "Product Strategy", "AI Strategy And Consulting", "Market Research", "Digital Transformation"]],
  ["Cloud & Data", 1397, 10091, ["Cloud Migration", "Cloud Service Providers", "Data Engineering Services", "Kubernetes", "Database Security & Management"]],
  ["Solutions", 127, 10479, ["Microsoft Dynamics", "Learning Management System (LMS)", "NetSuite", "Secure Web Application", "Content Management System (CMS)"]],
  ["Expertise", 550, 10479, ["Software Development", "Quality Assurance", "DevOps", "Cybersecurity", "Data Science"]],
  ["Quick Links", 973, 10479, ["About The Company", "Careers & Opportunities", "Blogs", "Contact Us"]]];

export default function Cyfersoft() {
  const [menu, setMenu] = useState(false);
  return (
    <div className="cyf" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3" style={{ background: "#111" }}>
        <a href="#top" className="text-xl font-semibold">Cyfersoft</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-1.5 text-sm" style={{ background: BLUE }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5" style={{ background: "#16181c" }}>{[...NAV.map((n) => n[0]), "Let’s Colobrate"].map((l) => <a key={l} href="#services" onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Cyfersoft particle sphere hero">
        <div className="dsk">
          <a href="#contact" className="ab" style={{ ...pos(1282, 17), fontSize: fs(20, 11) }}>Hire Developers</a>
          <a href="tel:+19092456669" className="ab" style={{ ...pos(1466, 17), fontSize: fs(20, 11) }}>+ 1 909 245 6669</a>
          <a href="mailto:inquiry@cyfersoft.com" className="ab" style={{ ...pos(1657, 17), fontSize: fs(20, 11) }}>inquiry@cyfersoft.com</a>
          {NAV.map(([l, x, c]) => <a key={l} href="#services" className="ab hover:text-[#006eef]" style={{ ...pos(x, 111), fontSize: fs(24, 12), fontWeight: 500, color: c }}>{l}</a>)}
          <a href="#contact" className="ab" style={{ ...pos(1594, 111), fontSize: fs(27, 13), fontWeight: 700 }}>Let’s Colobrate</a>
        </div>
        <T x={597} y={628} w={725} s={21} min={14} center>Delivering secure software solutions built on trusted development practices, ensuring robust protection, reliability, and peace of mind for your business.</T>
        <div className="text-center lg:text-left"><Pill x={798} y={719} href="#contact">Calculate Your Project Cost</Pill></div>
        <T x={810} y={955} w={300} s={23} min={14} center>Featured Clients</T>
      </Sec>

      <Sec id="awards" img="s-awards.jpg" alt="Awards and recognition">
        <T x={127} y={1412 - 1180} w={770} s={32} min={17}>{br("We Prioritize Security in every Step of the Development|Process, Ensuring that each Line of Code is Designed to|Protect Your Data and Systems.")}</T>
        <T x={127} y={1568 - 1180} w={328} s={20} min={13}>{br("An Award-Winning Professional Team|Since 2014 'til Infinity")}</T>
        <div className="grid grid-cols-2 gap-3 lg:block">
          {COUNTERS.map(([l, x]) => <T key={l} x={x} y={1804 - 1180} w={180} s={19} min={12} center>{l}</T>)}
        </div>
      </Sec>

      <Sec id="services" img="s-svc.jpg" alt="Expert services">
        <T as="h2" x={127} y={2122 - 1900} w={760} s={58} min={26} wt={500} lh={1.25}>{br("Empowering Businesses With|Secure Expertise")}</T>
        <Pill x={1632} y={2218 - 1900} href="#services">All Services</Pill>
        <div className="grid gap-4 sm:grid-cols-2 lg:block" style={{ marginTop: 14 }}>
          {[155, 629, 1103, 1578].map((x) => (
            <div key={x} className="grp">
              <T as="h3" x={x} y={2337 - 1900} w={280} s={36} min={20} lh={1.15}>{br("Smart Artificial|Intelligence")}</T>
              <T x={x} y={2514 - 1900} w={340} s={21} min={14}>{br("We integrate AI to automate tasks,|enhance decisions, and personalize|experiences.")}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="technologies" img="s-tech.jpg" alt="Technology stacks">
        <T x={127} y={2989 - 2780} w={1667} s={59} min={26} center>Masters Of Modern Tech Stacks</T>
        {TECH.map(([t, tx, ty, tw, d, dx, dy, oy]) => (
          <div key={t} className="grp" style={{ marginTop: 14 }}>
            <T as="h3" x={tx} y={ty - 2780} w={tw + 30} s={21} min={15} wt={500} center>{t}</T>
            <T x={dx} y={dy - 2780} w={418} s={19} min={13} center>{br(d)}</T>
            {oy && <T x={dx} y={oy - 2780} w={418} s={23} min={15} wt={500} center>Other Technologies</T>}
          </div>
        ))}
      </Sec>

      <Sec id="industries" img="s-ind.jpg" alt="Industries we serve">
        <T as="h2" x={127} y={4468 - 4190} w={700} s={58} min={26} wt={500} lh={1.25}>{br("Trusted Development for |Every Industry's Growth")}</T>
        <T x={1114} y={4533 - 4190} w={680} s={21} min={14}>{br("Software development is a dynamic and iterative process that involves|designing, coding, testing, and maintaining computer programs to meet|specific functionality.")}</T>
        <div className="flex flex-wrap gap-3 lg:block" style={{ marginTop: 12 }}>
          {INDUSTRIES.map(([l, y, c]) => <a key={l} href="#industries" className="ab" style={{ ...pos(177, y - 4190), fontSize: fs(24, 14), fontWeight: 500, color: c || BLUE, margin: 0 }}>{l}</a>)}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:block" style={{ marginTop: 14 }}>
          {[[506, 4905], [984, 4905], [1461, 4905], [506, 5329], [984, 5329], [1461, 5329]].map(([x, y]) => (
            <div key={x + "-" + y} className="grp">
              <T as="h3" x={x} y={y - 4190} w={370} s={32} min={18}>Learning Management Systems</T>
              <T x={x} y={y + 98 - 4190} w={370} s={21} min={14}>Our Lms simplify course management and student tracking with interactive learning.</T>
            </div>
          ))}
        </div>
        <Pill x={1641} y={5602 - 4190} href="#industries">View All Solutions</Pill>
      </Sec>

      <Sec id="partnerships" img="s-part.jpg" alt="Engagement models">
        <T x={460} y={5987 - 5740} w={1000} s={59} min={26} center>Secure Engagement Models</T>
        <T x={570} y={6072 - 5740} w={780} s={21} min={14} center>{br("Together, we build partnerships rooted in clear communication, mutual respect, and|outstanding outcomes.")}</T>
        <div className="dsk">
          <T x={371} y={6279 - 5740} s={19}>You</T>
          <T x={352} y={6339 - 5740} s={19}>Our PM</T>
          <T x={912} y={6339 - 5740} s={19}>Our Team</T>
          <T x={912} y={6471 - 5740} s={19} c={BLUE}>Your Team</T>
          <T x={1492} y={6339 - 5740} s={19}>Your PM</T>
        </div>
        {MODELS.map(([t, d, x]) => (
          <div key={t} className="grp" style={{ marginTop: 14 }}>
            <T as="h3" x={x} y={6700 - 5740} w={418} s={32} min={19} center>{t}</T>
            <T x={x} y={6749 - 5740} w={418} s={19} min={13} center>{br(d)}</T>
          </div>
        ))}
      </Sec>

      <Sec id="success" img="s-success.jpg" alt="Case studies">
        <T as="h2" x={127} y={7146 - 6900} w={760} s={59} min={26}>Success Stories in Spotlight</T>
        <Pill x={1579} y={7159 - 6900} href="#success">All Case Studies</Pill>
        {[163, 925].map((x) => (
          <div key={x} className="grp" style={{ marginTop: 14 }}>
            <T as="h3" x={x} y={7693 - 6900} w={664} s={37} min={19}>Custom CMS for a Government IT Portal</T>
            <T x={x} y={7749 - 6900} w={600} s={20} min={14}>Developed a centralized content system for streamlined public sector information delivery.</T>
          </div>
        ))}
      </Sec>

      <Sec id="testimonials" img="s-testi.jpg" alt="Client testimonial">
        <T x={127} y={8228 - 7940} w={1667} s={59} min={26} center>Our Clients Stories</T>
        <div className="grp" style={{ fontFamily: "Inter,sans-serif", marginTop: 12 }}>
          <T x={919} y={8456 - 7940} w={452} s={31} min={17} wt={500} lh={1.45}>”This product has completely transformed how I manage my projects and deadlines”</T>
          <T x={919} y={8619 - 7940} s={21} min={14}>Talia Taylor</T>
          <T x={919} y={8648 - 7940} w={420} s={19} min={13} c="rgba(255,255,255,.7)">Digital Marketing Director @ Quantum</T>
        </div>
      </Sec>

      <Sec id="blogs" img="s-blogs.jpg" alt="Information blogs">
        <T as="h2" x={127} y={9168 - 8900} w={860} s={59} min={26} lh={1.1}>{br("Latest New and Insights into Our|Transformative AI")}</T>
        <Pill x={1589} y={9252 - 8900} href="#blogs">View Our Blogs</Pill>
        <div className="grid gap-4 sm:grid-cols-2 lg:block" style={{ marginTop: 14 }}>
          {[156, 581, 1007, 1432, 1857].map((x) => (
            <article key={x} className="grp">
              <T x={x} y={9580 - 8900} s={19} min={12}>5 mins read</T>
              <T as="h3" x={x} y={9622 - 8900} w={340} s={27} min={17} lh={1.12}>{br("AI-Powered Threat|Detection: Smarter Security|for Smarter Code")}</T>
            </article>
          ))}
        </div>
      </Sec>

      <Sec id="contact" img="s-foot.jpg" alt="Cyfersoft footer">
        <div className="grid grid-cols-2 gap-5 lg:block">
          {FOOT.map(([h, x, y, items]) => (
            <div key={h} className="grp">
              <T as="h4" x={x} y={y - 9956} s={h === "Quick Links" ? 17 : 22} min={15} wt={600}>{h}</T>
              {items.map((l, i) => <a key={l} href="#services" className="ab hover:text-[#006eef]" style={{ ...pos(x, y + 69 + i * 33.4 - (h === "Quick Links" ? 6 : 0) - 9956), fontSize: fs(l === "Blockchain Development" ? 15 : 20, 13), opacity: 0.9 }}>{l}</a>)}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 lg:block" style={{ marginTop: 18 }}>
          <a href="mailto:inquiry@cyfersoft.com" className="ab" style={{ ...pos(153, 10887 - 9956), fontSize: fs(19, 13), margin: 0 }}>inquiry@cyfersoft.com</a>
          <a href="tel:+19092456669" className="ab" style={{ ...pos(400, 10887 - 9956), fontSize: fs(19, 13), margin: 0 }}>+1 909 245 6669</a>
        </div>
        <div className="flex flex-wrap gap-3 lg:block" style={{ marginTop: 12 }}>
          <T x={1116} y={10983 - 9956} w={340} s={20} min={12}>©2025 Cyfersoft. All Rights Reserved.</T>
          <a href="#top" className="ab" style={{ ...pos(1483, 10983 - 9956), fontSize: fs(20, 12), margin: 0 }}>Privacy Policy</a>
          <a href="#top" className="ab" style={{ ...pos(1639, 10983 - 9956), fontSize: fs(20, 12), margin: 0 }}>Legal Information</a>
        </div>
      </Sec>
    </div>
  );
}
