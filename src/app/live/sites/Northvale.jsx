"use client";
import { useState } from "react";
import "@fontsource/archivo-black/400.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";

// Coded from "Varient 1" in the Figma file — a variant of the GM Baskerville accounting design, rebuilt
// under its own name (Northvale & Co) with a new NV logo. The photography, gold ring, shapes, cards, icons
// and form fields are the design captured with its text hidden and the old logo swapped out; every heading,
// paragraph, label, link, button and form field is live code.
const A = (f) => `/live/northvale/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const GOLD = "#d29c24";
const DARK = "#222222";
const LOREM = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";
const LOREM2 = "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.";
const CSS = `
.nvx{--u:calc(min(100vw,1920px)/1920);font-family:'DM Sans',sans-serif;color:${DARK};background:#f3f3f3;overflow-x:hidden}
.nvx .sec{position:relative}
.nvx .layer{padding:24px 20px 36px}
.nvx .ab{display:block}.nvx .ab+.ab{margin-top:12px}
.nvx .grp>.ab+.ab{margin-top:6px}
.nvx .hd{font-family:'Archivo Black',sans-serif;font-weight:400;line-height:1.12}
.nvx .pill{display:inline-block;padding:12px 24px;border-radius:999px;background:${GOLD};color:#f4f7ff;font-weight:700}
.nvx .pill.dk{background:${DARK}}
.nvx .fld{display:block;width:100%;margin-top:8px;padding:12px 14px;border:1px solid #cfcfcf;border-radius:8px;background:#fff;font:inherit;color:${DARK}}
@media(min-width:1024px){
  .nvx .layer{position:absolute;inset:0;padding:0}
  .nvx .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .nvx .ab.c{text-align:center}
  .nvx .pill{background:transparent!important;padding:0;border-radius:0}
  .nvx .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);margin:0;border:0;background:transparent;padding:0 ${u(20)};outline:none}
  .nvx .mob{display:none!important}
}
@media(max-width:1023px){.nvx .dsk{display:none!important}.nvx .ab.c{text-align:center}.nvx .dark{background:${DARK};color:#fff}.nvx .gold{background:${GOLD};color:#fff}}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, cls = "", children }) {
  return <section id={id} className={`sec ${cls}`}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const T = ({ x, y, w, s, min = 13, wt = 400, c, center, up, lh = 1.5, as: Tag = "p", cls = "", children }) => (
  <Tag className={`ab ${center ? "c" : ""} ${up ? "uppercase" : ""} ${cls}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), fontWeight: wt, color: c, lineHeight: lh }}>{children}</Tag>
);
const H = ({ x, y, w, s = 50, min = 26, c = DARK, center, as: Tag = "h2", children }) => (
  <Tag className={`ab hd ${center ? "c" : ""}`} style={{ ...pos(x, y, w), fontSize: fs(s, min), color: c }}>{children}</Tag>
);
const Pill = ({ x, y, href = "#contact", dk, s = 20, children }) => (
  <a href={href} className={`ab pill ${dk ? "dk" : ""}`} style={{ ...pos(x, y), fontSize: fs(s, 14) }}>{children}</a>
);
function Logo({ light, size = 1 }) {
  return (
    <span className="inline-flex flex-col leading-none" aria-label="Northvale & Co">
      <span className="hd" style={{ fontSize: `calc(${44 * size} * var(--u) + 10px)`, color: light ? "#fff" : DARK, letterSpacing: "-.02em" }}>N<span style={{ color: GOLD }}>V</span></span>
      <span style={{ fontSize: `calc(${9 * size} * var(--u) + 5px)`, letterSpacing: ".18em", fontWeight: 700, color: light ? "#fff" : DARK, marginTop: 4 }}>NORTHVALE &amp; CO</span>
    </span>
  );
}
const NAV = [["Home", "#top", 917], ["About", "#about", 1011], ["Services", "#services", 1107], ["Payroll Portal", "#pricing", 1220], ["Pricing", "#pricing", 1366]];
const STATS = [["15+", "Years of Experence", 394, 333], ["253", "Clients", 751, 764], ["10", "Certifications", 1104, 1061], ["60", "Team Members", 1462, 1417]];
const SERVICES = [["Bookkeeping", 495, 398, 2825], ["Tax Preparation", 885, 802, 2825], ["Payroll Management", 1265, 1205, 2825], ["Financial Reporting", 464, 398, 3204], ["CFO / Advisory", 888, 802, 3204], ["Compliance & VAT", 1274, 1205, 3204]];
const PLANS = [["Starter", "For small businesses", 245, 6235, 343, 6357, 6440, ["Standard Components", "Easy Setup", "Basic Support", "Limited Customization"], 282, 6492],
  ["Growth", "For growing businesses", 765, 6219, 863, 6373, 6455, ["Essential Features", "User-Friendly Interface", "WordPress setup", "Basic Analytics"], 802, 6508],
  ["Enterprise", "For established businesses", 1285, 6219, 1383, 6373, 6455, ["Premium components", "Design system", "Exclusive Access", "Theme customization"], 1322, 6508]];

export default function Northvale() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="nvx" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between bg-white px-5 py-3 shadow-sm">
        <a href="#top"><Logo /></a>
        <button onClick={() => setMenu(!menu)} className="rounded-full px-4 py-1.5 text-sm text-white" style={{ background: DARK }}>{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl bg-white p-5 shadow-lg">{[...NAV, ["Contact Us", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Northvale & Co accountant in front of the NV ring">
        <a href="#top" className="ab dsk" style={pos(160, 43)}><Logo /></a>
        <div className="dsk">
          {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab hover:text-[#d29c24]" style={{ ...pos(x, 65), fontSize: fs(16, 12) }}>{l}</a>)}
          <a href="#contact" className="ab" style={{ ...pos(1573, 62), fontSize: fs(20, 13), fontWeight: 700, color: "#f4f7ff" }}>Contact Us</a>
        </div>
        <T x={338} y={271} s={20} min={13} c={GOLD} up>Northvale &amp; Co</T>
        <H as="h1" x={160} y={332} w={800} s={65} min={32}>TEAM OF PROVIDING ACCOUNTING SERVICES</H>
        <T x={160} y={565} w={677} s={20} min={14}>{LOREM}</T>
        <Pill x={185} y={765} href="#services">Get Started Now</Pill>
        <div className="grid grid-cols-2 gap-4 lg:block" style={{ marginTop: 20 }}>
          {STATS.map(([n, l, nx, lx]) => (
            <div key={l} className="grp text-center lg:text-left">
              <T x={nx} y={1085} s={62} min={34} wt={700} lh={1.2}>{n}</T>
              <T x={lx} y={1168} w={lx === 333 ? 220 : 180} s={24} min={14}>{l}</T>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="Advisers discussing accounts">
        <T x={1224} y={1454 - 1300} s={20} min={13} c={GOLD} up>About us</T>
        <H x={1046} y={1515 - 1300} w={712}>About Northvale<br />&amp; Co</H>
        <div className="ab" style={{ ...pos(1046, 1643 - 1300, 712), fontSize: fs(20, 14), lineHeight: 1.5 }}><p>{LOREM}</p><p style={{ marginTop: "1.5em" }}>{LOREM2}</p></div>
        <Pill x={1071} y={2035 - 1300} href="#services">Learn More</Pill>
      </Sec>

      <Sec id="services" img="s-svc.jpg" alt="Accounting services">
        <T x={915} y={2451 - 2400} s={20} min={13} c={GOLD} up>Services</T>
        <H x={649} y={2512 - 2400} w={622} center>What We Are Providing</H>
        <div className="grid gap-5 sm:grid-cols-2 lg:block" style={{ marginTop: 16 }}>
          {SERVICES.map(([t, tx, dx, y]) => (
            <div key={t} className="grp text-center">
              <T as="h3" x={tx} y={y - 2400} s={20} min={16} wt={600} c="#000">{t}</T>
              <T x={dx} y={y + 39 - 2400} w={317} s={15} min={13} c="#272d3e" center>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard</T>
            </div>
          ))}
        </div>
        <div className="text-center lg:text-left"><Pill x={879} y={3396 - 2400} href="#contact">Learn More</Pill></div>
      </Sec>

      <Sec id="testimonials" img="s-testi.jpg" alt="Client testimonials" cls="gold">
        <T x={892} y={3826 - 3500} s={20} min={13} c="#fff" up>Testimonials</T>
        <H x={664} y={3887 - 3500} w={592} c="#fff" center>What Our Client’s Say</H>
        <div className="grp" style={{ marginTop: 14 }}>
          <T x={663} y={4101 - 3500} s={23} min={15} c="#fff">5/5</T>
          <T x={617} y={4179 - 3500} w={688} s={23} min={15} c="#fff" lh={1.4}>UI Wiki transformed our design process! The templates are modern, user-friendly, and saved us countless hours</T>
          <T x={730} y={4294 - 3500} s={23} min={15} wt={500} c="#fff">John Walker</T>
          <T x={730} y={4335 - 3500} s={21} min={13} c="rgba(255,255,255,.5)">CEO, company</T>
        </div>
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Contact Northvale & Co">
        <T x={402} y={5068 - 4700} s={20} min={13} c="#cd9824" up>Contact us</T>
        <H x={224} y={5106 - 4700} w={480}>Connect With Us</H>
        <T x={224} y={5182 - 4700} w={480} s={26} min={15} c="#999">We&apos;re here to help – Reach out anytime</T>
        <div className="grp" style={{ marginTop: 10 }}>
          <T x={338} y={5300 - 4700} s={26} min={15}>Email</T>
          <a href="mailto:hello@comany.co" className="ab" style={{ ...pos(338, 5344 - 4700), fontSize: fs(26, 15) }}>Office : hello@comany.co</a>
          <T x={338} y={5417 - 4700} s={26} min={15}>Phone</T>
          <a href="tel:+123456789" className="ab" style={{ ...pos(338, 5462 - 4700), fontSize: fs(26, 15) }}>Office : +123 456 789</a>
        </div>
        {sent ? (
          <p className="ab" style={{ ...pos(989, 4967 - 4700, 705), fontSize: fs(22, 15), background: "#fff", borderRadius: 12, padding: u(30) }}>Thanks — your message is in. We&apos;ll be in touch within one business day.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ marginTop: 20 }}>
            {[["FIRST NAME", 990, 4924, "Jonnie", 989, 4967, 337, 58, "text"], ["LAST NAME", 1357, 4924, "Dawson", 1356, 4967, 338, 58, "text"], ["EMAIL", 990, 5055, "hello@example.com", 989, 5098, 705, 58, "email"]].map(([l, lx, ly, ph, x, y, w, h, t]) => (
              <label key={l} className="block">
                <span className="ab" style={{ ...pos(lx, ly - 4700), fontSize: fs(19, 12), fontWeight: 500, color: "#999", marginTop: 10 }}>{l}</span>
                <input type={t} placeholder={ph} className="fld placeholder:text-[#222]" aria-label={l} required={t !== "text" || l === "FIRST NAME"} style={{ ...pos(x, y - 4700, w, h), fontSize: fs(22, 15) }} />
              </label>
            ))}
            <label className="block">
              <span className="ab" style={{ ...pos(990, 5187 - 4700), fontSize: fs(19, 12), fontWeight: 500, color: "#999", marginTop: 10 }}>Service</span>
              <select className="fld" aria-label="Service" defaultValue="" style={{ ...pos(989, 5229 - 4700, 660, 58), fontSize: fs(22, 15), appearance: "none" }}>
                <option value="" disabled>Select a Service</option>
                {SERVICES.map(([t]) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="ab" style={{ ...pos(990, 5318 - 4700), fontSize: fs(19, 12), fontWeight: 500, color: "#999", marginTop: 10 }}>MESSAGE</span>
              <textarea className="fld placeholder:text-[#222]" placeholder="I’d love to learn more about your services" aria-label="Message" style={{ ...pos(989, 5360 - 4700, 705, 174), fontSize: fs(22, 15), paddingTop: u(16), resize: "none" }} />
            </label>
            <label className="ab flex items-center gap-2" style={{ ...pos(1038, 5565 - 4700), fontSize: fs(22, 14) }}><input type="checkbox" defaultChecked className="lg:hidden" required /> I agree to the Terms and  Condition</label>
            <button type="submit" className="ab pill" style={{ ...pos(1011, 5632 - 4700), fontSize: fs(17, 14), border: 0, cursor: "pointer" }}>Send Now</button>
          </form>
        )}
      </Sec>

      <Sec id="pricing" img="s-price.jpg" alt="Pricing plans">
        <T x={921} y={5970 - 5900} s={20} min={13} c={GOLD} up>Pricing</T>
        <H x={720} y={6031 - 5900} w={480} center>Choose Your Plan</H>
        <T x={501} y={6106 - 5900} w={917} s={24} min={14} c="#999" center>Whether you&apos;re just starting or scaling up, we have the right plan for you</T>
        <div className="grid gap-6 sm:grid-cols-3 lg:block" style={{ marginTop: 16 }}>
          {PLANS.map(([n, sub, x, y, bx, by, iy, items, ix, iy0]) => (
            <div key={n} className="grp rounded-xl bg-white p-4 lg:rounded-none lg:bg-transparent lg:p-0">
              <T x={x} y={y - 5900} s={19} min={14}>{n}</T>
              <T x={x} y={y + 40 - 5900} w={250} s={24} min={15} c="#999" lh={1.25}>{sub}</T>
              <a href="#contact" className="ab pill" style={{ ...pos(bx, by - 5900), fontSize: fs(24, 15), fontWeight: 600 }}>Choose this plan</a>
              <T x={x} y={iy - 5900} s={24} min={15}>What’s included:</T>
              {items.map((it, i) => <T key={it} x={ix} y={iy0 + i * 44 - 5900} s={21} min={14} c={n === "Starter" ? "#999" : "#7c818f"}><span className="lg:hidden">✦ </span>{it}</T>)}
            </div>
          ))}
        </div>
        <div className="text-center lg:text-left"><Pill x={875} y={6772 - 5900}>Get a Quote</Pill></div>
      </Sec>

      <Sec id="consult" img="s-cta.jpg" alt="Book a consultation" cls="gold">
        <H x={247} y={7166 - 6860} w={1425} c="#fff" center>Book Consultation</H>
        <div className="ab c" style={{ ...pos(247, 7240 - 6860, 1425), fontSize: fs(20, 14), lineHeight: 1.6, color: "#fff" }}><p>{LOREM}</p><p style={{ marginTop: "1.5em" }}>{LOREM2}</p></div>
        <div className="text-center lg:text-left"><Pill x={836} y={7504 - 6860} dk>Book a Consultation</Pill></div>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Northvale & Co footer" cls="dark">
        <a href="#top" className="ab" style={pos(200, 7950 - 7800)}><Logo light /></a>
        <T x={200} y={8030 - 7800} w={533} s={20} min={14} c="#fff">{LOREM}</T>
        <div className="grid grid-cols-2 gap-4 lg:block" style={{ marginTop: 18 }}>
          <div className="grp">
            <T x={1025} y={7950 - 7800} s={24} min={16} c="#fff">Quick Links</T>
            {["Home", "About", "Services", "Pricing", "Payroll Portal", "Testimonials", "Contact Us"].map((l, i) => <a key={l} href={`#${["top", "about", "services", "pricing", "pricing", "testimonials", "contact"][i]}`} className="ab text-white hover:text-[#d29c24]" style={{ ...pos(1025, 8003 + i * 38.7 - 7800), fontSize: fs(21, 14) }}>{l}</a>)}
          </div>
          <div className="grp">
            <T x={1439} y={7950 - 7800} s={24} min={16} c="#fff">Legal Links</T>
            {["Privacy Policy", "Cookie Policy", "Disclaimer", "Copyright"].map((l, i) => <a key={l} href="#top" className="ab text-white hover:text-[#d29c24]" style={{ ...pos(1439, 8003 + i * 39 - 7800), fontSize: fs(21, 14) }}>{l}</a>)}
          </div>
        </div>
        <T x={200} y={8402 - 7800} w={700} s={24} min={13} c="rgba(255,255,255,.8)">© Copyright 2025 Northvale &amp; Co. All Rights Reserved.</T>
        <a href="#top" className="ab text-white" style={{ ...pos(1535, 8402 - 7800), fontSize: fs(24, 14) }}>Back to top</a>
      </Sec>
    </div>
  );
}
