"use client";
import { useState } from "react";
import "@fontsource/syne/500.css";
import "@fontsource/syne/600.css";
import "@fontsource/syne/700.css";
import "@fontsource/aleo/300.css";
import "@fontsource/archivo/700.css";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/700.css";

// Coded from "Frame 2147226962" in the Figma file (Brain Injury Neurodevelopment Consulting, LLC —
// Dr. Brenda Eagan-Johnson). Photography, the 3D brain, cards, icons, pills and the ABOUT ME lockup are
// the design itself captured with text hidden; copy, nav, sliders, FAQ accordion and forms are live code.
const A = (f) => `/live/brenda-eagan-johnson/${f}`;
const BLUE = "#4c6fb8";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const SY = { fontFamily: "Syne, sans-serif", fontWeight: 700, lineHeight: 1.15 };
const AL = { fontFamily: "Aleo, serif", fontWeight: 300 };
const CSS = `
.bej{--hc:#fff;--lc:#fff;--hc2:#fff;--q0:#fff;--bb:transparent;--u:calc(min(100vw,1920px)/1920);font-family:Aleo,Georgia,serif;color:#111;background:#fff;overflow-x:hidden}
.bej .sec{position:relative}
.bej .layer{padding:24px 20px 36px}
.bej .ab{display:block}.bej .ab+.ab{margin-top:14px}
.bej .lnk{position:relative;display:inline-block;white-space:nowrap}
.bej .fld{width:100%;background:transparent;outline:none;font-size:${fs(16, 14)}}
@media(min-width:1024px){
  .bej .layer{position:absolute;inset:0;padding:0}
  .bej .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .bej .ab.c{left:0;right:0;text-align:center}
  .bej .lnk::before{content:"";position:absolute;inset:-16px -60px}
  .bej .mob{display:none!important}
  .bej .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0 ${u(16)};border:0}
}
@media(max-width:1023px){
  .bej .ab.c{text-align:center}.bej .dsk{display:none!important}
  .bej .lnk{border:1px solid currentColor;border-radius:999px;padding:9px 22px}
  .bej{--hc:#111;--lc:#4c6fb8;--hc2:#111;--q0:#111;--bb:#4c6fb8}
  .bej .onb{background:${BLUE};color:#fff;border-radius:16px;padding:18px}
  .bej .fld{border:1px solid #ccc;border-radius:8px;padding:10px 12px;margin-top:6px;display:block}
}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const L = ({ x, y, href, c = "#fff", s = 18, children }) => <a href={href} className="ab lnk" style={{ ...pos(x, y), ...AL, fontSize: fs(s, 13), color: c }}>{children}</a>;
const NAV = [["Home", "#top", 529], ["About Me", "#about", 628], ["Services", "#expertise", 759], ["Case Studies", "#cases", 876], ["Appearances", "#awards", 1026], ["Media", "#blogs", 1172], ["Blogs", "#blogs", 1273]];
const SHORT = "Lorem Ipsum is simply dummy text of the printing and typesetting industry.";
const LOREM = "Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";
const EXP = [[914, 297, "Identification of Pre- & Post-Brain Injury Changes,"], [1363, 297, "Brain Injury-Related Education & Transition Planning"], [914, 664, "Identification of pre & Post- Brain Injury"], [1363, 664, "Brain Injury related education & transition Planning"], [914, 1031, "School District concussion managemnt oilicies"], [1363, 1031, "Education case management for students with brain  injury"]];
const AWARDS = [[198, "🧠 Robert D. Voogt Founder’s Award", "📅 April 2016", "📍 Mercer & Lawrence County"], [603, "👑 Athena Leader Award Nominee", "📅 September 2022", "📍 Awarded by North American Brain Injury Society & the Robert D. Voogt Family"], [1009, "🎓 Friend of Education Award (6th Annual)", "📅 April 2013", "📍 Midwestern Intermediate Unit #4 (Lawrence, Mercer & Butler PA)"], [1414, "🏅 Brain Injury Award of Excellence", "📅 April 2014", "📍 Awarded by the Acquired Brain Injury Network of Pennsylvania"]];
const REVIEWS = [["John Doe", "Best Doctor Ever"], ["Maria L.", "Truly life-changing"], ["Kevin R.", "Expert & compassionate"]];

export default function BrendaEaganJohnson() {
  const [menu, setMenu] = useState(false);
  const [r, setR] = useState(0);
  const [faq, setFaq] = useState(0);
  const [sent, setSent] = useState(false);
  const [sub, setSub] = useState(false);
  return (
    <div className="bej" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3 text-white" style={{ background: BLUE }}>
        <a href="#top" style={{ ...SY, fontSize: 17 }}>Brenda Eagan Johnson</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full border border-white px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-2xl p-5" style={{ background: BLUE }}>{[...NAV, ["Contact Us", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="3D brain illustration">
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk text-white hover:underline" style={{ ...pos(x, 51), ...AL, fontSize: fs(18, 12) }}>{l}</a>)}
        <a href="#contact" className="ab dsk lnk text-white" style={{ ...pos(1613, 60), ...AL, fontSize: fs(18, 12) }}>Contact Us</a>
        <h1 className="ab c text-[#4c6fb8] lg:text-white lg:px-[calc(266*var(--u))]" style={{ ...pos(0, 267), ...SY, fontSize: fs(80, 30) }}>Brain Injury Neurodevelopment Consulting, LLC</h1>
        <p className="ab" style={{ ...pos(160, 483, 434), ...AL, fontSize: fs(20, 15), lineHeight: 1.9, color: "var(--hc)" }}>Investigates Clinical &amp; Functional Aspects of Education &amp; Traumatic Brain Injury &amp; Other Forms of Neurotrauma</p>
        <L x={220} y={643} href="#about" c="var(--lc)">Read More</L>
        <a href="#contact" className="ab onb text-center lg:text-white" style={{ ...pos(1395, 546, 331) }}>
          <span className="block" style={{ ...SY, fontSize: fs(35, 22) }}>Book Me</span>
          <span className="block uppercase" style={{ ...AL, fontSize: fs(18, 12), marginTop: u(12), padding: `0 ${u(37)}` }}>For your next conference oe event</span>
        </a>
        <a href="#blogs" className="ab onb text-center lg:text-white" style={{ ...pos(1401, 779, 317), ...SY, fontSize: fs(35, 22) }}>Listen to me as a speaker</a>
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="Dr. Brenda Eagan-Johnson in a classroom">
        <h2 className="ab c lg:px-[calc(216*var(--u))]" style={{ ...pos(0, 58), ...SY, fontSize: fs(50, 24), color: BLUE, lineHeight: 1.12 }}>Investigates Clinical &amp; Functional Aspects of Education &amp; Transition After Traumatic Brain Injury &amp; Other Forms of Neurotrauma.</h2>
        <p className="ab" style={{ ...pos(1020, 668), fontFamily: "'Bebas Neue'", fontSize: fs(47, 30), color: BLUE }}>Dr. Brenda Eagan-Johnson</p>
        <p className="ab" style={{ ...pos(1020, 735, 634), ...AL, fontSize: fs(20, 15), lineHeight: 1.9 }}>Dr. Brenda Eagan-Johnson, CBIST-AP specializes in the current and future cognitive, learning, socio-emotional, physical, &amp; behavioral aspects of all types &amp; severities of pediatric brain injury, with over two decades of experience. Dr. Eagan-Johnson focuses on identifying the strengths &amp; deficit areas of clinical &amp; functional skills in children, teens, &amp; young adults through college-age after brain injury.</p>
        <L x={1077} y={1011} href="#expertise" c="var(--lc)">Learn More</L>
      </Sec>

      <Sec id="expertise" img="s-expertise.jpg" alt="Areas of expertise">
        <h2 className="ab text-[#4c6fb8] lg:text-white lg:text-center" style={{ ...pos(213, 130, 383), ...SY, fontSize: fs(60, 30) }}>Expertise in</h2>
        <L x={281} y={239} href="#expertise" c="var(--lc)">View All</L>
        {EXP.map(([x, y, t]) => (
          <div key={t} className="ab onb" style={{ ...pos(x, y, 375), color: "#fff" }}>
            <p style={{ fontFamily: "Syne", fontWeight: 600, fontSize: fs(24, 17), lineHeight: 1.2 }}>{t}</p>
            <p className="truncate" style={{ ...AL, fontSize: fs(20, 14), marginTop: u(8), opacity: 0.85 }}>{SHORT}</p>
          </div>
        ))}
      </Sec>

      <Sec id="reviews" img="s-reviews.jpg" alt="Doctor with a client">
        <h2 className="ab" style={{ ...pos(1105, 110, 596), ...SY, fontSize: fs(60, 30), lineHeight: 1.05 }}>Reflections from our clients</h2>
        <p className="ab" style={{ ...pos(1105, 296), fontFamily: "Archivo", fontWeight: 700, fontSize: fs(65, 36), color: "#1f1f20", lineHeight: 1 }}>4.8</p>
        <p className="ab dsk" style={{ ...pos(1207, 329), fontFamily: "Archivo", fontSize: fs(13, 10), color: "#1f1f20" }}>2,688 reviews</p>
        <p className="ab" style={{ ...pos(1380, 319), ...SY, fontSize: fs(27, 18), color: "#151515" }}>{REVIEWS[r][1]}</p>
        <p className="ab" style={{ ...pos(1105, 398, 585), ...AL, fontSize: fs(16, 14), lineHeight: 1.9 }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.</p>
        <p className="ab" style={{ ...pos(1169, 592), fontFamily: "'Hanken Grotesk', sans-serif", fontSize: fs(21, 15), color: "#1f1f20" }}>{REVIEWS[r][0]}</p>
        <button aria-label="Previous" onClick={() => setR((r + 2) % 3)} className="ab dsk rounded-full" style={{ ...pos(1570, 798), width: u(48), height: u(48) }} />
        <button aria-label="Next" onClick={() => setR((r + 1) % 3)} className="ab dsk rounded-full" style={{ ...pos(1640, 792), width: u(60), height: u(60) }} />
      </Sec>

      <Sec id="cases" img="s-cases.jpg" alt="Case studies with children and families">
        <h2 className="ab" style={{ ...pos(926, 133, 833), ...SY, fontSize: fs(60, 28), color: "var(--hc2)" }}>Explore Our Case Studies</h2>
        <p className="ab" style={{ ...pos(925, 517, 677), ...AL, fontSize: fs(20, 15), lineHeight: 1.9, color: "var(--hc2)" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.</p>
        <a href="#cases" className="ab underline" style={{ ...pos(925, 721), ...AL, fontSize: fs(20, 15), color: "var(--hc2)" }}>Explore in Details</a>
      </Sec>

      <Sec id="awards" img="s-awards.jpg" alt="Awards">
        <h2 className="ab c" style={{ ...pos(0, 65), ...SY, fontSize: fs(60, 30) }}>Awards</h2>
        {AWARDS.map(([x, t, d, l]) => (
          <div key={t} className="ab rounded-2xl bg-[#ebebeb] p-4 lg:bg-transparent lg:p-0" style={pos(x, 188, 307)}>
            <p style={{ ...SY, fontSize: fs(24, 17), lineHeight: 1.3 }}>{t}</p>
            <p style={{ ...AL, fontSize: fs(21, 15), marginTop: u(28) }}>{d}</p>
            <p style={{ ...AL, fontSize: fs(21, 15), marginTop: u(10), lineHeight: 1.35 }}>{l}</p>
          </div>
        ))}
      </Sec>

      <Sec id="blogs" img="s-blogs.jpg" alt="Blog posts">
        <h2 className="ab c text-[#4c6fb8] lg:text-white" style={{ ...pos(0, 93), ...SY, fontSize: fs(60, 30) }}>Blogs</h2>
        {[325, 774, 1223].map((x) => (
          <div key={x} className="ab onb" style={{ ...pos(x, 481, 373), color: "#fff" }}>
            <p className="uppercase" style={{ ...AL, fontSize: fs(20, 13) }}>August 2026</p>
            <p style={{ fontFamily: "Syne", fontWeight: 600, fontSize: fs(24, 17), marginTop: u(16) }}>Lorem Ipsum is simply dummy</p>
            <p style={{ ...AL, fontSize: fs(20, 14), lineHeight: 1.2, marginTop: u(14) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            <a href="#blogs" className="inline-block" style={{ ...AL, fontSize: fs(20, 14), marginTop: u(22) }}>Read more</a>
          </div>
        ))}
        <L x={925} y={802} href="#blogs" c="var(--lc)">View All</L>
      </Sec>

      <Sec id="contact" img="s-faq.jpg" alt="Contact form and FAQs">
        <h2 className="ab c lg:px-[calc(305*var(--u))]" style={{ ...pos(0, 140), ...SY, fontSize: fs(60, 26) }}>Got more questions? we’re here to help!</h2>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="lg:contents mt-4 block rounded-2xl bg-[#f3f3f3] p-4">
          <p className="ab" style={{ ...pos(200, 273, 705), ...SY, fontSize: fs(40, 22) }}>Just fill out a form - we’re here to help with your questions!</p>
          {sent ? <p className="ab" style={{ ...pos(200, 460), ...AL, fontSize: fs(22, 16), color: BLUE }}>Thank you — Dr. Eagan-Johnson will be in touch.</p> : <>
            {[[422, 464, "Full Name*", "text"], [532, 574, "Email*", "email"], [642, 684, "Phone No.*", "tel"]].map(([ly, iy, l, t]) => (
              <label key={l} className="block lg:contents mt-3">
                <span className="ab" style={{ ...pos(200, ly), ...AL, fontSize: fs(20, 14) }}>{l}</span>
                <input required type={t} className="fld" style={{ ...pos(200, iy, 705), "--h": u(52) }} />
              </label>
            ))}
            <label className="block lg:contents mt-3">
              <span className="ab" style={{ ...pos(200, 752), ...AL, fontSize: fs(20, 14) }}>Message*</span>
              <textarea rows={4} className="fld resize-none" style={{ ...pos(200, 796, 705), "--h": u(192), paddingTop: u(12) }} />
            </label>
            <button className="ab lnk text-white" style={{ ...pos(276, 1025), ...AL, fontSize: fs(18, 14), background: "var(--bb)" }}>Submit</button>
          </>}
        </form>
        {[279, 500, 605, 710, 815, 920, 1025].map((y, i) => (
          <div key={y} className={`ab ${i === 0 ? "" : ""}`} style={pos(1004, y, 700)}>
            <button onClick={() => setFaq(faq === i ? -1 : i)} className="block w-full text-left" style={{ fontFamily: "Syne", fontWeight: 600, fontSize: fs(24, 16), color: i === 0 ? "var(--q0)" : "#111" }}>Lorem Ipsum has been the industry</button>
            {faq === i && <p className={i ? "mob" : ""} style={{ fontFamily: "Inter", fontSize: fs(16, 14), lineHeight: 1.55, marginTop: u(30), paddingRight: u(52), color: i === 0 ? "var(--q0)" : "#111" }}>{LOREM}</p>}
          </div>
        ))}
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Footer">
        <div className="onb lg:contents grid gap-5">
          <p className="ab text-white" style={{ ...pos(160, 192, 476), fontFamily: "Inter", fontWeight: 700, fontSize: fs(28, 20) }}>Brenda Eagan Johnson</p>
          <p className="ab text-white" style={{ ...pos(160, 247, 476), ...AL, fontSize: fs(18, 14), lineHeight: 1.7 }}>{LOREM}</p>
          <div className="ab text-white" style={pos(160, 434)}><p style={{ fontFamily: "Syne", fontWeight: 600, fontSize: fs(24, 16) }}>Phone number</p><a href="tel:+000123456789" style={{ ...AL, fontSize: fs(18, 14), display: "block", marginTop: u(24) }}>+000 - 123456789</a></div>
          <div className="ab text-white" style={pos(393, 434)}><p style={{ fontFamily: "Syne", fontWeight: 600, fontSize: fs(24, 16) }}>Email address</p><a href="mailto:support@example.com" style={{ ...AL, fontSize: fs(18, 14), display: "block", marginTop: u(24) }}>support@example.com</a></div>
          <p className="ab text-white" style={{ ...pos(740, 67, 418), fontFamily: "Syne", fontWeight: 600, fontSize: fs(24, 16) }}>Stay updated with our latest News</p>
          {sub ? <p className="ab text-white" style={pos(740, 150)}>Subscribed — thank you!</p> :
            <form onSubmit={(e) => { e.preventDefault(); setSub(true); }} className="lg:contents flex gap-2">
              <input type="email" required placeholder="Your mail address" className="fld rounded-full bg-white" style={{ ...pos(740, 141, 240), "--h": u(40), ...AL, color: BLUE }} />
              <button className="ab lnk text-white" style={{ ...pos(1018, 154), ...AL, fontSize: fs(16, 13) }}>Subscribe</button>
            </form>}
          <p className="ab dsk text-white" style={{ ...pos(740, 210), ...AL, fontSize: fs(18, 13) }}>We Are Social:</p>
          {[[1221, "Quick Links", [["Home", "#top"], ["My Articles", "#blogs"], ["My Awards", "#awards"], ["About Me", "#about"], ["Education", "#expertise"], ["Brain Injuries", "#expertise"]]], [1578, "Resources", [["Privacy Policy", "#"], ["Terms & Conditions", "#"]]]].map(([x, t, ls]) => (
            <div key={t} className="ab text-white" style={pos(x, 67)}>
              <p style={{ fontFamily: "Syne", fontWeight: 600, fontSize: fs(24, 16) }}>{t}</p>
              <div className="grid" style={{ marginTop: u(36), rowGap: u(26), ...AL, fontSize: fs(18, 14) }}>{ls.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</div>
            </div>
          ))}
          <p className="ab c text-white" style={{ ...pos(0, 622), fontFamily: "Inter", fontSize: fs(18, 12) }}>©2026 <b>Brenda Eagan Johnson</b>. All Rights Reserved.</p>
        </div>
      </Sec>
    </div>
  );
}
