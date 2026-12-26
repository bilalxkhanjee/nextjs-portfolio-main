"use client";
import { useState } from "react";
import "@fontsource/fjord-one/400.css";
import "@fontsource/geologica/300.css";
import "@fontsource/geologica/400.css";
import "@fontsource/geologica/500.css";
import "@fontsource/geologica/600.css";
import "@fontsource/geologica/700.css";

// Coded from "CarrieAnn lee" in the Figma file (The Stories Behind Christmas Carols). Photography,
// book mockups, torn-paper edges, bracket buttons, signatures, icons and the video frame are the design
// itself captured with text hidden; nav, headings, copy, testimonials, the contact form and footer are
// live code.
const A = (f) => `/live/carrieann-lee/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const GE = { fontFamily: "Geologica, sans-serif" };
const FJ = { fontFamily: "'Fjord One', Georgia, serif", fontWeight: 400, lineHeight: 1.27 };
const GOLDTXT = { background: "linear-gradient(180deg,#f2c14e,#c9952c)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" };
const CSS = `
.cal{--wc:#fff;--u:calc(min(100vw,1920px)/1920);font-family:Geologica,sans-serif;color:#0d0d0d;background:#fff;overflow-x:hidden}
.cal .sec{position:relative}
.cal .layer{padding:24px 20px 36px}
.cal .ab{display:block}.cal .ab+.ab{margin-top:12px}
.cal .br{display:inline-block;padding:10px 20px;border:1px solid currentColor;margin:6px 8px 0 0;font-weight:500}
.cal .fld{width:100%;background:transparent;outline:none;border:0}
.cal .fld::placeholder{color:#cbcbcb;text-transform:uppercase}
@media(min-width:1024px){
  .cal .layer{position:absolute;inset:0;padding:0}
  .cal .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .cal .ab.c{left:0;right:0;text-align:center}
  .cal .br{position:absolute;left:var(--x);top:var(--y);padding:0;margin:0;border:0}
  .cal .mob{display:none!important}
  .cal .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h)}
}
@media(max-width:1023px){
  .cal{--wc:#0d0d0d}
  .cal .ab.c{text-align:center}.cal .dsk{display:none!important}
  .cal .dark{background:#2a1d18;color:#fff;--wc:#fff}
  .cal .fld{border-bottom:1px solid #ccc;padding:8px 0;margin-bottom:12px;display:block}
}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children, cls = "" }) {
  return <section id={id} className={`sec ${cls}`}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Br = ({ x, y, href, children, c = "var(--wc)" }) => <a href={href} className="br" style={{ ...pos(x, y), ...GE, fontWeight: 500, fontSize: fs(18, 14), color: c }}>{children}</a>;
const NAV = [["Home", "#top", 644], ["About the Author", "#author", 747], ["Books", "#book", 951], ["Testimonials", "#testimonials", 1054], ["Gallery", "#gallery", 1215]];
const REVIEWS = [["Ashley cook", "Design Made Easy", 384, 267], ["Harry Maguire", "Top-Notch Quality", 1227, 1109]];

export default function CarrieAnnLee() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="cal" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3 text-white" style={{ background: "#1b120e" }}>
        <a href="#top" style={{ ...FJ, fontSize: 20 }}>CarrieAnn Lee</a>
        <button onClick={() => setMenu(!menu)} className="border border-white px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 p-5" style={{ background: "#2a1d18" }}>{[...NAV, ["Contact Us", "#contact"]].map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="The Stories Behind Christmas Carols book by candlelight" cls="dark">
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk text-white hover:underline" style={{ ...pos(x, 51), ...GE, fontWeight: 500, fontSize: fs(18, 12) }}>{l}</a>)}
        <a href="#contact" className="ab dsk text-white" style={{ ...pos(1621, 52), ...GE, fontWeight: 500, fontSize: fs(18, 12) }}>Contact Us</a>
        <h1 className="ab" style={{ ...pos(160, 383 - 8, 900), ...FJ, fontSize: fs(100, 38), color: "var(--wc)" }}>The Stories Behind<br />Christmas Carols</h1>
        <p className="ab" style={{ ...pos(160, 658, 816), ...GE, fontSize: fs(20, 14), lineHeight: 1.25, color: "var(--wc)" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        <Br x={203} y={801} href="#book">Buy the Book</Br>
      </Sec>

      <Sec id="author" img="s-author.jpg" alt="CarrieAnn Lee behind a camera">
        <h2 className="ab" style={{ ...pos(207, 1211 - 1080 - 6, 700), ...FJ, fontSize: fs(80, 32), ...GOLDTXT }}>About the Author</h2>
        <div className="ab" style={{ ...pos(207, 1336 - 1080, 816), ...GE, fontSize: fs(20, 14), lineHeight: 1.25 }}>
          <p>She wrote and produced plays while attending a performing arts type of high school in Seattle, WA, She married young and raised ten children. Later on she tried her hand at screenwriting. She entered her scripts into writing contests and took first place fifteen times.</p>
          <p style={{ marginTop: "1.25em" }}>She attended the Seattle Film Institute in 2013 and learned the craft of filmmaking. She made nine short films which did well at film festivals. In 2022 she filmed her first feature and it was selected for fifteen film festivals and placed first in five of them.</p>
          <p style={{ marginTop: "1.25em" }}> Her feature, The Best Gifts, is currently playing on Amazon: You can follow her work on</p>
          <p style={{ marginTop: "1.25em" }}><a href="https://www.OLWomanInTheShoeFilms.com" className="hover:underline">www.OLWomanInTheShoeFilms.com</a></p>
        </div>
        <Br x={259} y={1844 - 1080} href="#book" c="#0d0d0d">Read More</Br>
      </Sec>

      <Sec id="book" img="s-book.jpg" alt="Front, spine and back of The Stories Behind Christmas Carols" cls="dark">
        <h2 className="ab c" style={{ ...pos(0, 2047 - 1985 - 6), ...FJ, fontSize: fs(80, 32), color: "var(--wc)" }}>About the Book</h2>
        <div className="ab c lg:px-[calc(179*var(--u))]" style={{ ...pos(0, 2796 - 1985), ...GE, fontSize: fs(20, 14), lineHeight: 1.25, color: "var(--wc)" }}>
          <p>Discover the inspiring stories behind the world’s most beloved Christmas carols, songs that shaped history, lifted hearts, and carried faith across centuries.<br />The Stories Behind Christmas Carols takes readers on a heartwarming journey through the origins, miracles, and unexpected histories of more than twenty cherished Christmas hymns. From the tender simplicity of Silent Night to the triumphant majesty of Handel’s Hallelujah Chorus, this beautifully written volume uncovers the people, faith, hardships, and divine moments that brought these timeless songs to life.</p>
          <p style={{ marginTop: "1.25em" }}>Author CarrieAnn Lee weaves together history, biography, scripture, and storytelling to illuminate the meaning behind the carols we sing every December. Whether it is a humble priest creating music with a broken organ, a poet grieving the loss of his wife, or angels proclaiming glory to shepherds in the night, every carol holds a deeper truth, and this book helps readers feel the wonder all over again.</p>
        </div>
        <div className="text-center lg:text-left">
          <Br x={800} y={3040 - 1985} href="#contact">Read More</Br>
          <Br x={1049} y={3040 - 1985} href="#contact">Buy Now</Br>
        </div>
      </Sec>

      <Sec id="video" img="s-video.jpg" alt="Book video trailer">
        <h2 className="ab c" style={{ ...pos(0, 3242 - 3140 - 6), ...FJ, fontSize: fs(80, 32), ...GOLDTXT, display: "table", margin: "0 auto" }}>Video Trailer</h2>
      </Sec>

      <Sec id="gallery" img="s-gallery.jpg" alt="Gallery of stills from The Best Gifts">
        <h2 className="ab c" style={{ ...pos(0, 4407 - 4380 - 6), ...FJ, fontSize: fs(80, 32), ...GOLDTXT }}>Gallery</h2>
        <div className="text-center lg:text-left"><Br x={926} y={5742 - 4380} href="#gallery" c="#0d0d0d">View All</Br></div>
      </Sec>

      <Sec id="testimonials" img="s-testi.jpg" alt="What our clients say — music sheets and a red bauble" cls="dark">
        <h2 className="ab" style={{ ...pos(213, 6075 - 5884 - 6, 900), ...FJ, fontSize: fs(80, 32), color: "var(--wc)" }}>What Our Client’s Says</h2>
        <div className="grid gap-4 lg:block">
          {REVIEWS.map(([n, t, nx, tx]) => (
            <div key={n} className="rounded border border-white/40 p-4 lg:border-0 lg:p-0">
              <p className="ab text-white" style={{ ...pos(nx, 6338 - 5884), ...GE, fontWeight: 500, fontSize: fs(24, 16) }}>{n}</p>
              <p className="ab" style={{ ...pos(nx, 6379 - 5884), ...GE, fontSize: fs(21, 13), color: "rgba(255,255,255,.45)" }}>Lorem Ipsum is simply</p>
              <p className="ab text-white" style={{ ...pos(tx, 6463 - 5884), ...GE, fontWeight: 500, fontSize: fs(24, 16) }}>{t}</p>
              <p className="ab text-white" style={{ ...pos(tx, 6514 - 5884, 683), ...GE, fontSize: fs(22, 14), lineHeight: 1.25 }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s.</p>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="Contact">
        <p className="ab uppercase" style={{ ...pos(220, 7061 - 6903), ...GE, fontWeight: 700, fontSize: fs(31, 20) }}>Get in Touch With us</p>
        {sent ? (
          <p className="ab" style={{ ...pos(220, 7151 - 6903, 597), ...GE, fontSize: fs(20, 15), background: "#2a1d18", color: "#fff", padding: u(24) }}>Thank you — your message has been sent.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            {[["Name", 7151, 7216, "John Doe", "text"], ["Email Address", 7245, 7310, "Email Address", "email"], ["Phone Number", 7339, 7404, "(+00) xxx-xxx-xxxx", "tel"], ["Message", 7433, 7589, "Write your message", "text"]].map(([l, y, ly, ph, t]) => (
              <label key={l} className="block">
                <span className="ab uppercase" style={{ ...pos(220, y - 6903), ...GE, fontWeight: 600, fontSize: fs(20, 13) }}>{l}</span>
                <input className="fld" type={t} placeholder={ph} required={l !== "Phone Number"} aria-label={l} style={{ ...pos(220, (l === "Message" ? ly - 40 : y + 28) - 6903, 597, l === "Message" ? 36 : ly - y - 30), ...GE, fontSize: fs(16, 14) }} />
              </label>
            ))}
            <button type="submit" className="br" style={{ ...pos(485, 7666 - 6903), ...GE, fontWeight: 500, fontSize: fs(18, 14), color: "#0d0d0d", background: "transparent" }}>Submit</button>
          </form>
        )}
        <h2 className="ab" style={{ ...pos(1015, 7080 - 6903 - 6, 600), ...FJ, fontSize: fs(80, 32), ...GOLDTXT, marginTop: 28 }}>Contact Us</h2>
        <p className="ab" style={{ ...pos(1015, 7201 - 6903, 725), ...GE, fontSize: fs(20, 14), lineHeight: 1.25 }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        <p className="ab uppercase" style={{ ...pos(1015, 7323 - 6903), ...GE, fontSize: fs(28, 17) }}>Follow us:</p>
        <p className="ab uppercase" style={{ ...pos(1120, 7387 - 6903), ...GE, fontSize: fs(27, 16) }}>Phone:</p>
        <a href="tel:123456789" className="ab" style={{ ...pos(1120, 7432 - 6903), ...GE, fontSize: fs(25, 15) }}>123-456-789</a>
        <p className="ab uppercase" style={{ ...pos(1120, 7490 - 6903), ...GE, fontSize: fs(28, 16) }}>Email us on:</p>
        <a href="mailto:WriterLee@TheStoriesBehindChristmasCarols.com" className="ab lowercase" style={{ ...pos(1120, 7535 - 6903), ...GE, fontSize: fs(20, 13) }}>WriterLee@TheStoriesBehindChristmasCarols.com</a>
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="CarrieAnn Lee footer over a nativity painting" cls="dark">
        <div className="flex flex-wrap gap-2 lg:block">
          {[["Facebook", 160], ["Instagram", 337], ["Youtube", 522]].map(([l, x]) => <a key={l} href="#top" className="ab text-white" style={{ ...pos(x, 8120 - 7863), ...GE, fontWeight: 500, fontSize: fs(24, 14), margin: 0 }}>{l}</a>)}
        </div>
        <p className="ab text-white" style={{ ...pos(1119, 7998 - 7863, 668), ...GE, fontWeight: 300, fontSize: fs(24, 14), lineHeight: 1.25 }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        <p className="ab text-white" style={{ ...pos(133, 8205 - 7863), ...GE, fontWeight: 500, fontSize: fs(23, 14) }}>Quick Links:</p>
        <div className="flex flex-wrap gap-3 lg:block">
          {[["Home", 133], ["About the Author", 249], ["Books", 493], ["Testimonials", 610], ["Gallery", 799], ["Contact", 927]].map(([l, x]) => <a key={l} href="#top" className="ab text-white hover:underline" style={{ ...pos(x, 8248 - 7863), ...GE, fontWeight: 500, fontSize: fs(23, 14), margin: 0 }}>{l}</a>)}
        </div>
        <div className="flex flex-wrap justify-between gap-2 text-white lg:block" style={{ marginTop: 18, ...GE }}>
          <a href="#top" className="ab" style={{ ...pos(133, 8355 - 7863), fontSize: fs(24, 13), margin: 0 }}>Terms &amp; Conditions</a>
          <p className="ab" style={{ ...pos(758, 8355 - 7863, 474), fontSize: fs(24, 13), textAlign: "center", margin: 0 }}>© 2025 CarrieAnn lee. All rights reserved.</p>
          <a href="#top" className="ab" style={{ ...pos(1631, 8355 - 7863), fontSize: fs(24, 13), margin: 0 }}>Privacy Policy</a>
        </div>
      </Sec>
    </div>
  );
}
