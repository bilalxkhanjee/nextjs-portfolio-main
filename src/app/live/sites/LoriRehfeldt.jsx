"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/montserrat/800.css";
import "@fontsource/cinzel/400.css";
import "@fontsource/dancing-script/500.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

// Coded from the "Lori Rehfeldt - Author Website" Figma design. Every section's artwork
// (backgrounds, book mockups, photos, podcast cards) is the design itself, captured from
// the file with the text and buttons hidden; all text, buttons and forms are live code on
// top. Desktop positions follow the 1920px canvas via --u; on phones the art sits above
// the text.
const A = (f) => `/live/lori-rehfeldt/${f}`;
const NAVY = "#030315", GOLD = "linear-gradient(180deg,#f5d24c 0%,#d9a521 55%,#c18b12 100%)";
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const CSS = `
.lr{--u:calc(min(100vw,1920px)/1920);font-family:'Segoe UI',Inter,system-ui,sans-serif;font-weight:600;color:#fff;background:${NAVY};overflow-x:hidden}
.lr .mont{font-family:Montserrat,sans-serif;font-weight:800;text-transform:uppercase;line-height:1.12}
.lr .sec{position:relative}
.lr .layer{padding:28px 20px 40px}
.lr .ab{display:block}
.lr .ab+.ab{margin-top:18px}
@media(min-width:1024px){
  .lr .layer{position:absolute;inset:0;padding:0}
  .lr .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .lr .ab.c{left:0;right:0;text-align:center}
}
@media(max-width:1023px){.lr .ab.c{text-align:center}.lr .mob-hide{display:none}}
`;
const pos = (x, y, w) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}) });

function Gold({ children, href = "#contact", dark, white, type, onClick }) {
  const Tag = type ? "button" : "a";
  return (
    <Tag type={type} href={type ? undefined : href} onClick={onClick} className="inline-grid place-items-center rounded-[9px] transition duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_10px_24px_rgba(217,165,33,.35)]"
      style={{ background: white ? "#fff" : dark ? "#000" : GOLD, color: dark ? "#fff" : white ? "#383838" : NAVY, width: "max(120px, calc(180 * var(--u)))", height: "max(42px, calc(58 * var(--u)))", fontSize: fs(18, 14) }}>{children}</Tag>
  );
}
function Sec({ id, img, alt, children, className = "" }) {
  return (
    <section id={id} className={`sec ${className}`}>
      <img src={A(img)} alt={alt} className="block w-full" />
      <div className="layer">{children}</div>
    </section>
  );
}

const LINKS = [["Home", "#top"], ["About Us", "#about"], ["Books", "#books"], ["Podcast", "#podcast"], ["Media", "#media"], ["Shop", "#shop"], ["Contact", "#contact"]];
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 lg:px-[calc(160*var(--u))]" style={{ height: "max(64px, calc(110 * var(--u)))" }}>
      <a href="#top" style={{ fontFamily: "Cinzel, serif", fontWeight: 400, fontSize: fs(44.9, 24) }}>Lori Rehfeldt</a>
      <nav className="hidden items-center lg:flex" style={{ gap: u(48), fontSize: fs(20, 14) }}>
        {LINKS.map(([l, h], k) => <a key={l} href={h} className={`transition hover:text-[#f5d24c] ${k === 0 ? "rounded-full border border-white/60 px-[calc(22*var(--u))] py-[calc(8*var(--u))]" : ""}`}>{l}</a>)}
      </nav>
      <div className="flex items-center gap-3">
        <span className="hidden sm:block"><Gold href="#contact">Get Started</Gold></span>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-[9px] lg:hidden" style={{ background: GOLD, color: NAVY }}>{open ? "✕" : "☰"}</button>
      </div>
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute inset-x-4 top-full grid gap-1 rounded-2xl bg-[#0b0b22] p-3 shadow-2xl lg:hidden">
          {LINKS.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 hover:bg-white/10">{l}</a>)}
        </motion.div>
      )}</AnimatePresence>
    </header>
  );
}

const PRODUCTS = ["We Ain’t Got a Barrel of Money", "Lori Rehfeldt Tee", "Rendlesham Lone Ranger", "Signature Mug", "Rendlesham Lone Ranger", "Signature Mug", "We Ain’t Got a Barrel of Money", "Lori Rehfeldt Tee"];
const PRICES = ["$18.99", "$24.00", "$19.99", "$14.00", "$19.99", "$14.00", "$18.99", "$24.00"];

export default function LoriRehfeldt() {
  const [cart, setCart] = useState([]);
  const [sent, setSent] = useState(false);
  const add = (k) => setCart((c) => (c.includes(k) ? c : [...c, k]));
  const field = "w-full rounded-[10px] bg-[#0b0b22] px-4 text-white outline-none ring-1 ring-white/5 transition placeholder:text-[#6e6e6e] focus:ring-[#d9a521] lg:bg-transparent lg:ring-0 lg:focus:ring-1";
  return (
    <div className="lr">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="relative">
        <Nav />
        <Sec id="top" img="s-hero.jpg" alt="Misty forest with the book We Ain’t Got a Barrel of Money">
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="ab mont" style={{ ...pos(161, 256, 900), fontSize: fs(75, 32) }}>We Ain’t got a<br />barrel of money</motion.h1>
          <p className="ab leading-[1.6]" style={{ ...pos(161, 451, 920), fontSize: fs(18, 14) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
          <div className="ab flex gap-4" style={{ ...pos(161, 561), gap: u(20) }}><Gold href="#books">Read More</Gold><Gold white href="#shop">Buy Now</Gold></div>
          <div className="ab" style={pos(361, 755, 420)}>
            <p className="mont" style={{ fontSize: fs(31.8, 20) }}>lori rehfeldt</p>
            <p className="mt-2 leading-[1.4]" style={{ fontSize: fs(18, 14) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            <a href="#about" className="mt-3 inline-block underline underline-offset-4 hover:text-[#f5d24c]" style={{ fontSize: fs(18, 13) }}>READ MORE</a>
          </div>
        </Sec>
      </div>

      <Sec id="shop" img="s-shop.jpg" alt="Bookstore products: books, mug and t-shirt">
        <h2 className="ab mont text-[#ddd]" style={{ ...pos(166, 107), fontSize: fs(75, 30) }}>BookStore/Shop</h2>
        <p className="ab leading-[1.6] text-[#ddd]" style={{ ...pos(1247, 95, 520), fontSize: fs(18, 14) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley</p>
        {PRODUCTS.map((p, k) => {
          const x = [160, 565, 970, 1375][k % 4], y = k < 4 ? 648 : 1158;
          return (
            <div key={k} className="ab mob-hide" style={pos(x, y, 385)}>
              <p className="font-normal" style={{ fontSize: fs(25, 15) }}>{p}</p>
              <div className="mt-1 flex items-center justify-between font-normal" style={{ fontSize: fs(25, 15) }}><span>{PRICES[k]}</span>
                <button onClick={() => add(k)} className="rounded-full border border-white/30 px-3 py-1 text-[13px] transition hover:border-[#d9a521] hover:text-[#f5d24c]">{cart.includes(k) ? "Added ✓" : "Add to cart"}</button>
              </div>
            </div>
          );
        })}
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 lg:hidden">{PRODUCTS.slice(0, 4).map((p, k) => <button key={k} onClick={() => add(k)} className="rounded-xl bg-white/5 p-3 text-left text-[14px] font-normal"><span className="block">{p}</span><span className="text-white/70">{PRICES[k]} · {cart.includes(k) ? "Added ✓" : "Add"}</span></button>)}</div>
        <div className="ab c" style={pos(0, 1280)}><Gold href="#shop">View All{cart.length ? ` (${cart.length})` : ""}</Gold></div>
      </Sec>

      <Sec id="books" img="s-rend.jpg" alt="Rendlesham Lone Ranger book mockup in a foggy forest">
        <h2 className="ab mont" style={{ ...pos(160, 112, 820), fontSize: fs(75, 30) }}>Rendlesham<br />Lone Ranger</h2>
        <p className="ab leading-[1.6]" style={{ ...pos(160, 293, 820), fontSize: fs(18, 14) }}>Rendlesham Lone Ranger: Precursor to the Rendlesham Forest Incident is a unique blend of memoir and investigation, offering a personal journey through one of the most enigmatic military assignments in modern history. Lori takes readers on a road map of her experiences at RAF Bentwaters and RAF Woodbridge, where she encountered unexplained phenomena, from dimensional energy shifts to interactions with non-human intelligences. As an intuitive and empathetic observer, she weaves together personal insights, historical context, and emerging patterns that suggest a deeper, ancient connection to the land. This book serves as both a personal testimony and a broader exploration of the forces that continue to shape our reality.</p>
        <div className="ab flex" style={{ ...pos(160, 594), gap: u(25) }}><Gold href="#books">Read More</Gold><Gold white href="#shop">Buy Now</Gold></div>
      </Sec>

      <Sec img="s-barrel.jpg" alt="We Ain’t Got a Barrel of Money book over a vintage family photo">
        <h2 className="ab mont text-[#ddd]" style={{ ...pos(938, 64, 820), fontSize: fs(75, 30) }}>We Ain’t Got a<br />Barrel of Money</h2>
        <div className="ab leading-[1.6] text-[#ddd]" style={{ ...pos(938, 245, 830), fontSize: fs(18, 14) }}>
          <p>Life in Nesconset during the late 1950s was far from glamorous—but it was full of grit, laughter, and love. In this heartfelt memoir, author Lori Rehfeldt channels the voice of her oldest sister, Christine, to tell the story of their spirited Long Island family from the late ’50s through the mid-1960s.</p>
          <p className="mt-[1.2em]">With sharp wit and tender honesty, Christine recalls a childhood of crowded bedrooms, shared secrets, and parents doing their best with what little they had. It’s a time of clotheslines and TV trays, drive-in movies and neighborhood scuffles—when even with no barrel of money, there was plenty to go around.</p>
          <p className="mt-[1.2em]">We Ain’t Got a Barrel of Money is a nostalgic, humorous, and deeply personal glimpse into a family that may not have had much, but made every moment count.</p>
        </div>
        <div className="ab flex" style={{ ...pos(938, 642), gap: u(25) }}><Gold href="#books">Read More</Gold><Gold white href="#shop">Buy Now</Gold></div>
      </Sec>

      <Sec id="podcast" img="s-pod.jpg" alt="Podcast episodes with headphones and microphones">
        <h2 className="ab c mont" style={{ ...pos(0, 111), fontSize: fs(75, 26) }}>Some of the best podcast<br />by lori rehfeldt</h2>
        {[[394, 440], [783, 427], [1174, 442], [397, 921], [783, 870]].map(([x, y], k) => (
          <a key={k} href="#podcast" className="ab mob-hide group" style={pos(x, y, 330)}>
            <p className="font-bold uppercase leading-tight transition group-hover:text-[#f5d24c]" style={{ fontSize: fs(22.9, 15), fontFamily: "Segoe UI, Inter" }}>Lorem ipsum is dummy text</p>
            <p className="mt-2 font-normal text-white/85" style={{ fontSize: fs(13, 12) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          </a>
        ))}
        <a href="#podcast" className="ab mont mob-hide text-center transition hover:text-[#f5d24c]" style={{ ...pos(1180, 1064, 340), fontSize: fs(35, 18) }}>View all<br />podcasts</a>
        <div className="flex justify-center lg:hidden"><Gold href="#podcast">View All Podcasts</Gold></div>
      </Sec>

      <Sec id="about" img="s-about.jpg" alt="Portrait of author Lori Rehfeldt">
        <h2 className="ab mont" style={{ ...pos(865, 78), fontSize: fs(83.4, 30) }}>About the aUTHOR</h2>
        <p className="ab leading-[1.6]" style={{ ...pos(865, 188, 930), fontSize: fs(18, 14) }}>Major Lori Rehfeldt is a retired U.S. Army Reserve Major and former U.S. Air Force Airman with over 27 years of combined military service. She served at RAF Bentwaters and RAF Woodbridge in the late 1970s and early 1980s, placing her at the center of events that would later become known as the Rendlesham Forest Incident.</p>
        <p className="ab leading-[1.6]" style={{ ...pos(865, 324, 930), fontSize: fs(18, 14) }}>Lori’s work bridges lived experience, historical context, and thoughtful inquiry. As both an enlisted Airman and later a commissioned Army officer, she brings a rare dual perspective to her writing—grounded, disciplined, and deeply human.</p>
        <p className="ab mont text-center text-[#ddd]" style={{ ...pos(865, 458, 925), fontSize: fs(38.7, 22) }}>lori rehfeldt</p>
        <p className="ab text-[#ddd]" style={{ ...pos(865, 536), fontFamily: "'Dancing Script', cursive", fontWeight: 500, fontSize: fs(53.2, 32) }}>Lori Rehfeldt</p>
        <div className="ab" style={pos(865, 627)}><Gold href="#media">Read More</Gold></div>
      </Sec>

      <Sec id="media" img="s-media.jpg" alt="Archive photos from Lori’s years of service">
        <h2 className="ab mont text-[#ddd]" style={{ ...pos(159, 178), fontSize: fs(75, 32), lineHeight: 0.98 }}>Media<span className="relative" style={{ fontSize: "1.77em", color: "#e0b12e", marginLeft: "-0.06em", top: "0.18em", lineHeight: 0 }}>&amp;</span><br />Press</h2>
        <div className="ab leading-[1.6] text-[#ddd]" style={{ ...pos(675, 95, 1130), fontSize: fs(18, 14) }}>
          <p>Major Lori Rehfeldt is a retired U.S. Army Reserve Major and former U.S. Air Force Airman with over 27 years of combined military service. She was stationed at RAF Bentwaters and RAF Woodbridge in the late 1970s and early 1980s, placing her at the center of events that would later become known as the Rendlesham Forest Incident.</p>
          <p className="mt-[1.2em]">As both an enlisted Airman and later a commissioned officer, Rehfeldt brings a rare dual perspective to her work—one rooted in firsthand experience, discipline, and integrity. She is the author of Rendlesham Lone Ranger and the host of the podcast God, Aliens, and a Cuppa Coffee, where she explores consciousness, compassion, and the human dimensions of extraordinary experience.</p>
        </div>
        <div className="ab" style={pos(675, 357)}><Gold href="#contact">Read More</Gold></div>
      </Sec>

      <Sec img="s-audio.jpg" alt="Audio book covers">
        <h2 className="ab c mont" style={{ ...pos(0, 86), fontSize: fs(75, 30) }}>Audio Books</h2>
        <div className="ab c" style={pos(0, 198)}><p className="mx-auto font-normal leading-[1.6]" style={{ fontSize: fs(17, 14), maxWidth: "max(300px, calc(1060 * var(--u)))" }}>Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to Lorem Ipsum is simply dummy text of the</p></div>
        {[[392, "Rendlesham Lone Ranger"], [1025, "we ain’t got a barrel of money"]].map(([x, t]) => <p key={t} className="ab mont mob-hide text-center" style={{ ...pos(x, 520, 500), fontSize: fs(38, 18) }}>{t}</p>)}
        <div className="ab flex mob-hide" style={{ ...pos(453, 1028), gap: u(27) }}><Gold href="#books">Read More</Gold><Gold dark href="#shop">Buy Now</Gold></div>
        <div className="ab flex mob-hide" style={{ ...pos(1086, 1028), gap: u(27) }}><Gold href="#books">Read More</Gold><Gold dark href="#shop">Buy Now</Gold></div>
        <div className="flex justify-center gap-3 lg:hidden"><Gold href="#books">Read More</Gold><Gold dark href="#shop">Buy Now</Gold></div>
      </Sec>

      <section id="contact" className="sec">
        <img src={A("s-contact.jpg")} alt="" className="hidden w-full lg:block" />
        <div className="layer">
          <h2 className="ab c mont text-[#ddd]" style={{ ...pos(0, 87), fontSize: fs(90, 34) }}>Contact Us</h2>
          <div className="ab font-normal" style={{ ...pos(280, 290, 560), fontFamily: "Inter" }}>
            <p style={{ fontSize: fs(16, 13) }}>Email:</p>
            <a href="mailto:info@lorirehfeldt.com" className="mt-2 block font-bold hover:text-[#f5d24c]" style={{ fontSize: fs(22, 17) }}>info@Lorirehfeldt.com</a>
            <p className="mt-5" style={{ fontSize: fs(16, 13), marginTop: u(36) }}>Phone no:</p>
            <a href="tel:+1234567890" className="mt-2 block font-bold hover:text-[#f5d24c]" style={{ fontSize: fs(22, 17) }}>+1 234 567890</a>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="ab" style={{ ...pos(1024, 300, 620), fontFamily: "Inter", fontWeight: 400 }}>
            {sent ? <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-white/5 p-6" style={{ fontSize: fs(20, 16) }}>Thank you — Lori&apos;s team will get back to you shortly.</motion.p> : (
              <div className="grid">
                {[["Full Name*", "Enter your Name", "text"], ["Email*", "Enter your email", "email"], ["Phone no.*", "Enter your number", "tel"]].map(([l, ph, t]) => (
                  <label key={l} className="block" style={{ marginBottom: "max(14px, calc(27 * var(--u)))" }}><span style={{ fontSize: fs(16, 13) }}>{l}</span><input required type={t} placeholder={ph} className={field} style={{ height: "max(46px, calc(56 * var(--u)))", marginTop: u(14), fontSize: fs(14, 14) }} /></label>
                ))}
                <label className="block"><span style={{ fontSize: fs(16, 13) }}>Message</span><textarea placeholder="Enter your message" className={`${field} py-4`} style={{ height: "max(120px, calc(194 * var(--u)))", marginTop: u(14), fontSize: fs(14, 14) }} /></label>
                <div style={{ marginTop: "max(18px, calc(28 * var(--u)))" }}><Gold type="submit">Submit</Gold></div>
              </div>
            )}
          </form>
          <div className="ab c" style={pos(0, 1238)}>
            <p className="mont" style={{ fontSize: fs(44, 24) }}>Press Contact</p>
            <p className="mt-2 font-normal" style={{ fontSize: fs(16, 13) }}>For interviews, media inquiries, or speaking requests:</p>
            <a href="mailto:contact@lorirehfeldt.com" className="mt-2 block font-bold hover:text-[#f5d24c]" style={{ fontSize: fs(22, 16) }}>Contact@LoriRehfeldt.com</a>
            <div className="mt-4" style={{ marginTop: u(18) }}><Gold href="#top">Website Link</Gold></div>
          </div>
        </div>
      </section>

      <Sec img="s-foot.jpg" alt="">
        <div className="ab" style={pos(156, 70, 470)}>
          <p style={{ fontFamily: "Cinzel, serif", fontWeight: 400, fontSize: fs(44.9, 26) }}>Lori Rehfeldt</p>
          <p className="mt-3 leading-[1.6]" style={{ fontSize: fs(18, 14) }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        </div>
        {[[745, "Quick Links", LINKS.map(([l, h]) => [l === "Home" ? "Home" : l, h])], [1106, "Useful Links", [["Privacy Policy", "#top"], ["Terms & Conditions", "#top"]]]].map(([x, h, items]) => (
          <div key={h} className="ab" style={pos(x, 86, 300)}>
            <p className="mont normal-case" style={{ fontSize: fs(20, 16), textTransform: "none" }}>{h}</p>
            <ul className="mt-4 grid font-normal" style={{ gap: u(14), fontSize: fs(18, 14) }}>{items.map(([l, hr]) => <li key={l}><a href={hr} className="hover:text-[#f5d24c]">{l}</a></li>)}</ul>
          </div>
        ))}
        <div className="ab" style={pos(1497, 86, 300)}>
          <p className="mont" style={{ fontSize: fs(20, 16), textTransform: "none" }}>Contact Info</p>
          <a href="mailto:contact@lorirehfeldt.com" className="mt-5 block font-bold hover:text-[#f5d24c] lg:pl-[calc(34*var(--u))]" style={{ fontSize: fs(18, 14), marginTop: u(24) }}>Contact@LoriRehfeldt.com</a>
          <a href="tel:+1234567890" className="mt-3 block font-bold hover:text-[#f5d24c] lg:pl-[calc(34*var(--u))]" style={{ fontSize: fs(18, 14), marginTop: u(22) }}>+1 234 567890</a>
        </div>
        <p className="ab c font-normal" style={{ ...pos(0, 507), fontSize: fs(18, 13) }}>Copyright © 2026 <b>Lori Rehfeldt</b>  - All Rights Reserved.</p>
      </Sec>
    </div>
  );
}
