"use client";
import { useState } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/manrope/600.css";

// Coded from "Home" (Psychology Connection) in the Figma file. Portrait, service and blog artwork,
// avatars, star ratings and backgrounds are the design captured with its live text hidden; navigation,
// headings, copy, service cards, testimonials, FAQ, CTA and footer are live code.
const A = (f) => `/live/psychology-connection/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const NAVY = "#020043";
const SOFT = "#4d4c7b";
const CREAM = "#fffff5";
const CSS = `
.psy{--u:calc(min(100vw,1920px)/1920);font-family:Inter,sans-serif;color:${NAVY};background:#f8f9fb;overflow-x:hidden}
.psy .sec{position:relative}
.psy .layer{padding:22px 20px 34px}
.psy .ab{display:block}.psy .ab+.ab{margin-top:10px}
.psy .grp>.ab+.ab{margin-top:6px}
.psy .mr{font-family:Manrope,sans-serif}
.psy .btn{display:inline-block;padding:12px 22px;border-radius:8px;background:#0e1849;color:#fff;font-family:Manrope,sans-serif;font-weight:600;margin-top:12px;white-space:nowrap}
.psy .card{background:#0e1849;border-radius:10px;padding:14px}
.psy .faq{background:#fffff2;border-radius:6px;padding:14px 16px}
.psy .faq+.faq{margin-top:8px}
@media(min-width:1024px){
  .psy .layer{position:absolute;inset:0;padding:0}
  .psy .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .psy .ab.c{text-align:center}
  .psy .btn{background:transparent;padding:0;border-radius:0;margin:0}
  .psy .card,.psy .faq{background:transparent;padding:0;border-radius:0}
  .psy .mob{display:none!important}
  .psy .nwd{white-space:nowrap}
}
@media(max-width:1023px){.psy .dsk{display:none!important}.psy .ab.c{text-align:center}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, bg, children }) {
  return <section id={id} className="sec" style={{ background: bg }}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 400, c, center, up, lh = 1.5, nw, as: Tag = "p", children }) => (
  <Tag className={`ab ${center ? "c" : ""} ${nw ? "nwd" : ""} ${up ? "uppercase" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const Btn = ({ x, y, w, href = "#contact", light, children }) => (
  <a href={href} className="ab btn c" style={{ ...pos(x, y, w), fontSize: fs(19, 14), color: light ? "#eee" : "#fff" }}>{children}</a>
);
const NAV = [["Home", "#top", 429], ["About", "#about", 536], ["Services", "#services", 645], ["Contact", "#contact", 778]];
const SERVICES = [
  ["Mental Health Counseling Services", "Virtual psychotherapy sessions for adults, individuals and couples, addressing a variety of mental health concerns such as anxiety, depression, trauma, and relationship issues. Evidence-based therapeutic techniques are utilized including Cognitive Behavioral Therapy (CBT), Acceptance and Commitment Therapy (ACT), Cognitive Rehabilitation and Gottman Method Therapy for couples.", 181, 2002],
  ["Trauma-Informed Care and EMDR Therapy", "Trauma-informed care and Eye Movement Desensitization and Reprocessing (EMDR) therapy for individuals recovering from trauma. Specializing in helping clients process and heal from past traumatic experiences, including abuse, PTSD, and emotional distress.", 581, 2028],
  ["Parents Training", "Working with parents on how to best manage behavioral concerns in conjunction with their child’s ABA or psychological program. This service addresses the unique psychological needs of parents living in high stress situations that arise from raising a child with behavioral challenges.", 982, 2002],
  ["Reiki Therapy and Holistic Wellness", "Reiki sessions and other holistic therapies aimed at promoting relaxation, stress relief, and overall emotional and physical healing. Incorporate mindfulness and wellness strategies to support mental health recovery and balance pulling from yogic studies and esoteric resources.", 1382, 2002]];
const BLOG_T = "Licensed Mental Health Counselor vs. Therapist Guide";
const BLOG_D = "Mental health is genuinely a personal task, and it may be the instant of determining success or failure in finding the correct professional assistance group. If you’ve been struggling to get assistance and then suddenly you’re faced with having to make this challenging decision about whether or not you should have an appointment with a […]";
const TESTI = [
  ["Expertise and Compassion Combined", "I can't thank enough for their exceptional care. The doctors and staff showed incredible expertise and compassion throughout my treatment journey. I felt truly cared for every step of the way.", "Sarah D", "IT Professional", 213],
  ["Life-Saving Care, Life-Changing Experience", "My experience at [Healthcare Provider Name] was life-changing. The prompt and accurate diagnosis, coupled with the advanced treatments they provided, saved my life.", "Michael R", "Business Executive", 739],
  [<>A Partner in Health and<br />Wellness</>, "As a busy professional, I appreciate the convenience and quality of care I receive at [Healthcare Provider Name]. From telemedicine consultations to routine check-ups, they've become my trusted partner in health and", "David S", "Lawyer", 1266]];
const FAQS = [
  ["What are your office hours?", 4698, "Our office hours vary by location, but typically we are open Monday through Friday from 8:00 AM to 5:00 PM. Some locations may offer extended hours or weekend appointments. Please contact your nearest clinic for specific hours."],
  ["How can I schedule an appointment?", 4907, "Use the Request Appointment button anywhere on this page, or call the office during business hours and we will find a time that works for you."],
  ["Do you accept insurance?", 5003, "Many major plans are accepted. Contact the office with your insurance details and we will confirm your coverage before your first session."],
  ["What should I bring to my appointment?", 5099, "Bring a photo ID, your insurance card if applicable, and any notes about what you would like to work on together."],
  ["Do you offer telemedicine appointments?", 5195, "Yes — virtual sessions are available for adults, individuals and couples from the comfort of your home."]];

export default function PsychologyConnection() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(0);
  return (
    <div className="psy" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-white px-5 py-3 shadow-sm">
        <a href="#top" className="font-bold" style={{ color: "#3f1bb1" }}>Psychology Connection</a>
        <button onClick={() => setMenu(!menu)} className="rounded-lg px-4 py-1.5 text-sm text-white" style={{ background: "#0e1849" }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl bg-white p-5 shadow-lg">{[...NAV, ["Request Appointment", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="about" img="s-hero.jpg" alt="Portrait of Dr. Erika Updegrove">
        <div className="dsk">
          {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab mr" style={{ ...pos(x, 56), fontSize: fs(19, 10), fontWeight: 600, color: "#121212" }}>{l}</a>)}
          <a href="#contact" className="ab mr c nwd" style={{ ...pos(1577, 56, 262), fontSize: fs(19, 10), fontWeight: 600, color: "#fff" }}>Request Appointment</a>
        </div>
        <T x={219} y={280} s={27} min={13} wt={600} nw up>Feel Heard,Heal Fully.</T>
        <T as="h1" x={219} y={338} w={757} s={64} min={30} wt={600} c="#0e1849" lh={1.12}>Compassionate One-on-One Therapy with <br />Dr. Erika Updegrove</T>
        <T x={219} y={561} w={757} s={21} min={14} c={SOFT} lh={1.55}>You&apos;re not alone. Whether you&apos;re navigating stress, anxiety, relationship issues, or life transitions, personalized care is just a step away. At Psychology Connection, every session is grounded in empathy, respect, and evidence-based support—designed to help you feel better, think clearer, and live more fully</T>
        <Btn x={219} y={764} w={262}>Request Appointment</Btn>
      </Sec>

      <Sec id="services" img="s-serv.jpg" alt="Therapy services: counseling, EMDR, parent training and Reiki">
        <T x={391} y={1100 - 900} w={1137} s={27} min={13} wt={600} center up>Services : Personalized Care from Dr. Erika Updegrove</T>
        <T as="h2" x={391} y={1158 - 900} w={1137} s={64} min={28} wt={600} center lh={1.2}>Guiding You Toward Clarity, Healing, and Growth</T>
        <T x={391} y={1306 - 900} w={1137} s={21} min={14} c={SOFT} center lh={1.5}>At Psychology Connection, you’re not just another appointment on a calendar—you’re a valued individual receiving direct, one-on-one care from Dr. Erika Updegrove, a licensed clinical psychologist dedicated to your growth and healing. Whether you’re facing anxiety, depression, grief, trauma, or life transitions, Dr. Updegrove works closely with you to create a safe, supportive environment tailored to your needs.<br />Every session is a chance to be heard, understood, and empowered. Explore the services below to see how we can walk this path forward—together</T>
        <div className="text-center lg:text-left"><Btn x={895} y={1541 - 900} w={130} href="#services">View All</Btn></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:block" style={{ marginTop: 14 }}>
          {SERVICES.map(([h, d, x, dy]) => (
            <div key={h} className="card grp">
              <T as="h3" x={x} y={1964 - 900} w={356} s={19} min={15} wt={600} c={CREAM} lh={1.3}>{h}</T>
              <T x={x} y={dy - 900} w={356} s={13} min={12} c={CREAM} lh={1.45}>{d}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="blog" img="s-blog.jpg" alt="Articles on anxiety, counseling and choosing a therapist" bg="#fffff2">
        <T x={243} y={2527 - 2200} w={633} s={27} min={13} wt={600} up lh={1.3}>Services : Personalized Care from Dr. Erika Updegrove</T>
        <T as="h2" x={243} y={2619 - 2200} w={633} s={64} min={28} wt={600} lh={1.2}>Guiding You Toward Clarity, Healing, and Growth</T>
        <Btn x={243} y={2859 - 2200} w={190} href="#blog">Discover More</Btn>
        <div className="grid gap-3 lg:block" style={{ marginTop: 14 }}>
          {[[1008, 2833], [272, 3439], [1008, 3439]].map(([x, y], i) => (
            <article key={i} className="card grp">
              <T as="h3" x={x} y={y - 2200} w={627} s={19} min={15} wt={600} c={CREAM}>{BLOG_T}</T>
              <T x={x} y={y + 39 - 2200} w={627} s={13} min={12} c={CREAM} lh={1.45}>{BLOG_D}</T>
            </article>
          ))}
        </div>
      </Sec>

      <Sec id="reviews" img="s-testi.jpg" alt="Client testimonials">
        <T as="h2" x={189} y={3861 - 3632} w={800} s={64} min={28} wt={600} nw lh={1.2}>What they say about us</T>
        <div className="grid gap-3 sm:grid-cols-3 lg:block" style={{ marginTop: 14 }}>
          {TESTI.map(([h, q, n, r, x]) => (
            <div key={n} className="faq grp">
              <T as="h3" x={x} y={4000 - 3632} w={441} s={25} min={16} wt={600} lh={1.3}>{h}</T>
              <T x={x} y={4092 - 3632} w={441} s={16} min={13} c={SOFT} lh={1.45}>{q}</T>
              <p className="ab nwd" style={{ ...pos(x + 74, 4215 - 3632), fontSize: fs(16, 12), color: NAVY }}><b>{n}</b>, <span style={{ fontSize: "0.8em" }}>{r}</span></p>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="faq" img="s-faq.jpg" alt="">
        <T as="h2" x={187} y={4571 - 4450} w={802} s={64} min={28} wt={600} nw lh={1.2}>Frequntly Asked Question</T>
        <div style={{ marginTop: 14 }}>
          {FAQS.map(([q, y, a], i) => (
            <div key={q} className="faq">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="ab text-left nwd" style={{ ...pos(247, y - 4450, 1100), fontSize: fs(27, 15), fontWeight: 500, color: NAVY, background: "none", border: 0, cursor: "pointer", textTransform: "capitalize" }}>{q}</button>
              {(i === 0 || open === i) && <p className={`ab ${i === 0 ? "" : "lg:hidden"}`} style={{ ...pos(248, 4784 - 4450, 1348), fontSize: fs(19, 13), color: "#343268", lineHeight: 1.55, textTransform: "capitalize" }}>{i === 0 ? FAQS[0][2] : a}</p>}
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="contact" img="s-cta.jpg" alt="Therapist talking with a group of clients">
        <div className="rounded-2xl p-5 lg:rounded-none lg:p-0" style={{ background: "#0e1849" }}>
          <T as="h2" x={263} y={5632 - 5350} w={707} s={64} min={28} wt={600} c={CREAM} lh={1.25}>Get Your<br />First Appointment<br />Now</T>
          <a href="mailto:support@oyolloo.com?subject=Appointment%20request" className="ab btn c" style={{ ...pos(263, 5921 - 5350, 262), fontSize: fs(19, 14), color: "#eee", border: "1px solid #fff" }}>Request Appointment</a>
        </div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Psychology Connection footer" bg="#0e1849">
        <div className="ab" style={{ ...pos(185, 6592 - 6342, 400), fontSize: fs(21, 13), color: CREAM, lineHeight: 1.45 }}>
          <p>123 Main Street Anytown, USA Postal Code: 12345</p>
          <p style={{ marginTop: u(28) }}>Support: <a href="mailto:support@oyolloo.com">support@oyolloo.com</a></p>
          <p>(Available : 10:00am to 07:00pm)</p>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:block" style={{ marginTop: 14 }}>
          {[[783, ["Home", "About us", "Success Page", "Terms and condition"]], [1147, ["Services", "Scheduling", "Contact Us", "Patient Portal"]]].map(([x, ls]) => (
            <div key={x} className="ab" style={{ ...pos(x, 6576 - 6342, 260), fontSize: fs(19, 13), lineHeight: 2.6 }}>
              {ls.map((l) => <a key={l} href="#top" className="block" style={{ color: CREAM, textTransform: "capitalize" }}>{l}</a>)}
            </div>
          ))}
        </div>
        <T x={1487} y={6569 - 6342} s={19} min={13} c={CREAM} nw>Follow Us</T>
        <T x={1487} y={6717 - 6342} s={19} min={13} c={CREAM} nw>@psyconnections 2025</T>
      </Sec>
    </div>
  );
}
