"use client";
import { useState } from "react";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

// Coded from "Frame 2147226960" in the Figma file (Enrique's AutoCare — car detailing).
// Car photography, the DETAILING backdrop word, pills, team/testimonial cards and the map are
// the design itself captured with text hidden; copy, nav, stats, FAQ accordion and forms are live code.
const A = (f) => `/live/enriques-autocare/${f}`;
const SKY = "#65bfd9";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const IS = { fontFamily: "'Instrument Sans', sans-serif", lineHeight: 1.14 };
const CSS = `
.ea{--u:calc(min(100vw,1920px)/1920);font-family:Inter,system-ui,sans-serif;color:#fff;background:#000;overflow-x:hidden}
.ea .sec{position:relative}
.ea .layer{padding:24px 20px 36px}
.ea .ab{display:block}.ea .ab+.ab{margin-top:14px}
.ea .lnk{position:relative;display:inline-block;white-space:nowrap}
.ea .fld{width:100%;background:transparent;border:0;outline:none;color:#fff;font-size:${fs(14, 14)}}
.ea .fld::placeholder{color:#fff}
@media(min-width:1024px){
  .ea .layer{position:absolute;inset:0;padding:0}
  .ea .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .ea .ab.c{left:0;right:0;text-align:center}
  .ea .lnk::before{content:"";position:absolute;inset:-18px -40px}
  .ea .mob{display:none!important}
}
@media(max-width:1023px){
  .ea .ab.c{text-align:center}.ea .dsk{display:none!important}
  .ea .lnk{background:${SKY};border-radius:999px;padding:10px 24px;font-weight:600}
  .ea .fld{border-bottom:1px solid rgba(255,255,255,.4);padding:10px 0;margin-top:6px}
}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });
function Sec({ id, img, alt, children }) {
  return <section id={id} className="sec"><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const L = ({ x, y, w, href, children, s = 18, wt = 600, c }) => <a href={href} className={`ab lnk ${c ? "" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, 13), fontWeight: wt, textAlign: w ? "center" : undefined, color: c }}>{children}</a>;
const LOREM = "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscin Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore Magna Aliqua.";
const LONG = "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscin Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore Magna Aliqua. Ut Eno Minim Veniam, Nostrud Exercitation Ullamco Laboris Velit Esse Cillum Dolore Eu Mollit Anim Id Est Laborum.";
const NAV = [["Home", "#top", 664, 57], ["About Us", "#about", 821, 87], ["Services", "#services", 954, 81], ["Contact Us", "#contact", 1081, 106]];
const FAQ = [149, 373, 469, 565, 661];
const Q = "Consectetur Adipiscin Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore Magna Aliqua.";

export default function EnriquesAutoCare() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(0);
  const [sent, setSent] = useState(false);
  const [sub, setSub] = useState(false);
  return (
    <div className="ea" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-black/90 px-5 py-3">
        <a href="#top" className="font-bold" style={{ color: SKY }}>Enrique’s AutoCare</a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-2 text-sm text-black" style={{ background: SKY }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-2xl bg-[#111] p-5">{[...NAV, ["Booking Appointment", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Blue sports car — professional detailing">
        <h1 className="sr-only">Professional Detailing — Enrique’s AutoCare</h1>
        <a href="#top" aria-label="Enrique's AutoCare home" className="ab dsk" style={{ ...pos(160, 40), width: u(140), height: u(120) }} />
        {NAV.map(([l, h, x, w], i) => <a key={l} href={h} className="ab dsk text-center" style={{ ...pos(x, 82, w), fontSize: fs(20, 13), fontWeight: i ? 300 : 500, color: i ? "#fff" : "#202020" }}>{l}</a>)}
        <a href="#contact" className="ab dsk lnk" style={{ ...pos(1554, 83), fontSize: fs(16, 12), fontWeight: 700 }}>Booking Appointment</a>
        <p className="ab" style={{ ...pos(158, 829, 400), fontSize: fs(18, 15), lineHeight: 1.4, letterSpacing: "-.01em" }}>{LOREM}</p>
        <L x={633} y={851} href="#contact">Service Appointment</L>
        <div className="ab flex gap-8 lg:contents">
          {[[1001, 102, "3", 1001, 103, "Locations"], [1133, 182, "20,000", 1144, 160, "Car Washed"], [1345, 79, "9.5", 1345, 79, "Rations"]].map(([x, w, n, lx, lw, l]) => (
            <div key={l} className="lg:contents text-center">
              <p className="ab font-bold" style={{ ...pos(x, 726, w), fontSize: fs(50, 30), textAlign: "center", lineHeight: 1 }}>{n}</p>
              <p className="ab uppercase" style={{ ...pos(lx, 780, lw), fontSize: fs(18, 11), textAlign: "center" }}>{l}</p>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="Machine polishing a blue car">
        <p className="ab" style={{ ...pos(991, 55), fontSize: fs(20, 14) }}>ABOUT US</p>
        <h2 className="ab" style={{ ...pos(991, 87, 832), ...IS, fontSize: fs(70, 34) }}>Restoring Lasting Shine, Inside And Out</h2>
        <p className="ab" style={{ ...pos(991, 272, 697), fontSize: fs(18, 15), lineHeight: 1.45 }}>{LONG}</p>
        <div className="ab flex gap-6 lg:contents">
          {[[991, "3", "Locations in United State", 169], [1209, "15", "We have been working for years", 257], [1516, "6", "Types of services", 176]].map(([x, n, l, w]) => (
            <div key={x} className="lg:contents">
              <p className="ab font-bold" style={{ ...pos(x, 409), fontSize: fs(100, 40), lineHeight: 1 }}>{n}</p>
              <p className="ab uppercase" style={{ ...pos(x, 512, w), fontSize: fs(18, 11), lineHeight: 1.2 }}>{l}</p>
            </div>
          ))}
        </div>
        <L x={1081} y={602} href="#services">Read More</L>
      </Sec>

      <Sec id="services" img="s-services.jpg" alt="Detailing services carousel">
        <p className="ab c" style={{ ...pos(0, 54), fontSize: fs(20, 14) }}>Services</p>
        <h2 className="ab c lg:px-[calc(515*var(--u))]" style={{ ...pos(0, 86), ...IS, fontSize: fs(70, 34) }}>Your Car Is Waiting For This Transformation</h2>
        <p className="ab c lg:px-[calc(383*var(--u))]" style={{ ...pos(0, 259), fontSize: fs(18, 15), lineHeight: 1.45 }}>{LONG}</p>
        <div className="ab text-center" style={pos(134, 732, 368)}>
          <p style={{ fontSize: fs(30, 20), fontWeight: 600 }}>Exterior Only Detail</p>
          <p style={{ fontSize: fs(14, 13), color: "#ddd", marginTop: u(6), lineHeight: 1.3 }}>Hand Wash &amp; Foam Bath Wheel, Tire, And Fender Cleaning Clay Bar Treatment…</p>
          <p style={{ fontSize: fs(20, 16), fontWeight: 600, marginTop: u(14) }}>$75.00 / 1 Hr</p>
        </div>
        <L x={279} y={884} s={16} wt={700} href="#contact">Book Now</L>
      </Sec>

      <Sec id="team" img="s-team.jpg" alt="Our detailing specialists">
        <p className="ab" style={{ ...pos(220, 141, 542), fontSize: fs(18, 15), lineHeight: 1.4 }}>{LONG}</p>
        <p className="ab" style={{ ...pos(926, 130), fontSize: fs(20, 14) }}>Our Team</p>
        <h2 className="ab" style={{ ...pos(926, 155, 787), ...IS, fontSize: fs(50, 28) }}>OUR Team Consists Of Specialists<br className="dsk" /> With Extensive Experence</h2>
        {[[506, 449], [1001, 944], [1496, 1439]].map(([nx, rx]) => (
          <div key={nx} className="lg:contents dsk">
            <p className="ab font-bold" style={{ ...pos(nx, 819), fontSize: fs(18, 12), color: SKY }}>John Doe</p>
            <p className="ab font-bold text-center" style={{ ...pos(rx, 891, 197), fontSize: fs(18, 12) }}>Body Polishing Master</p>
          </div>
        ))}
        <p className="ab dsk" style={{ ...pos(175, 983), fontSize: fs(18, 12) }}>3/30</p>
      </Sec>

      <Sec id="reviews" img="s-reviews.jpg" alt="Customer testimonials">
        <p className="ab" style={{ ...pos(161, 193), fontSize: fs(20, 14) }}>Testimonials</p>
        <h2 className="ab" style={{ ...pos(161, 226, 528), ...IS, fontSize: fs(70, 34) }}>What Our Customer’s Said</h2>
        <p className="ab" style={{ ...pos(161, 411, 548), fontSize: fs(18, 15), lineHeight: 1.4 }}>{LOREM}</p>
        <L x={263} y={513} href="#reviews">View All</L>
        <p className="ab text-center" style={{ ...pos(751, 517, 382), fontSize: fs(18, 15), lineHeight: 1.35 }}>“ {LOREM} ”</p>
        <p className="ab font-bold" style={{ ...pos(797, 630), fontSize: fs(15, 13), color: SKY }}>John Doe <span className="mob text-white">★★★★★ 4.9</span></p>
        <p className="ab dsk font-bold" style={{ ...pos(1070, 631), fontSize: fs(15, 12) }}>4.9</p>
        <p className="ab dsk" style={{ ...pos(1192, 607), fontSize: fs(18, 12) }}>3/30</p>
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Porsche Taycan over a map of the US">
        <h2 className="ab" style={{ ...pos(980, 139, 782), ...IS, fontSize: fs(70, 32) }}>We Are Always In Touch - In A Format Convenient For You</h2>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="lg:contents">
          {sent ? <p className="ab" style={{ ...pos(980, 430), fontSize: fs(22, 16), color: SKY }}>Thanks — we’ll call you to confirm your appointment.</p> : <>
            {[[418, "Name*"], [509, "Email Address*", "email"], [597, "Phone Number*", "tel"], [680, "Your Message*"]].map(([y, p, t]) => (
              <input key={p} required type={t || "text"} placeholder={p} className="ab fld" style={{ ...pos(980, y - 8, 780), height: u(36) }} />
            ))}
            <button className="ab lnk font-semibold" style={{ ...pos(980, 830, 780), height: u(56), fontSize: fs(18, 14) }}>Submit</button>
          </>}
        </form>
      </Sec>

      <Sec id="faq" img="s-faq.jpg" alt="Frequently asked questions">
        <p className="ab" style={{ ...pos(161, 149), fontSize: fs(20, 14) }}>FAQs</p>
        <h2 className="ab" style={{ ...pos(161, 181, 739), ...IS, fontSize: fs(70, 34) }}>We Already Know What You Want To Ask</h2>
        <p className="ab" style={{ ...pos(161, 366, 548), fontSize: fs(18, 15), lineHeight: 1.4 }}>{LOREM}</p>
        <L x={207} y={469} href="#contact">Service Appointment</L>
        {FAQ.map((y, i) => (
          <div key={y} className="ab" style={pos(980, y, 780)}>
            <button onClick={() => setOpen(open === i ? -1 : i)} className="block w-full text-left font-bold" style={{ fontSize: fs(18, 14), lineHeight: 1.3, color: i === 0 && open === 0 ? SKY : "#fff", paddingRight: u(150) }}>{Q}</button>
            {open === i && <p className={`font-light ${i ? "mob" : ""}`} style={{ fontSize: fs(18, 14), lineHeight: 1.6, marginTop: u(26), paddingRight: u(150) }}>{LOREM} {LOREM}</p>}
          </div>
        ))}
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Footer">
        <div className="lg:contents grid gap-5 rounded-xl bg-[#151515] p-5">
          <p className="ab" style={{ ...pos(443, 66, 536), fontSize: fs(18, 14), lineHeight: 1.4 }}>{LONG}</p>
          <div className="ab" style={pos(160, 294)}>
            <p style={{ fontSize: fs(24, 17) }}>Quick Links</p>
            <div className="grid" style={{ marginTop: u(26), rowGap: u(16), fontSize: fs(18, 14), fontWeight: 500 }}>{NAV.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</div>
          </div>
          <div className="ab" style={pos(571, 294)}>
            <p style={{ fontSize: fs(24, 17) }}>Contact Info</p>
            <a href="mailto:demo@gmail.com" className="block" style={{ fontSize: fs(14, 13), marginTop: u(30), paddingLeft: u(37) }}>demo@gmail.com</a>
            <a href="tel:+17704909788" className="block" style={{ fontSize: fs(14, 13), marginTop: u(32), paddingLeft: u(37) }}>+1 770-490-9788</a>
          </div>
          <div className="ab" style={pos(1003, 294, 220)}>
            <p style={{ fontSize: fs(24, 17) }}>Hours</p>
            <p style={{ fontSize: fs(14, 13), marginTop: u(26), lineHeight: 1.92 }}>Monday 8:00am - 7:00pm<br />Tuesday 8:00am - 7:00pm<br />Wednesday 8:00am - 7:00pm<br />Thursday 8:00am - 3:00pm<br />Friday 8:00am - 3:00pm<br />Saturday Closed<br />Sunday 8:00am - 3:00pm</p>
          </div>
          <div className="ab" style={pos(1434, 294, 328)}>
            <p style={{ fontSize: fs(24, 17) }}>Subscribe</p>
            {sub ? <p style={{ marginTop: u(26), color: SKY }}>Subscribed — thank you!</p> :
              <form onSubmit={(e) => { e.preventDefault(); setSub(true); }} className="relative" style={{ marginTop: u(26), height: u(50) }}>
                <input type="email" required placeholder="Email Address" className="h-full w-full rounded-full bg-white lg:bg-transparent text-black outline-none placeholder:text-black" style={{ paddingLeft: u(20), fontSize: fs(12, 13), minHeight: 40 }} />
                <button aria-label="Subscribe" className="absolute right-0 top-0 h-full" style={{ width: u(50) }} />
              </form>}
          </div>
          <p className="ab c" style={{ ...pos(0, 653), fontSize: fs(18, 12) }}>Copyright © 2026 Enrique’s AutoCare - All Rights Reserved.</p>
        </div>
      </Sec>
    </div>
  );
}
