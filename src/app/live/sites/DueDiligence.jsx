"use client";
import { useState } from "react";
import "@fontsource/urbanist/400.css";
import "@fontsource/urbanist/500.css";
import "@fontsource/urbanist/600.css";
import "@fontsource/urbanist/700.css";
import "@fontsource/work-sans/400.css";
import "@fontsource/work-sans/700.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";

// Coded from "Slide 4" (Due Diligence Specialist) in the Figma file. Photography, logos, icons, cards,
// pills, pinned fact cards and the footer form fields are the design itself captured with text hidden;
// headings, copy, navigation, stats, services, testimonial and contact details are live code.
const A = (f) => `/live/due-diligence/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const NAVY = "#0e115d";
const CSS = `
.ddx{--u:calc(min(100vw,1920px)/1920);font-family:Urbanist,sans-serif;color:#111;background:#fff;overflow-x:hidden}
.ddx .sec{position:relative}
.ddx .ft p{letter-spacing:0!important}
.ddx .layer{padding:24px 20px 36px}
.ddx .ab{display:block}.ddx .ab+.ab{margin-top:12px}
.ddx .row{display:flex;flex-wrap:wrap;gap:10px 18px}.ddx .row>.ab{margin:0}
.ddx .grp>.ab+.ab{margin-top:6px}
.ddx .fld{width:100%;background:#fff;border:1px solid #ddd;border-radius:8px;padding:12px;margin-top:10px;font:inherit;display:block}
.ddx .pill{display:inline-block;padding:12px 22px;border-radius:999px;background:${NAVY};color:#fff;margin-top:14px}
@media(min-width:1024px){
  .ddx .layer{position:absolute;inset:0;padding:0}
  .ddx .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .ddx .ab.c{left:0;right:0;text-align:center}
  .ddx .ab.cw{left:var(--x);text-align:center}
  .ddx .row,.ddx .grp{display:block}
  .ddx .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);margin:0;border:0;border-radius:8px;background:transparent;padding:0 ${u(20)};outline:none}
  .ddx .pill{background:transparent;padding:0;border-radius:0}
  .ddx .mob{display:none!important}
}
@media(max-width:1023px){
  .ddx .ab.c,.ddx .ab.cw{text-align:center}.ddx .dsk{display:none!important}
  .ddx .dark{background:#1f2433;color:#fff}
  .ddx .dark .mw{color:#fff!important}
}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children, cls = "" }) {
  return <section id={id} className={`sec ${cls}`}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 500, c, cls = "", lh = 1.3, st = {}, as: Tag = "p", children }) => (
  <Tag className={`ab ${cls}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh, letterSpacing: s <= 22 ? ".05em" : 0, ...st }}>{children}</Tag>
);
const Pill = ({ x, y, href = "#contact", c = "#fff", children }) => (
  <a href={href} className="ab pill uppercase" style={{ ...pos(x, y), fontSize: fs(15, 12), fontWeight: 600, color: c, letterSpacing: ".02em" }}>{children}</a>
);
const NAV = [["Home", "#top", 771], ["About Us", "#about", 858], ["Services Overview", "#services", 983], ["Contact", "#contact", 1227]];
const STATS = [["8.9K", "Our Cases", "Handles", 270, 409], ["1.8K", "Our Client", "Served", 683, 807], ["4.9+", "Our success", "Rate", 1097, 1238], ["45+", "Our Cases", "Handles", 1511, 1641]];
const SERVICES = [
  ["Background Investigations", "Comprehensive background checks for high-value hires, legal adversaries, and pre-deal vetting. Our…", 225, 2955],
  ["International Due Diligence", "We perform cross-border investigations using vetted networks, foreign language researchers…", 746, 2967],
  ["Cryptocurrency Investigations", "Our tools trace cryptocurrency assets involved in fraud, divorce, or insolvency. Reports…", 1266, 2967],
  ["Litigation Support & Intelligence", "Confidential field investigations and intelligence gathering to support discovery, settlement strategy, or…", 1787, 2967],
];

export default function DueDiligence() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="ddx" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3 text-white" style={{ background: "#111a2e" }}>
        <a href="#top" className="font-semibold tracking-wide">DUE DILIGENCE SPECIALIST</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full border border-white px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5" style={{ background: "#1f2433" }}>{[...NAV, ["Book a Consultation", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Investigator in his office in front of an evidence board" cls="dark">
        <div className="dsk">
          <T x={442} y={58} s={16} wt={700} c="#fff" st={{ fontFamily: "'Work Sans',sans-serif" }}>Phone:</T>
          <a href="tel:+19548608055" className="ab text-white" style={{ ...pos(442, 82), fontSize: fs(16, 11), fontFamily: "'Work Sans',sans-serif" }}>+954 860-8055</a>
          {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab uppercase text-white hover:opacity-80" style={{ ...pos(x, 70), fontSize: fs(15, 11), fontWeight: 600 }}>{l}</a>)}
          <a href="#contact" className="ab uppercase" style={{ ...pos(1539, 70), fontSize: fs(15, 11), fontWeight: 600, color: NAVY }}>Book a Consultation</a>
        </div>
        <T as="h1" x={160} y={334} w={716} s={80} min={34} wt={600} c="#fff" cls="mw" lh={1.2}>Corporate and Legal Investigations</T>
        <T x={160} y={509} w={587} s={18} min={14} c="#fff" cls="mw">Professional investigative solutions to uncover risks, fraud, and compliance issues—delivering actionable insights with legal precision. Protect your business with confidence.</T>
        <Pill x={200} y={607} href="#about">Read More</Pill>
      </Sec>

      <Sec id="intro" img="s-stats.jpg" alt="Due Diligence Specialists key figures">
        <T x={159} y={1021 - 940} s={22} min={14} wt={600}>{"// Due Diligence Specialists™"}</T>
        <T as="h2" x={159} y={1051 - 940} w={803} s={55} min={28} wt={600} lh={1.15}>Uncovering Financial Truths. Protecting Your Legal Strategy.</T>
        <T x={159} y={1198 - 940} w={803} s={18} min={14}>We provide litigation-grade intelligence to attorneys, law firms, and high-net-worth clients worldwide. From asset discovery to cross-border investigations, our mission is clear: deliver the facts you need to win.</T>
        <Pill x={199} y={1315 - 940}>Let’s Talk. Your case deserves more than assumptions, it deserves facts.</Pill>
        <div className="row" style={{ alignItems: "flex-start" }}>
          <T x={1297} y={1167 - 940 - 12} s={63} min={34} wt={600} c="#111573" lh={1}>23</T>
          <T x={1358} y={1122 - 940 - 12} s={63} min={34} wt={600} c="#111573" lh={1}>+</T>
          <div className="grp">
            <T x={1420} y={1134 - 940} s={28} min={18} wt={600}>{"// Years Experence"}</T>
            <T x={1420} y={1195 - 940} w={339} s={18} min={14}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</T>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:block" style={{ marginTop: 18 }}>
          {STATS.map(([n, a, b, nx, lx]) => (
            <div key={nx} className="row" style={{ alignItems: "center" }}>
              <T x={nx} y={1462 - 940 - 10} s={63} min={30} wt={600} lh={1}>{n}</T>
              <T x={lx} y={1459 - 940} s={18} min={12} lh={1.2}>{a}<br />{b}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="Who we are — the investigative team">
        <T x={208} y={1732 - 1602} s={22} min={14} wt={600}>{"// About Us"}</T>
        <T as="h2" x={208} y={1762 - 1602} s={55} min={28} wt={600} lh={1.15}>Who We Are</T>
        <T x={208} y={1913 - 1602} w={721} s={18} min={14}>Led by Dr. Jacques Houssou, Ph.D., an expert in public policy, financial investigations, and international due diligence, our agency has earned the trust of attorneys, corporate counsel, and fiduciaries across the U.S. and abroad.</T>
        <T x={208} y={2003 - 1602} s={22} min={15} wt={700} cls="uppercase">We specialize in:</T>
        <Pill x={248} y={2270 - 1602}>Contact us</Pill>
      </Sec>

      <Sec id="services" img="s-services.jpg" alt="Investigation services">
        <T x={0} y={2512 - 2432} s={22} min={14} wt={600} cls="c">{"// Services"}</T>
        <T as="h2" x={0} y={2542 - 2432} s={55} min={28} wt={600} cls="c" lh={1.15}>What We Do</T>
        <T x={374} y={2618 - 2432} w={1173} s={18} min={14} cls="cw">At Due Diligence Specialists, we provide intelligence solutions tailored for legal professionals, financial institutions, and international clients navigating high-risk, high-stakes situations. Our approach combines investigative precision with legal admissibility, ensuring that every finding is actionable, verifiable, and defensible in court or regulatory settings.</T>
        <div className="grid gap-4 lg:block" style={{ marginTop: 16 }}>
          {SERVICES.map(([t, d, x, y]) => (
            <div key={t} className="grp rounded-2xl bg-white p-4 shadow-sm lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none">
              <T as="h3" x={x} y={y - 2432} w={430} s={28} min={18} wt={600}>{t}</T>
              <T x={x} y={y + 65 - 2432} w={428} s={21} min={14} lh={1.25}>{d}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="help" img="s-help.jpg" alt="Consultation meeting in a glass boardroom" cls="dark">
        <T x={160} y={3574 - 3467} s={22} min={14} wt={600} c="#fff" cls="mw">{"// Need Some Help?"}</T>
        <T as="h2" x={160} y={3604 - 3467} w={693} s={55} min={28} wt={600} c="#fff" cls="mw" lh={1.15}>Schedule a complimentary consultation</T>
        <T x={160} y={3751 - 3467} w={693} s={18} min={14} c="#fff" cls="mw">Take the first step toward solving your challenges—book a free, no-obligation consultation with our experts. Discuss your needs and discover tailored solutions with zero commitment.</T>
        <Pill x={200} y={3868 - 3467}>Book a Consultation</Pill>
      </Sec>

      <Sec id="why" img="s-why.jpg" alt="Accreditations and memberships">
        <T x={0} y={4112 - 4045} s={22} min={14} wt={600} cls="c">{"// Why Choose Us"}</T>
        <T as="h2" x={0} y={4142 - 4045} s={55} min={28} wt={600} cls="c" lh={1.15}>What Sets Us Apart</T>
        <T x={551} y={4218 - 4045} w={819} s={18} min={14} cls="cw">At Due Diligence Specialists, we understand that every case involves more than just data; it involves people, reputations, and critical legal outcomes. Our commitment to quality, confidentiality, and investigative precision ensures that clients receive intelligence they can trust to make informed decisions and protect their interests.</T>
        <div className="text-center lg:text-left"><Pill x={858} y={4350 - 4045}>Book a Consultation</Pill></div>
      </Sec>

      <Sec id="cta" img="s-cta.jpg" alt="Investigator with a magnifying glass" cls="dark">
        <T as="h2" x={1015} y={4856 - 4732} w={420} s={55} min={28} wt={600} c="#fff" cls="mw" lh={1.15}>Start Your Case with Confidence</T>
        <T x={1015} y={5003 - 4732} w={548} s={18} min={14} c="#fff" cls="mw">Let Due Diligence Specialists help you make decisions based on verified facts, not assumptions. Contact us today to schedule your confidential consultation and take the first step toward actionable, defensible intelligence.Let us help you make decisions backed by facts, not assumptions. Connect with us to begin your case consultation today.</T>
      </Sec>

      <Sec id="facts" img="s-facts.jpg" alt="Pinned case-file cards">
        <T x={0} y={5539 - 5272} s={22} min={14} wt={600} cls="c">{"// Some interesting facts"}</T>
        <T as="h2" x={0} y={5569 - 5272 - 8} s={99} min={34} wt={600} cls="c" lh={1.12}>Structured Our<br />Workflow</T>
      </Sec>

      <Sec id="testimonials" img="s-testi.jpg" alt="Client testimonial from Mejia & Associates">
        <T x={0} y={6128 - 6049} s={22} min={14} wt={600} cls="c">{"// Testimonials"}</T>
        <T as="h2" x={0} y={6158 - 6049} s={55} min={28} wt={600} cls="c" lh={1.15}>Customers Experience</T>
        <T x={513} y={6361 - 6049} w={995} s={18} min={14} wt={400} lh={1.4}>“ Following the signing of a Letter of Intent by our buyer, we engaged AF1 Protective Agency’s Due Diligence Specialist division to perform a full-scale investigative review prior to closing on the acquisition of a manufacturing facility. Their team led a multidimensional due diligence operation covering legal standing, financial health, regulatory compliance, operational risk, and executive background checks on the CEO, CFO, and CTO of the target company. They also assessed the regulatory landscape related to the planned conversion of the facility from a bottling operation to a gummy supplement manufacturer. Their thorough reporting and investigative insights were invaluable in guiding our client’s negotiation and risk analysis. AF1 has become our go-to resource for all acquisition-related due diligence. “</T>
        <T x={604} y={6594 - 6049} s={22} min={15} wt={700}>Carlos Mejia</T>
        <T x={604} y={6624 - 6049} s={22} min={14} wt={400}>Mejia &amp; Associates/Business Broker</T>
      </Sec>

      <Sec id="contact" img="s-foot.jpg" alt="Contact and secure inquiry form" cls="dark">
        <div className="ft" style={{ fontFamily: "Outfit,sans-serif" }}>
          <T x={525} y={6899 - 6844} s={24} min={17} wt={600} c="#fff" cls="mw">Start Your Confidential Consultation</T>
          <T x={525} y={6939 - 6844} w={447} s={20} min={14} wt={400} c="rgba(255,255,255,.75)" cls="mw">We welcome inquiries from attorneys, corporate counsel, fiduciaries, and private clients. All communications are strictly confidential.</T>
          <div className="grid gap-4 sm:grid-cols-2 lg:block" style={{ marginTop: 16 }}>
            {[["Office Address:", "AF1 Protective Agency, Inc. Due Diligence Specialist Division 55 Weston Rd, Suite 208 Weston, FL 33326", 161, 7104, 316], ["Agency License:", "A 3000166- B 1700251", 161, 7269, 300], ["Hours:", "Monday to Friday, 9:00 AM – 6:00 PM EST (Weekend consultations by appointment)", 527, 7104, 458], ["Phone :", "(954) 860-8055", 527, 7219, 458], ["Mail Us :", "contact@duediligencespecialist.com", 527, 7309, 458]].map(([h, v, x, y, w]) => (
              <div key={h} className="grp">
                <T x={x} y={y - 6844} s={24} min={16} wt={600} c="#fff" cls="mw">{h}</T>
                <T x={x} y={y + 40 - 6844} w={w} s={20} min={14} wt={400} c="rgba(255,255,255,.75)" cls="mw">
                  {h.startsWith("Phone") ? <a href="tel:9548608055">{v}</a> : h.startsWith("Mail") ? <a href={`mailto:${v}`}>{v}</a> : v}
                </T>
              </div>
            ))}
          </div>
          <T as="h2" x={1156} y={6899 - 6844} s={45} min={26} wt={500} c="#fff" cls="mw" st={{ marginTop: 28 }}>Secure Inquiry Form</T>
          <T x={1156} y={6971 - 6844} w={447} s={20} min={14} wt={400} c="rgba(255,255,255,.75)" cls="mw">Let us know how we can assist you — we&apos;ll respond within one business day.</T>
          {sent ? (
            <p className="ab" style={{ ...pos(1184, 7062 - 6844, 474), fontSize: fs(20, 15), background: "#fff", color: "#111", padding: u(24), borderRadius: 8 }}>Thank you — your inquiry is in. We&apos;ll reply within one business day.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              {[["Enter Your Name", 7082, "text"], ["Enter Your Email", 7154, "email"], ["Enter Your Phone Number", 7226, "tel"], ["Enter Case Type", 7298, "text"]].map(([p, y, t]) => (
                <input key={p} className="fld" type={t} placeholder={p} aria-label={p} required={t !== "tel"} style={{ ...pos(1184, y - 20 - 6844, 474, 58), fontSize: fs(18, 15) }} />
              ))}
              <textarea className="fld" placeholder="Enter Your Message" aria-label="Message" style={{ ...pos(1184, 7360 - 6844, 474, 140), fontSize: fs(18, 15), paddingTop: u(14), resize: "none" }} />
              <button type="submit" className="ab pill uppercase" style={{ ...pos(1350, 7530 - 6844), fontSize: fs(15, 12), fontWeight: 600, color: "#fff", border: 0, cursor: "pointer" }}>Submit Inquiry</button>
            </form>
          )}
          <T x={1721} y={7654 - 6844} s={18} min={13} wt={400} c="#fff" cls="mw">CRM</T>
        </div>
      </Sec>
    </div>
  );
}
