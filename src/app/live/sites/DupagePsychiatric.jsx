"use client";
import { useState } from "react";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";

// Coded from "Frame 2147226963" in the Figma file (DuPage Psychiatric Care PLLC). Photography, icons,
// cards, gradient pills, location cards, signatures and the italic Playfair headings are the design
// itself captured with text hidden; nav, copy, stats, buttons, the booking form and footer are live code.
const A = (f) => `/live/dupage-psychiatric/${f}`;
const GR = "linear-gradient(90deg,#2b7bb6,#22aa72)";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const IN = { fontFamily: "Inter, sans-serif" };
const PF = { fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 };
const DM = { fontFamily: "'DM Sans', sans-serif", fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.2 };
const CSS = `
.dpc{--wc:#fff;--u:calc(min(100vw,1920px)/1920);font-family:Inter,sans-serif;color:#111;background:#fff;overflow-x:hidden}
.dpc .sec{position:relative}
.dpc .layer{padding:24px 20px 36px}
.dpc .ab{display:block}.dpc .ab+.ab{margin-top:14px}
.dpc .pill{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;color:#fff;border-radius:999px;padding:11px 24px;background:${GR};margin-right:8px}
.dpc .pill.o{background:transparent;border:1px solid currentColor;color:var(--wc)}
.dpc .fld{width:100%;background:transparent;outline:none;font-size:${fs(16, 14)};font-family:'DM Sans',sans-serif}
@media(min-width:1024px){
  .dpc .layer{position:absolute;inset:0;padding:0}
  .dpc .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .dpc .ab.c{left:0;right:0;text-align:center}
  .dpc .pill{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0;margin:0;background:transparent!important;border:0!important}
  .dpc .mob{display:none!important}
  .dpc .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0 ${u(16)};border:0}
}
@media(max-width:1023px){
  .dpc{--wc:#111}
  .dpc .ab.c{text-align:center}.dpc .dsk{display:none!important}
  .dpc .grp{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.dpc .grp .pill{margin:0}
  .dpc .card{border-top:1px solid #e5e5e5;padding-top:14px}
  .dpc .fld{border:1px solid #ccc;border-radius:8px;padding:10px 12px;margin-top:6px;display:block}
  .dpc .stat{display:inline-block;width:33%;text-align:center;vertical-align:top}
}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Pill = ({ x, y, w, h = 54, href, o, s = 18, children }) => <a href={href} className={`pill ${o ? "o" : ""}`} style={{ ...pos(x, y, w, h), ...IN, fontSize: fs(s, 13) }}>{children}</a>;
const P = ({ x, y, w, s = 17, c = "#121212", cls = "", children }) => <p className={`ab ${cls}`} style={{ ...pos(x, y, w), ...IN, fontSize: fs(s, 14), lineHeight: 1.6, color: c }}>{children}</p>;
const EB = ({ x, y, c = "#111", cls = "", children }) => <p className={`ab ${cls}`} style={{ ...pos(x, y), ...IN, fontSize: fs(20, 13), color: c }}>{children}</p>;
const H = ({ children, c = "#111" }) => <h2 className="mob" style={{ ...DM, fontSize: 28, color: c, margin: "4px 0 10px" }}>{children}</h2>;
const NAV = [["Home", "#top", 664], ["About Us", "#about", 744], ["Services", "#services", 856], ["Providers", "#team", 988], ["Our Blog", "#testimonials", 1102], ["Contact Us", "#book", 1208]];
const SERV = [
  ["Anxiety", "Effective solutions to help you find peace and clarity.", 746, 2936],
  ["Depression", "Find relief and restore hope with personalized treatment options.", 206, 3413],
  ["Trauma", "Heal from past experiences with compassionate, evidence-based support.", 1285, 3413],
  ["Trauma", "Heal from past experiences with compassionate, evidence-based support.", 746, 3827],
  ["OCD", "Regain control over obsessive thoughts and behaviors with tailored care.", 206, 4304],
  ["Stress Management", "Build resilience with practical tools to manage stress.", 1285, 4304],
];
const TEAM = [
  ["Murali Rao, MD", "Adult Psychiatrist"], ["Anita Rao, MD", "Psychiatry, Behavioral Health & Adult Psychiatrist"], ["Aliya Hussain, PMHNP", "Psychiatric-Mental Health Nurse Practitioner"], ["Chandragupta Vedak, MD", "Adult Psychiatrist (currently not accepting new patients.)"], ["Anandbhai Patel, MD", "Board-Certified Adult Psychiatrist & (Telehealth Visits Only)"],
  ["Nida Khan, NP", "Behavioral Health Nurse Practitioner & (Telehealth Visits Only)"], ["Sophia Lazzaroni, PA-C", "Psychiatric Physician Assistant & Behavioral Health Specialist"], ["Natalie Pollard", "MS, NCC, LPC"], ["Sheila Reyes", "MSN, PMHNP, RN"], ["Mya Shaikh", "NP, MSN, RN"],
];
const STEPS = [
  ["Appointment", "Scheduling your appointment is the first step toward prioritizing your mental health.", 189, 6519],
  ["Consultation", "This is your opportunity to explore how our services align with your mental health journey.", 594, 6460],
  ["Sessions", "Our experienced therapists utilize evidence-based approaches to support you on your path to wellness.", 1000, 6494],
  ["Evaluation", "Whether for diagnostic purposes or ongoing care, we ensure you have clarity and direction.", 1405, 6460],
];
const QUOTES = [
  ["Jordie G.", "“I love Dr. Patel! He is very knowledgeable, understanding and nonjudgmental. He understands my needs. He is very flexible with appointment times. He is fantastic psychiatrist. I highly recommend him.”", 8148],
  ["SARA M.", "“ Dr Patel is kind and engaging, thorough and knowledgeable, listens and goes beyond expectations of being helpful ”", 8161],
  ["COLLEEN F.", "“ Dr. Patel has been very patient with me and all of my question. ”", 8161],
  ["Stacy B.", "“ I feel save with him and his team “", 8161],
];
const QX = [187, 593, 999, 1405];
const LOCS = [["Crystal Lake", "500 Coventry Lane, Suite 290, Crystal Lake, IL 6001"], ["Skokie", "4711 Golf Rd, 535, Skokie, IL 60076"], ["Hinsdale", "120 E Ogden Ave, 101, Hinsdale, IL 60521"], ["Wheaton", "1737 S Naperville Rd, 203, Wheaton, IL 60189"], ["Chicago", "25 E Washington St, Suite 2001, Chicago, IL 60602"]];
const FS = ["Depression", "Anxiety", "OCD", "ADHD Testing", "Psychiatric Evaluation", "Medication Management", "Privacy Policy"];

export default function DupagePsychiatric() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="dpc" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3 text-white" style={{ background: GR }}>
        <a href="#top" style={{ ...IN, fontSize: 15, fontWeight: 600, lineHeight: 1.15 }}>DuPage Psychiatric<br />Care PLLC</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full border border-white px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-2xl p-5" style={{ background: GR }}>{NAV.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}<a href="#book" onClick={() => setMenu(false)}>Book Now</a></nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Person sitting on a mountain ledge looking over misty blue hills">
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk text-white hover:underline" style={{ ...pos(x, 56), ...IN, fontSize: fs(20, 12) }}>{l}</a>)}
        <Pill x={1579} y={39} w={180} h={55} href="#book" o>
          <span className="dsk" style={{ position: "absolute", left: u(35), color: "#fff" }}>Book Now</span><span className="mob">Book Now</span>
        </Pill>
        <EB x={0} y={278} c="var(--wc)" cls="c">Mental Health &amp; Therapy</EB>
        <h1 className="mob" style={{ ...DM, fontSize: 34, textAlign: "center", margin: "8px 0" }}>A Safe Space For <i style={{ ...PF, fontWeight: 600 }}>Healing &amp; Growth.</i></h1>
        <P x={0} y={536} s={20} c="var(--wc)" cls="c lg:px-[calc(338*var(--u))]">DuPage Psychiatric Care PLLC services provide a holistic approach to emotional well-being, offering a range of therapies tailored to individual needs.</P>
        <div className="grp justify-center">
          <Pill x={709} y={620} w={310} href="#book">Book An Appointment Online</Pill>
          <Pill x={1035} y={620} w={176} href="#services">Explore Now</Pill>
        </div>
        <a href="#about" className="ab dsk text-white" style={{ ...pos(872, 874), ...IN, fontSize: fs(20, 12), textTransform: "uppercase" }}>Scroll Down</a>
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="Therapist and smiling client at a small round table; woman with her head in her hand in a counseling session">
        <EB x={160} y={1033 - 952}>About Us</EB>
        <H>Your Journey To <i style={{ ...PF, color: "#2a8fa0" }}>Emotional Well</i>-Being Starts Here.</H>
        <P x={160} y={1252 - 952} w={725}>DuPage Psychiatric Care PLLC offers comprehensive mental health and psychiatric care to adults in Chicago, Skokie, Hinsdale, Crystal Lake, and Wheaton, Illinois. Their highly qualified team of psychiatrists, nurse practitioners, and licensed clinical social workers take a holistic approach to each person’s mental and physical well-being.</P>
        <div className="grp">
          <Pill x={160} y={1816 - 952} w={311} s={17.7}>Book An Appointment Online</Pill>
          <Pill x={487} y={1816 - 952} w={176} s={17.7} href="#services">Explore Now</Pill>
        </div>
      </Sec>

      <section className="sec text-white" style={{ background: GR }}>
        <img src={A("s-stats.jpg")} alt="" className="dsk block w-full" />
        <div className="layer">
          {[["50K+", "Client Supported", 200, 245], ["36+", "Treatment Programs", 851, 831], ["85%", "Improved Outcomes", 1429, 1428]].map(([n, l, x, lx]) => (
            <div key={n} className="stat">
              <p className="ab" style={{ ...pos(x, 2071 - 1951), ...IN, fontWeight: 300, fontSize: fs(145, 36), lineHeight: 1.21 }}>{n}</p>
              <p className="ab uppercase" style={{ ...pos(lx, 2241 - 1951), ...IN, fontWeight: 500, fontSize: fs(26, 11) }}>{l}</p>
            </div>
          ))}
        </div>
      </section>

      <Sec id="services" img="s-serv.jpg" alt="Service photos: anxiety, depression, trauma, OCD and stress">
        <EB x={0} y={2470 - 2390} cls="c">Our Services</EB>
        <h2 className="ab c capitalize lg:px-[calc(560*var(--u))]" style={{ ...pos(0, 2502 - 2390), ...DM, letterSpacing: "-0.045em", fontSize: fs(51, 28) }}>Support your mental health with holistic therapy.</h2>
        <P x={0} y={2634 - 2390} cls="c lg:px-[calc(570*var(--u))]">We provide personalized care to help you navigate life’s challenges, heal, and thrive in a supportive and compassionate environment.</P>
        {SERV.map(([t, d, x, y], i) => (
          <div key={i} className="card">
            <h3 className="ab" style={{ ...pos(x, y - 2390), ...PF, fontSize: fs(30, 20) }}>{t}</h3>
            <P x={x} y={y + 44 - 2390} w={400} s={20}>{d}</P>
            <div className="grp"><Pill x={x} y={y + 132 - 2390} w={121} h={40} s={12.9} href="#book">Learn More</Pill></div>
          </div>
        ))}
        <div className="grp justify-center"><Pill x={852} y={4601 - 2390} w={214} h={55} s={17.7} href="#services">View All Services</Pill></div>
      </Sec>

      <Sec id="team" img="s-team.jpg" alt="Portraits of the ten DuPage Psychiatric Care providers">
        <EB x={159} y={4812 - 4736} cls="mob">Our Team</EB>
        <H>Meet Our <i style={{ ...PF, color: "#2a9a8a" }}>Providers</i></H>
        <EB x={159} y={4812 - 4736} cls="dsk">Our Team</EB>
        <P x={1261} y={4818 - 4736} w={499}>Our team of experienced professionals is dedicated to providing personalized care and support for your mental well-being.</P>
        <div className="grid grid-cols-2 gap-4 lg:block">
          {TEAM.map(([n, r], i) => (
            <div key={n}>
              <h3 className="ab text-center" style={{ ...pos(159 + (i % 5) * 323.25, (i < 5 ? 5262 : 5716) - 4736, 308), ...PF, fontSize: fs(24, 16) }}>{n}</h3>
              <p className="ab text-center" style={{ ...pos(159 + (i % 5) * 323.25, (i < 5 ? 5304 : 5758) - 4736, 308), ...IN, fontSize: fs(19, 13), color: "#121212", lineHeight: 1.4 }}>{r}</p>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="process" img="s-proc.jpg" alt="Four-step therapy process cards">
        <EB x={160} y={5997 - 5926} c="var(--wc)">How We Work</EB>
        <H>Our Four-Step Mental <i style={{ ...PF }}>Health Therapy</i> Process.</H>
        <P x={1261} y={6029 - 5926} w={499} c="var(--wc)">At DuPage Psychiatric Care PLLC, we are dedicated to helping you achieve mental wellness through personalized and evidence-based treatment.</P>
        {STEPS.map(([t, d, x, y], i) => (
          <div key={t} className="card">
            <h3 className="ab" style={{ ...pos(x, y - 5930), ...PF, fontSize: fs(30, 20) }}><span className="mob">{i + 1}. </span>{t}</h3>
            <P x={x} y={y + 39 - 5926} w={320} s={13.5} c="#111">{d}</P>
            <a href="#book" className="ab" style={{ ...pos(x, y + 102 - 5926), ...IN, fontSize: fs(14.8, 13), color: "#111" }}>Learn More</a>
          </div>
        ))}
      </Sec>

      <Sec id="locations" img="s-loc.jpg" alt="Five DuPage Psychiatric Care office buildings">
        <div className="mob">
          <H>Our <i style={{ ...PF, color: "#2a9a8a" }}>Locations</i></H>
          {LOCS.map(([n, a]) => <p key={n} className="card" style={{ marginTop: 12, fontSize: 14 }}><b style={PF}>DuPage Psychiatric Care: {n}</b><br />{a}<br /><a href="tel:7084344090">708-434-4090</a></p>)}
        </div>
      </Sec>

      <Sec id="testimonials" img="s-testi.jpg" alt="Client testimonial cards">
        <EB x={160} y={7835 - 7757} c="var(--wc)">Testimonials</EB>
        <H>We Create A <i style={PF}>Safe</i> &amp; <i style={PF}>Supportive Space</i></H>
        <P x={1261} y={7846 - 7757} w={499} c="var(--wc)" cls="dsk">Here’s how our clients have experienced profound healing and personal growth through our services.</P>
        <div className="grp"><Pill x={1261} y={7914 - 7757} w={271} o s={17.7} href="#testimonials"><span className="dsk" style={{ position: "absolute", left: u(35) }}>View All Testimonials</span><span className="mob">View All Testimonials</span></Pill></div>
        {QUOTES.map(([n, q, y], i) => (
          <div key={n} className="card">
            <p className="ab" style={{ ...pos(QX[i], y - 7757, 327), ...IN, fontWeight: 600, fontSize: fs(17, 14), color: "#3f3f3f", lineHeight: 1.45 }}>{q}</p>
            <p className="ab" style={{ ...pos(QX[i] + 4, 8399 - 7757), ...IN, fontWeight: 600, fontSize: fs(24, 15), color: "#3f3f3f" }}>{n}</p>
          </div>
        ))}
      </Sec>

      <Sec id="book" img="s-book.jpg" alt="Group therapy session in a bright room">
        <EB x={1052} y={8721 - 8524} cls="mob">Appointment</EB>
        <H>Book Your First Psychiatry <i style={{ ...PF, color: "#2a8fa0" }}>Appointment</i> Today!</H>
        <EB x={1052} y={8721 - 8524} cls="dsk">Appointment</EB>
        {sent ? (
          <p className="ab" style={{ ...pos(1052, 8916 - 8524, 632), ...IN, fontSize: fs(20, 15), background: "#fff", padding: u(20) }}>Thank you, we’ll call you to confirm your appointment.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            {[["First Name *", 1052, 8893], ["Last Name *", 1371, 8893], ["Email *", 1052, 8986], ["Phone", 1371, 8986], ["Service", 1052, 9079], ["Date *", 1052, 9172], ["Select Time", 1371, 9172]].map(([l, x, y]) => (
              <label key={l} className="block" style={{ marginTop: 10 }}>
                <span className="ab" style={{ ...pos(x, y - 8524), fontFamily: "'DM Sans',sans-serif", fontSize: fs(16, 13), color: "#0d0d0d" }}>{l}</span>
                {l === "Service" ? (
                  <select className="fld appearance-none" style={pos(x, y + 24 - 8524, 632, 47)} defaultValue=""><option value="" disabled></option>{FS.slice(0, 6).map((s) => <option key={s}>{s}</option>)}</select>
                ) : (
                  <input className="fld" required={l.includes("*")} type={l.startsWith("Email") ? "email" : l.startsWith("Date") ? "date" : l.startsWith("Select") ? "time" : l === "Phone" ? "tel" : "text"} style={pos(x, y + 24 - 8524, 312, 47)} aria-label={l} />
                )}
              </label>
            ))}
            <div className="grp"><button type="submit" className="pill" style={{ ...pos(1052, 9271 - 8524, 172, 54), ...IN, fontSize: fs(17.7, 14) }}>Submit Now</button></div>
          </form>
        )}
        <div className="card" style={{ marginTop: 28 }}>
          <H>Ready to <i style={PF}>start</i> your <i style={PF}>mental health</i> journey?</H>
          <P x={0} y={9819 - 8524} c="var(--wc)" cls="c lg:px-[calc(620*var(--u))]">Schedule a free consultation with one of our licensed therapists to discuss your needs and how we can support you.</P>
          <div className="grp justify-center">
            <Pill x={731} y={9890 - 8524} w={253} s={17.7} href="#book">Book An Appointment</Pill>
            <Pill x={1001} y={9890 - 8524} w={188} s={17.7} href="#services">View Services</Pill>
          </div>
        </div>
      </Sec>

      <section className="sec text-white" style={{ background: GR }}>
        <img src={A("s-foot.jpg")} alt="DuPage Psychiatric Care footer with BBB Accredited Business badge" className="block w-full" />
        <div className="layer" style={{ "--wc": "#fff" }}>
          <div className="grid gap-6 sm:grid-cols-3 lg:block">
            <div>
              <h4 className="ab" style={{ ...pos(657, 10262 - 10184), ...PF, fontWeight: 600, fontSize: fs(25.6, 18) }}>Our Services</h4>
              {FS.map((s, i) => <a key={s} href="#services" className="ab hover:underline" style={{ ...pos(675, 10335 + i * 55 - 10184), ...IN, fontSize: fs(18.7, 14) }}>{s}</a>)}
            </div>
            <div>
              <h4 className="ab" style={{ ...pos(1000, 10262 - 10184), ...PF, fontWeight: 600, fontSize: fs(25.6, 18) }}>Contact Info</h4>
              <p className="ab" style={{ ...pos(1040, 10335 - 10184, 300), ...IN, fontSize: fs(18.7, 14), lineHeight: 1.35 }}>120 E. Ogden Avenue, Suite 101, Hinsdale, IL 60521, USA</p>
              <a href="tel:+17084344090" className="ab" style={{ ...pos(1040, 10409 - 10184), ...IN, fontSize: fs(18.7, 14) }}>(+1) 708-434-4090</a>
              <a href="mailto:info@dupagepsych.com" className="ab" style={{ ...pos(1040, 10466 - 10184), ...IN, fontSize: fs(18.7, 14) }}>info@dupagepsych.com</a>
            </div>
            <div>
              <h4 className="ab" style={{ ...pos(1416, 10262 - 10184), ...PF, fontWeight: 600, fontSize: fs(25.6, 18) }}>Working Hours</h4>
              {[["Monday - Friday:", "9 AM - 5 PM", 10339, 1661], ["Saturday:", "Closed", 10413, 1713], ["Sunday :", "Closed", 10487, 1713]].map(([d, h, y, x]) => (
                <p key={d} className="flex justify-between lg:block" style={{ ...IN, fontSize: fs(18.7, 14) }}>
                  <span className="ab" style={pos(1417, y - 10184)}>{d}</span><span className="ab" style={pos(x, y - 10184)}>{h}</span>
                </p>
              ))}
            </div>
          </div>
          <p className="mob text-center" style={{ ...pos(0, 10791 - 10184 - 2), ...IN, fontSize: fs(18, 12), marginTop: 24 }}>Copyright 2026 <b>Dupage Psychiatric Care PLLC</b>. All Right Reserved</p>
        </div>
      </section>
    </div>
  );
}
