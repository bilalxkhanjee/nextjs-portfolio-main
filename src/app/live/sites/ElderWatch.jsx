"use client";
import { useState } from "react";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/titillium-web/600.css";
import "@fontsource/titillium-web/700.css";
import "@fontsource/signika/600.css";
import "@fontsource/inter/700.css";

// Coded from "Elder Watch" in the Figma file. Photos, cards, icons, form outlines and the two-tone hero
// headline are the design captured with its live text hidden; navigation, copy, stats, product and
// feature cards, contact form, blog titles and footer are live code.
const A = (f) => `/live/elder-watch/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const INK = "#16233c";
const NAVY = "#013048";
const SLATE = "#677791";
const CSS = `
.elw{--u:calc(min(100vw,1920px)/1920);font-family:Poppins,sans-serif;color:${INK};background:#fff;overflow-x:hidden}
.elw .sec{position:relative}
.elw .layer{padding:22px 20px 34px}
.elw .ab{display:block}.elw .ab+.ab{margin-top:10px}
.elw .grp>.ab+.ab{margin-top:6px}
.elw .ti{font-family:'Titillium Web',sans-serif}
.elw .btn{display:inline-block;padding:12px 24px;border-radius:10px;background:${NAVY};color:#fff;font-weight:500;margin-top:12px}
.elw .fld{width:100%;background:transparent;border:1px solid #fff;border-radius:14px;color:#fff;padding:12px 16px;outline:none}
.elw .fld::placeholder{color:#fff}
.elw .sub{background:#2b3a55}
@media(min-width:1024px){
  .elw .layer{position:absolute;inset:0;padding:0}
  .elw .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .elw .ab.c{text-align:center}
  .elw .btn{background:transparent;padding:0;border-radius:0;margin:0}
  .elw .fld{border-color:transparent}
  .elw .sub{background:transparent}
  .elw .mob{display:none!important}
  .elw .nwd{white-space:nowrap}
}
@media(max-width:1023px){.elw .dsk{display:none!important}.elw .ab.c{text-align:center}}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { height: u(h) } : {}) });
function Sec({ id, img, alt, bg, children }) {
  return <section id={id} className="sec" style={{ background: bg }}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 400, c, ti, center, lh = 1.5, nw, as: Tag = "p", style, children }) => (
  <Tag className={`ab ${ti ? "ti" : ""} ${center ? "c" : ""} ${nw ? "nwd" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh, ...style }}>{children}</Tag>
);
const NAV = [["Home", "#top", 985], ["About", "#why", 1137], ["Services", "#products", 1266], ["Blogs", "#blogs", 1415], ["Get Quote", "#contact", 1539], ["Contact us", "#contact", 1705]];
const STATS = [["11+", "EXPERENCE", 150, 131, 157], ["25+", "PRODUCTS", 370, 354, 155], ["100+", "PROJECTS DONE", 616, 576, 232]];
const FEAT = [
  ["Innovation", "Our cutting-edge technology ensures that your elderly loved ones receive the best care possible, utilizing the latest advancements in monitoring.", 220, 339, 1429],
  ["High Quality", "We provide only the most reliable, high-quality devices that deliver exceptional performance for long-term peace of mind.", 615, 312, 1429],
  ["Best Product", "Our products are carefully selected and rigorously tested to ensure they meet the unique needs of elderly care and home monitoring.", 987, 312, 1428],
  ["Top Services", "We offer unmatched customer service, with 24/7 support and professional guidance to help you choose and maintain your system.", 1376, 312, 1429]];
const BENEFITS = [["24/7 Monitoring", "Round-the-clock surveillance for total peace of mind.", 2272], ["Real-Time Alerts", "Instant notifications for any unusual activity.", 2433], ["Customizable Solutions", "Flexible plans tailored to fit every home and care need.", 2595]];
const PRODUCTS = [
  ["In-Door Wifi Camers", "Keep an eye on your loved ones indoors, ensuring they are safe and secure from the comfort of your mobile device.", 323, 3739],
  ["Out-Door Wifi Camers", "Monitor surroundings and access points with weatherproof cameras that offer sharp images in any lighting conditions.", 1075, 3739],
  ["Video Door Bell", "Know who's at the door instantly with two-way audio, motion detection, and HD video streaming, offering an extra layer of security for your loved ones.", 321, 4549],
  ["Battery Operated Cameras", "Wireless, energy-efficient cameras that are easy to install and provide uninterrupted surveillance during power outages.", 1075, 4549]];
const IMPORTANT = [
  ["Remote Viewing", "Access live footage and recordings from anywhere, anytime, directly on your phone or tablet.", 133],
  ["Two-Way Talk", "Stay connected with real-time conversations, allowing you to check in and provide reassurance whenever needed.", 697],
  ["Person Detection", "Intelligent alerts only for human movement, so you aren’t bothered by false alarms from pets or random objects.", 1261]];
const KEY = [
  ["Customized Security Solutions", "Personalize every aspect of your monitoring system, from cameras to notifications, ensuring it fits your family's needs.", 173, 8443],
  ["24/7 Incident Response", "Get immediate assistance with live monitoring and emergency response options if something unexpected occurs.", 173, 8841],
  ["Vulnerability Assessment", "Our experts analyze your home's setup to find the best spots for installing cameras and ensuring complete coverage.", 1430, 8443],
  ["User Training Programs", "We guide you through each step, from installation to daily usage, so you can confidently operate the system.", 1430, 8841]];
const BLOGS = [["How to Choose the Right Elderly Monitoring System", 207], ["Top Benefits of Video Monitoring for Seniors", 741], ["Improving Elderly Care with Advanced Technology", 1276]];

export default function ElderWatch() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const [sub, setSub] = useState(false);
  return (
    <div className="elw" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-white px-5 py-3 shadow-sm">
        <a href="#top" className="text-xl font-bold" style={{ fontFamily: "Inter" }}>Elder Watch</a>
        <button onClick={() => setMenu(!menu)} className="rounded-lg px-4 py-1.5 text-sm text-white" style={{ background: NAVY }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl bg-white p-5 shadow-lg">{NAV.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Elder Watch monitoring solutions — two women with a home camera" bg="#dcdfe4">
        <div className="dsk">
          <a href="#top" className="ab" style={{ ...pos(163, 30), fontFamily: "Inter", fontWeight: 700, fontSize: fs(40, 16), color: INK }}>Elder Watch</a>
          {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab ti nwd" style={{ ...pos(x, 32), fontSize: fs(21, 11), fontWeight: 600, color: INK }}>{l}</a>)}
        </div>
        <h1 className="sr-only">Elder Watch Monitoring Solutions</h1>
        <T x={131} y={483} w={807} s={29} min={15} lh={1.55}>Caring for an elderly relative can be difficult. Now you can stay connected using our innovative monitoring solutions that include free remote viewing and two-way audio communication.</T>
        <div className="mt-4 grid grid-cols-3 gap-3 lg:block">
          {STATS.map(([n, l, x, lx, lw]) => (
            <div key={l} className="grp">
              <T x={lx} y={747} w={lw} s={67} min={28} wt={600} center lh={1.2}>{n}</T>
              <T x={lx} y={826} w={lw} s={29} min={11} center nw>{l}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="features" img="s-feat.jpg" alt="Innovation, high quality, best product and top services">
        <div className="grid gap-4 sm:grid-cols-2 lg:block">
          {FEAT.map(([h, d, x, w, y]) => (
            <div key={h} className="grp rounded-2xl p-4 lg:rounded-none lg:p-0" style={{ background: h === "Best Product" ? NAVY : SLATE }}>
              <T as="h3" x={x === 220 ? 233 : x} y={y - 1107} w={312} s={33} min={18} wt={600} c="#fff" center lh={1.3}>{h}</T>
              <T x={x} y={y + 48 - 1107} w={w} s={21} min={13} c="#fff" center lh={1.55}>{d}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="why" img="s-why.jpg" alt="Tablet showing camera feeds and an outdoor security camera">
        <div className="rounded-2xl p-4 lg:rounded-none lg:p-0" style={{ background: SLATE }}>
          <T as="h2" x={661} y={1917 - 1850} w={380} s={67} min={28} wt={500} c="#fff" lh={1.25}>Why Elder Watch?</T>
          <div className="ab" style={{ ...pos(661, 2118 - 1850, 461), fontSize: fs(24, 14), color: "#fff", lineHeight: 1.6, textAlign: "justify" }}>
            <p style={{ fontWeight: 600 }}>Your Trusted Partner in Elderly Care</p>
            <p style={{ marginTop: u(20) }}>Our mission is to bring families closer and ensure that your elderly loved ones receive the care they need, even when you can&apos;t be there. Our innovative solutions are designed to fit seamlessly into their lifestyle, ensuring constant protection and communication.</p>
          </div>
          <a href="#products" className="ab btn" style={{ ...pos(704, 2776 - 1850), fontSize: fs(27, 14) }}>Learn More</a>
        </div>
        <T as="h3" x={1217} y={2048 - 1850} w={431} s={47} min={22} wt={500} c={NAVY} lh={1.3}>Key Benefits of Choosing Elder Watch:</T>
        {BENEFITS.map(([h, d, y]) => (
          <div key={h} className="grp" style={{ marginTop: 14 }}>
            <T as="h4" x={1292} y={y - 1850} s={32} min={16} wt={500} c={NAVY} nw lh={1.2}>{h}</T>
            <T x={1299} y={y + 33 - 1850} w={356} s={24} min={13} c={SLATE} lh={1.45}>{d}</T>
          </div>
        ))}
      </Sec>

      <Sec id="products" img="s-prod.jpg" alt="Indoor and outdoor wifi cameras, video doorbell and battery cameras">
        <T as="h2" x={495} y={3081 - 2960} w={941} s={67} min={26} wt={500} c={NAVY} center lh={1.35}>Popular Elderly Monitoring Solutions:</T>
        <div className="grid gap-5 sm:grid-cols-2 lg:block" style={{ marginTop: 16 }}>
          {PRODUCTS.map(([h, d, x, y]) => (
            <div key={h} className="grp">
              <T as="h3" x={x} y={y - 2960} w={524} s={32} min={17} wt={600} c={SLATE} center lh={1.3}>{h}</T>
              <T x={x + 58} y={y + 55 - 2960} w={420} s={21} min={13} c={SLATE} lh={1.55}>{d}</T>
              <a href="#contact" className="ab btn c" style={{ ...pos(x - 2, y + 252 - 2960, 524), fontSize: fs(32, 15), fontWeight: 600, background: SLATE }}>Shop Now</a>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="video" img="s-video.jpg" alt="Security cameras on a wall — play video" />

      <Sec id="important" img="s-imp.jpg" alt="Remote viewing, two-way talk and person detection">
        <T as="h2" x={452} y={6224 - 6100} w={1015} s={67} min={26} wt={500} c={NAVY} center lh={1.35}>Important Elderly Monitoring Features:</T>
        <div className="grid gap-5 sm:grid-cols-3 lg:block" style={{ marginTop: 16 }}>
          {IMPORTANT.map(([h, d, x]) => (
            <div key={h} className="grp">
              <T as="h3" x={x} y={6857 - 6100} w={524} s={32} min={17} wt={600} c={NAVY} center lh={1.3}>{h}</T>
              <T x={x + 40} y={6912 - 6100} w={444} s={21} min={13} c={NAVY} lh={1.55}>{d}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="peace" img="s-peace.jpg" alt="Older couple relaxing on a sofa at home">
        <T as="h3" x={147} y={7721 - 7350} w={1628} s={32} min={18} wt={600} center lh={1.3}>Give Yourself Peace-of-Mind</T>
        <T x={300} y={7776 - 7350} w={1320} s={21} min={13} center lh={1.55}>Home monitoring cameras are easy to use and full of cutting-edge features to keep you close. So there will be no more worrisome hours wondering about your elderly relatives whether you&apos;re halfway around the world or just a room away.</T>
      </Sec>

      <Sec id="key" img="s-key.jpg" alt="Caregiver holding an elderly hand wearing an alert band">
        <T x={353} y={8048 - 7950} w={1215} s={28} min={13} wt={600} ti c={NAVY} center>FEATURE POINT</T>
        <T as="h2" x={353} y={8092 - 7950} w={1215} s={67} min={26} wt={500} c={NAVY} center lh={1.3}>Key Service Features Protecting You</T>
        <T x={353} y={8198 - 7950} w={1215} s={21} min={13} c={NAVY} center>Our service goes beyond monitoring. We provide additional security layers to safeguard your loved ones at all times.</T>
        <div className="grid gap-5 sm:grid-cols-2 lg:block" style={{ marginTop: 16 }}>
          {KEY.map(([h, d, x, y]) => (
            <div key={h} className="grp">
              <T as="h3" x={x} y={y - 7950} w={317} s={37} min={19} wt={600} ti c={NAVY} lh={1.15}>{h}</T>
              <T x={x} y={y + 107 - 7950} w={317} s={21} min={13} c={NAVY} lh={1.55}>{d}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="about" img="s-nobody.jpg" alt="Outdoor security camera and customer testimonial">
        <T as="h2" x={153} y={9359 - 9200} w={600} s={67} min={26} wt={500} c={NAVY} lh={1.35}>Nobody Secures Better Than Us</T>
        <T x={829} y={9359 - 9200} w={937} s={21} min={13} c={NAVY} lh={1.6}>At Elder Watch, security and peace of mind come first. With years of experience in the industry, we&apos;ve built our reputation by offering top-notch products and services that keep families connected and secure. From simple doorbell cameras to comprehensive home surveillance systems, we provide everything you need to safeguard the elderly members of your family.</T>
        <a href="#contact" className="ab" style={{ ...pos(829, 9550 - 9200), fontSize: fs(21, 14), color: NAVY, textDecoration: "underline" }}>Learn More</a>
        <div className="rounded-2xl p-4 lg:rounded-none lg:p-0" style={{ background: NAVY, marginTop: 14 }}>
          <T x={924} y={9780 - 9200} w={717} s={21} min={13} c="#fff" lh={1.6}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum congue metus quis accumsan euismod. Maecenas sed est mollis, convallis nisi convallis, imperdiet massa.</T>
          <T x={1020} y={9904 - 9200} s={37} min={18} wt={600} ti c="#fff" nw lh={1.2}>Rosemary Mante</T>
          <T x={1020} y={9957 - 9200} s={16} min={12} c="#fff" nw>Human Integration Agent</T>
        </div>
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Indoor pan-tilt camera" bg={SLATE}>
        <T as="h2" x={149} y={10515 - 10395} w={588} s={67} min={28} wt={500} c="#fff" lh={1.3}>Contact Us</T>
        <div className="ab" style={{ ...pos(149, 10633 - 10395, 588), fontSize: fs(24, 14), color: "#fff", lineHeight: 1.45 }}>
          <p style={{ fontWeight: 600 }}>Get Started Today</p>
          <p>Ready to create a safe environment for your loved ones? Reach out to us and we&apos;ll help you choose the best monitoring solution for your home.</p>
        </div>
        <a href="#contact-form" className="ab btn" style={{ ...pos(192, 10879 - 10395), fontSize: fs(27, 14) }}>Learn More</a>
        <form id="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-5 grid gap-3 lg:contents">
          {[["Name", 10579, "text"], ["Email", 10675, "email"]].map(([l, y, t]) => <input key={l} required type={t} placeholder={l} aria-label={l} className="ab fld" style={{ ...pos(1278, y - 10395 - 18, 492, 64), fontSize: fs(24, 14) }} />)}
          <select aria-label="Select a product" defaultValue="" className="ab fld" style={{ ...pos(1278, 10771 - 10395 - 18, 492, 64), fontSize: fs(24, 14), appearance: "none" }}>
            <option value="" disabled>Select</option>
            {PRODUCTS.map(([p]) => <option key={p} style={{ color: INK }}>{p}</option>)}
          </select>
          <textarea placeholder={sent ? "Thanks — we'll be in touch soon." : "Message"} aria-label="Message" className="ab fld" style={{ ...pos(1278, 10869 - 10395 - 12, 492, 192), fontSize: fs(24, 14), resize: "none" }} />
          <button type="submit" className="btn mob">{sent ? "Sent" : "Send"}</button>
        </form>
      </Sec>

      <Sec id="blogs" img="s-blogs.jpg" alt="Blog articles about elderly monitoring cameras">
        <T as="h2" x={181} y={11379 - 11219} w={1557} s={67} min={26} wt={500} c={NAVY} center lh={1.3}>Blogs &amp; Articles:</T>
        <T x={181} y={11493 - 11219} w={1557} s={29} min={14} center lh={1.55}>Explore our articles on elderly safety, smart monitoring solutions, and more to make informed decisions about protecting your family.</T>
        <div className="grid gap-3 lg:block" style={{ marginTop: 14 }}>
          {BLOGS.map(([t, x]) => <a key={t} href="#blogs" className="ab rounded-xl p-3 lg:rounded-none lg:p-0" style={{ ...pos(x, 12263 - 11219, 435), fontSize: fs(29, 15), fontWeight: 600, color: "#fff", background: "#16233c", lineHeight: 1.45 }}><span className="lg:bg-transparent">{t}</span></a>)}
        </div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Elder Watch footer" bg="#dcdfe4">
        <a href="#top" className="ab" style={{ ...pos(188, 12778 - 12640), fontFamily: "Inter", fontWeight: 700, fontSize: fs(40, 18), color: INK }}>Elder Watch</a>
        <T x={131} y={12848 - 12640} w={361} s={21} min={13} lh={1.5}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />Morbi sit amet neque tortor.</T>
        <div className="grid grid-cols-2 gap-4 lg:block" style={{ marginTop: 14 }}>
          <div className="grp">
            <T x={557} y={12768 - 12640} s={28} min={16} wt={700} ti nw>Quick Links</T>
            {[["Our Service", "#products"], ["About Us", "#about"], ["Pricing", "#contact"], ["Testimonial", "#about"]].map(([l, h], j) => <a key={l} href={h} className="ab" style={{ ...pos(557, 12853 + j * 52.3 - 12640), fontSize: fs(21, 13), color: INK }}>{l}</a>)}
          </div>
          <div className="grp">
            <T x={758} y={12768 - 12640} s={28} min={16} wt={700} ti nw>Contact Us</T>
            <a href="mailto:hello@website.com" className="ab" style={{ ...pos(790, 12853 - 12640), fontSize: fs(21, 13), color: INK }}>hello@website.com</a>
            <T x={790} y={12906 - 12640} s={21} min={13} nw>838 Cantt Sialkot, ENG</T>
            <a href="tel:+025421234560" className="ab" style={{ ...pos(790, 12958 - 12640), fontSize: fs(21, 13), color: INK }}>+02 5421234560</a>
          </div>
        </div>
        <T x={1213} y={12768 - 12640} s={28} min={16} wt={600} nw style={{ fontFamily: "Signika, sans-serif" }}>Newsletter</T>
        <form onSubmit={(e) => { e.preventDefault(); setSub(true); }} className="ab items-center" style={{ ...pos(1230, 12872 - 12640, 560), display: "flex" }}>
          <input type="email" required placeholder={sub ? "Subscribed — thank you" : "Enter your email"} aria-label="Email" className="min-w-0 flex-1 bg-transparent py-2 outline-none" style={{ fontSize: fs(21, 13), color: "#4a4a4a" }} />
          <button type="submit" className="ti sub rounded-full px-5 py-2 lg:p-0" style={{ fontSize: fs(32, 15), fontWeight: 600, color: "#ede8e5", minWidth: u(200) }}>Subscribe</button>
        </form>
      </Sec>
    </div>
  );
}
