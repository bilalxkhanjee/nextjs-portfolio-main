"use client";
import { useState } from "react";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/700.css";

// Coded from the "Frame 2" Figma design (True To You Transitions — life coaching for women,
// Judith Brysk, MD). Photography, icons, cards, buttons and the circular badge are the design itself
// captured with text hidden; all copy, nav, pricing, FAQ accordion and both forms are live code.
const A = (f) => `/live/true-to-you/${f}`;
const NAVY = "#1a3948";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const PJ = { fontFamily: "'Plus Jakarta Sans', sans-serif" };
const H = { ...PJ, fontWeight: 600, lineHeight: 1.25, color: "#111", letterSpacing: "-.01em" };
const CSS = `
.ty{--u:calc(min(100vw,1920px)/1920);font-family:Inter,system-ui,sans-serif;color:#222;background:#fff;overflow-x:hidden}
.ty .sec{position:relative}
.ty .layer{padding:24px 20px 36px}
.ty .ab{display:block}.ty .ab+.ab{margin-top:14px}
.ty .btn{position:relative;display:inline-block;white-space:nowrap;color:#fff}
.ty .fld{width:100%;background:transparent;outline:none;font-size:${fs(15, 14)}}
@media(min-width:1024px){
  .ty .layer{position:absolute;inset:0;padding:0}
  .ty .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .ty .ab.c{left:0;right:0;text-align:center}
  .ty .btn::before{content:"";position:absolute;inset:-12px -40px -12px -24px}
  .ty .mob{display:none!important}
  .ty .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0 ${u(16)};border:0}
}
@media(max-width:1023px){
  .ty .ab.c{text-align:center}.ty .dsk{display:none!important}
  .ty .btn{background:${NAVY};padding:10px 22px}
  .ty .fld{border:1px solid #ddd;border-radius:8px;padding:10px 12px;margin-top:6px}
  .ty .card{background:#fff;border:1px solid #e6e6e6;border-radius:16px;padding:18px}
}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Btn = ({ x, y, href, children, s = 16 }) => <a href={href} className="ab btn" style={{ ...pos(x, y), fontSize: fs(s, 13) }}>{children}</a>;
const Eye = ({ x = 0, y, c, children }) => <p className={`ab uppercase ${c ? "c" : ""}`} style={{ ...pos(x, y), fontSize: fs(16, 11), color: NAVY }}>{children}</p>;
const NAV = [["Home", "#top", 650], ["Define Transitions", "#services", 732], ["Define Living Authentic Life", "#mind", 901], ["Bio", "#bio", 1140], ["Mind MoviesTM", "#mind", 1201], ["Services", "#services", 1351], ["Blog/Articles", "#blogs", 1452], ["Packages", "#packages", 1587], ["Contact", "#contact", 1697]];
const LOREM = "Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";
const SHORT = "Lorem Ipsum is simply dummy text of the printing and typesetting industry.";
const PLANS = [
  { x: 309, ty: 310, fx: 334, title: "Foundation Wellness Package", sub: "The Vitality Consult", price: "25", sel: [424, 925], f: [[524, "Personalized health & lifestyle assessment"], [561, "Hormonal health and cycle education"], [598, "Nutrition and wellness guidance for life transitions"], [652, "Stress and emotional wellbeing support"], [689, "4 one-on-one coaching sessions per month"], [726, "Email support between sessions"], [763, "Customized wellness action plan"]] },
  { x: 786, ty: 318, fx: 811, title: "Transition & Transformation Package", sub: "The Anatomy of Change", price: "45", sel: [901, 959], f: [[527, "Comprehensive women’s health evaluation"], [564, "Support for major life stages"], [601, "Mental and emotional resilience coaching"], [638, "Hormone balance and symptom management strategies"], [692, "8 bi-weekly private coaching sessions"], [729, "Progress tracking and milestone planning"], [766, "Priority messaging and resource library access"]] },
  { x: 1262, ty: 310, fx: 1287, title: "Premium Total Life Alignment Package", sub: "The Concierge Partnership", price: "60", sel: [1377, 925], f: [[500, "Fully customized health, mindset, and lifestyle transformation program"], [554, "Advanced hormonal and reproductive health coaching"], [608, "Career, motherhood, and identity transition support"], [662, "Weekly private coaching sessions"], [699, "24/7 priority communication access"], [736, "Personalized nutrition, fitness, and self-care roadmap"], [790, "Guided journaling, meditation, and habit-building tools"], [844, "Ongoing progress monitoring and long-term wellness strategy"]] },
];
const FAQ = ["Is Life Coaching Suitable For Everyone?", "Can live transition Coaching Help With Work-life Balance?", "How Do I Choose The Right Life Coach?", "How Can Business Coaching Benefit My Company?", "When Is It Time To Bring Employees On Board?", "What Are The Steps To Start A Business?", "How Do I Register My Business Name?"];

export default function TrueToYou() {
  const [menu, setMenu] = useState(false);
  const [faq, setFaq] = useState(0);
  const [sent, setSent] = useState(false);
  const [sub, setSub] = useState(false);
  return (
    <div className="ty" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-[#d7e3e1] px-5 py-3">
        <a href="#top" style={{ ...PJ, fontWeight: 600, fontSize: 19, color: "#111" }}>True To You Transitions</a>
        <button onClick={() => setMenu(!menu)} className="px-4 py-2 text-sm text-white" style={{ background: NAVY }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 bg-white p-5 shadow-lg">{NAV.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Life coach portrait">
        <p className="ab dsk" style={{ ...pos(170, 39), ...PJ, fontWeight: 600, fontSize: fs(20, 13), color: "#111" }}>We Are Social:</p>
        <a href="tel:+000123456789" className="ab dsk" style={{ ...pos(1352, 40), ...PJ, fontSize: fs(18, 12), color: "#111" }}>+000-123456789</a>
        <a href="mailto:sample@gmail.com" className="ab dsk" style={{ ...pos(1580, 41), ...PJ, fontSize: fs(18, 12), color: "#111" }}>sample@gmail.com</a>
        <a href="#top" className="ab dsk" style={{ ...pos(160, 115), ...PJ, fontWeight: 600, fontSize: fs(35, 20), color: "#111", letterSpacing: "-.02em" }}>True To You Transitions</a>
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk hover:underline" style={{ ...pos(x, 127), ...PJ, fontSize: fs(16, 11), color: "#111" }}>{l}</a>)}
        <Eye x={162} y={299}>Life Coach For Women</Eye>
        <h1 className="ab" style={{ ...pos(162, 329, 803), ...H, fontSize: fs(65, 30), lineHeight: 1.22 }}>Life Coaching For Personal Growth During Times Of Change.</h1>
        <p className="ab" style={{ ...pos(162, 586, 685), fontSize: fs(20, 15), lineHeight: 1.25 }}>Take advantage of life transitions to transform your life into one based on your needs and dreams.</p>
        <Btn x={179} y={696} href="#contact">Schedule an Appointment</Btn>
      </Sec>

      <Sec id="bio" img="s-bio.jpg" alt="Judith Brysk, MD with a client">
        <Eye x={160} y={281}>Bio</Eye>
        <h2 className="ab" style={{ ...pos(160, 307, 772), ...H, fontSize: fs(50, 28) }}>Judith Brysk, MD</h2>
        <p className="ab" style={{ ...pos(160, 402, 772), fontSize: fs(18, 15), lineHeight: 1.4 }}>As a medical doctor in OB/GYN for 40 years, I coached patients on their lives one day per year at a time. I mentored residents, medical students and nurse practitioner students to find their place in medicine and create work-life balance. I spent several years coaching executives and physicians on probation to progress in their careers.</p>
        <p className="ab" style={{ ...pos(160, 534, 772), fontSize: fs(18, 15), lineHeight: 1.4 }}>Since retiring from medicine, I have gotten certified in the Mind Movies TM Program for Life Coaching. My goal is to help you weather life transitions like menopause, health issues, job shifts, divorce and losses. I see these times of change as an opportunity to transform your life into something truer to the real you.</p>
        <Btn x={200} y={679} href="#services">Read More</Btn>
        {[[741, "Short-term and long-term business objectives."], [785, "Pinpoint growth opportunities or untapped markets."], [829, "Develop clear, measurable steps with deadlines."]].map(([y, t]) => <p key={y} className="ab dsk text-white" style={{ ...pos(1135, y), fontSize: fs(14, 10) }}>{t}</p>)}
      </Sec>

      <Sec id="services" img="s-services.jpg" alt="Coaching services">
        <Eye y={92} c>Services</Eye>
        <h2 className="ab c" style={{ ...pos(0, 118), ...H, fontSize: fs(50, 28) }}>Transformation &amp; Coaching Focused</h2>
        {[[206, 908, "Menopause & Meaning"], [746, 431, "Post-Career Identity"], [1285, 908, "Sandwich Generation"]].map(([x, y, t]) => (
          <div key={t} className="lg:contents mt-4 block">
            <p className="ab" style={{ ...pos(x, y, 428), fontSize: fs(28, 20), fontWeight: 700 }}>{t}</p>
            <p className="ab" style={{ ...pos(x, y + 44, 428), fontSize: fs(16, 14), lineHeight: 1.45 }}>{SHORT}</p>
            <Btn x={x + 31} y={y + 127} href="#contact" s={13}>Learn More</Btn>
          </div>
        ))}
        <div className="ab c lg:contents"><Btn x={886} y={1203} href="#services">View All Services</Btn></div>
      </Sec>

      <Sec id="mind" img="s-mind.jpg" alt="Coaching session">
        <Eye x={160} y={236}>Mind Movies TM</Eye>
        <h2 className="ab" style={{ ...pos(160, 262, 584), ...H, fontSize: fs(50, 28) }}>What Is Mind Movie TM Life Coaching?</h2>
        <p className="ab" style={{ ...pos(160, 420, 584), fontSize: fs(18, 15), lineHeight: 1.4, color: "#111" }}>A Mind Movie TM is a way to visualize the life of your dreams and see yourself consciously and subconsciously taking all the steps to get there. It helps to imprint a vision for living your best life on purpose. It also involves Brain Wave Entrainment TM to amp up your mind’s focus on making your best life become your reality.</p>
        <Btn x={191} y={590} href="#packages">Explore More</Btn>
        <a href="#mind" className="ab dsk font-bold text-white" style={{ ...pos(1074, 611), fontSize: fs(18, 12), lineHeight: 1.2 }}>Watch Our<br />Coaching Process</a>
      </Sec>

      <Sec id="packages" img="s-packages.jpg" alt="Coaching packages">
        <Eye y={85} c>Pricing</Eye>
        <h2 className="ab c" style={{ ...pos(0, 111), ...H, fontSize: fs(50, 28) }}>Packages</h2>
        <p className="ab dsk text-center text-white" style={{ ...pos(855, 239, 212), ...PJ, fontSize: fs(18, 12) }}>MOST POPULAR PLAN</p>
        {PLANS.map((p) => (
          <div key={p.title} className="lg:contents card mt-4 block" style={PJ}>
            <p className="ab" style={{ ...pos(p.x, p.ty, 351), fontSize: fs(30, 20), fontWeight: 600, color: "#1a1a1a", lineHeight: 1.2, letterSpacing: "-.02em" }}>{p.title}</p>
            <p className="ab" style={{ ...pos(p.x, p.ty + 80), fontSize: fs(21, 14), color: "#666" }}>{p.sub}</p>
            <p className="ab" style={{ ...pos(p.x + 34, p.ty + 128), fontSize: fs(48, 30), fontWeight: 500, color: "#1a1a1a", lineHeight: 1 }}><span className="mob">$</span>{p.price}<span style={{ fontSize: fs(26, 16), fontWeight: 600, marginLeft: u(8), verticalAlign: "top" }}>/per hour</span></p>
            <ul className="lg:contents mt-3 grid gap-1">
              {p.f.map(([y, t]) => <li key={t} className="ab" style={{ ...pos(p.fx, y + (p.ty === 318 ? 0 : 0), 326), fontSize: fs(16, 13), color: "#1a1a1a", lineHeight: 1.15, letterSpacing: "-.02em" }}><span className="mob">✓ </span>{t}</li>)}
            </ul>
            <a href="#contact" className="ab btn" style={{ ...pos(p.sel[0], p.sel[1]), fontSize: fs(24, 15), fontWeight: 500 }}>Select plan</a>
          </div>
        ))}
      </Sec>

      <Sec id="reviews" img="s-reviews.jpg" alt="Client testimonials">
        <Eye x={160} y={73}>Testimonials</Eye>
        <h2 className="ab" style={{ ...pos(160, 103, 900), ...H, fontSize: fs(50, 28) }}>Success Stories From Our Customers</h2>
        {[[426, "Leslie Alexander"], [1256, "Kristin Watson"]].map(([x, n]) => (
          <div key={n} className="ab" style={pos(x, 287, 484)}>
            <p style={{ fontSize: fs(18, 15), lineHeight: 1.4 }}>“{LOREM}”</p>
            <p style={{ fontSize: fs(22, 16), fontWeight: 700, marginTop: u(26) }}>{n}</p>
          </div>
        ))}
      </Sec>

      <Sec id="faq" img="s-faq.jpg" alt="Frequently asked questions">
        <Eye y={84} c>Frequently Asked Questions</Eye>
        <h2 className="ab c" style={{ ...pos(0, 113), ...H, fontSize: fs(50, 26) }}>Frequently Asked Questions (FAQs)</h2>
        {FAQ.map((q, i) => (
          <div key={q} className="ab" style={pos(337, i === 0 ? 271 : 492 + (i - 1) * 105, 1100)}>
            <button onClick={() => setFaq(faq === i ? -1 : i)} className="block w-full text-left font-bold" style={{ fontSize: fs(22, 15), color: i ? "#222" : "#111", paddingRight: u(120) }}>{q}</button>
            {(i === 0 ? faq === 0 : faq === i) && <p className={i ? "mob" : ""} style={{ fontSize: fs(16, 14), lineHeight: 1.6, marginTop: u(20), paddingRight: u(60) }}>{LOREM} {LOREM}</p>}
          </div>
        ))}
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Coach on a video call">
        <Eye x={160} y={90}>Contact Us</Eye>
        <h2 className="ab" style={{ ...pos(160, 119), ...H, fontSize: fs(50, 28) }}>Get In Touch</h2>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="lg:contents">
          {sent ? <p className="ab" style={{ ...pos(160, 260), fontSize: fs(20, 16), color: NAVY }}>Thank you — Judith will reply within one business day.</p> : <>
            {[[207, 250, "Full Name*", "text", 51], [315, 359, "Email*", "email", 51], [423, 465, "Phone No.*", "tel", 51]].map(([ly, iy, l, t, h]) => (
              <label key={l} className="block lg:contents mt-3" style={{ fontSize: fs(17, 13) }}>
                <span className="ab" style={pos(160, ly)}>{l}</span>
                <input required type={t} className="fld" style={{ ...pos(160, iy, 616), "--h": u(h) }} />
              </label>
            ))}
            <label className="block lg:contents mt-3" style={{ fontSize: fs(17, 13) }}>
              <span className="ab" style={pos(160, 531)}>Message*</span>
              <textarea rows={4} className="fld resize-none" style={{ ...pos(160, 574, 616), "--h": u(141), paddingTop: u(12) }} />
            </label>
            <button className="ab btn mt-4" style={{ ...pos(185, 742), fontSize: fs(16, 13) }}>Send Message</button>
          </>}
        </form>
      </Sec>

      <Sec id="blogs" img="s-blogs.jpg" alt="Insights and updates">
        <Eye x={160} y={76}>Blogs/Articles</Eye>
        <h2 className="ab" style={{ ...pos(160, 102), ...H, fontSize: fs(50, 28) }}>Insights &amp; Updates</h2>
        <Btn x={1602} y={109} href="#blogs">View All Blogs</Btn>
        {[160, 715, 1262].map((x) => (
          <div key={x} className="lg:contents mt-5 block">
            <p className="ab" style={{ ...pos(x, 587), fontSize: fs(18, 14), color: "#111" }}>Mar 12, 2025</p>
            <p className="ab" style={{ ...pos(x, 635, 480), fontSize: fs(22, 17), fontWeight: 700, lineHeight: 1.2, color: "#111" }}>Clearing Business Coaching Doubts for Confident Growth Today</p>
            <p className="ab" style={{ ...pos(x, 714, 480), fontSize: fs(18, 14), lineHeight: 1.4, color: "#111" }}>{LOREM}</p>
            <Btn x={x + 23} y={847} href="#blogs" s={13}>Keep Reading</Btn>
          </div>
        ))}
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Footer">
        <p className="ab" style={{ ...pos(160, 138), ...PJ, fontWeight: 600, fontSize: fs(35, 22), color: "#111", letterSpacing: "-.02em" }}>True To You Transitions</p>
        <p className="ab" style={{ ...pos(160, 207, 476), fontSize: fs(18, 14), lineHeight: 1.4 }}>{LOREM}</p>
        <div className="ab flex gap-8 lg:contents" style={PJ}>
          <div className="ab whitespace-nowrap" style={pos(160, 362)}><p style={{ fontSize: fs(24, 16), fontWeight: 600 }}>Phone Number</p><a href="tel:+000123456789" style={{ fontSize: fs(18, 14) }}>+000 - 123456789</a></div>
          <div className="ab whitespace-nowrap" style={pos(384, 362)}><p style={{ fontSize: fs(24, 16), fontWeight: 600 }}>Email Address</p><a href="mailto:support@example.com" style={{ fontSize: fs(18, 14) }}>support@example.com</a></div>
        </div>
        <p className="ab" style={{ ...pos(740, 138, 378), ...PJ, fontSize: fs(24, 16), fontWeight: 600, lineHeight: 1.2 }}>Stay Updated With Our Latest News</p>
        {sub ? <p className="ab" style={{ ...pos(740, 245), color: NAVY, fontWeight: 600 }}>Subscribed — thank you!</p> :
          <form onSubmit={(e) => { e.preventDefault(); setSub(true); }} className="lg:contents mt-3 flex gap-2">
            <input type="email" required placeholder="Your mail address" className="fld" style={{ ...pos(740, 238, 270), "--h": u(49), ...PJ }} />
            <button className="ab btn" style={{ ...pos(1030, 245), fontSize: fs(16, 13) }}>Submit</button>
          </form>}
        <p className="ab dsk" style={{ ...pos(740, 313), ...PJ, fontSize: fs(16, 12) }}>We Are Social:</p>
        {[[1221, "Quick Links", NAV.map(([l, h]) => [l, h])], [1578, "Resources", [["Privacy Policy", "#"], ["Terms & Conditions", "#"]]]].map(([x, t, ls]) => (
          <div key={t} className="ab" style={{ ...pos(x, 138), ...PJ }}>
            <p style={{ fontSize: fs(24, 16), fontWeight: 600 }}>{t}</p>
            <div className="grid" style={{ marginTop: u(26), rowGap: u(17), fontSize: fs(18, 14) }}>{ls.map(([l, h]) => <a key={l} href={h} className="hover:underline">{l}</a>)}</div>
          </div>
        ))}
        <p className="ab c" style={{ ...pos(0, 672), fontSize: fs(18, 12), ...PJ }}>©2026 <b>True To You Transitions</b>. All Rights Reserved.</p>
      </Sec>
    </div>
  );
}
