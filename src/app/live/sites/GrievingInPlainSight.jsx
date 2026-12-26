"use client";
import { useState } from "react";
import "@fontsource/freeman/400.css";
import "@fontsource/open-sans/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/700.css";

// Coded from "Frame 2147227121" in the Figma file (Grieving In Plain Sight — Sandy Brosam's book
// "Becoming Bigger Than Our Pain"). The beach photography, angel wings, script book title, photos, quote
// cards, book mockups, buttons and wordmarks are the design itself captured with text hidden; nav, copy,
// headings, blog cards and the contact form are live code.
const A = (f) => `/live/grieving-in-plain-sight/${f}`;
const u = (n) => `calc(${n} * var(--u))`;
const fs = (n, min) => `max(${min}px, calc(${n} * var(--u)))`;
const SF = { fontFamily: "-apple-system, 'SF Pro Text', Inter, sans-serif" };
const FR = { fontFamily: "Freeman, 'Oswald', sans-serif", lineHeight: 1.15, textTransform: "capitalize" };
const OS = { fontFamily: "'Open Sans', sans-serif" };
const TEAL = "#3c9a85";
const CSS = `
.gps{--wc:#fff;--u:calc(min(100vw,1920px)/1920);font-family:-apple-system,'SF Pro Text',Inter,sans-serif;color:#111;background:#fff;overflow-x:hidden}
.gps .sec{position:relative}
.gps .layer{padding:24px 20px 36px}
.gps .ab{display:block}.gps .ab+.ab{margin-top:14px}
.gps .btn{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;padding:12px 24px;background:${TEAL};color:#fff;text-transform:uppercase;margin-right:8px;border-radius:3px}
.gps .btn.w{background:#fff;color:#111}
.gps .fld{width:100%;background:transparent;outline:none;text-transform:none}
.gps .fld::placeholder{color:#111;opacity:1}
.gps .clamp{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media(min-width:1024px){
  .gps .layer{position:absolute;inset:0;padding:0}
  .gps .ab{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);margin:0!important}
  .gps .ab.c{left:0;right:0;text-align:center}
  .gps .btn{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);padding:0;margin:0;background:transparent!important}
  .gps .mob{display:none!important}
  .gps .fld{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);border:0}
}
@media(max-width:1023px){
  .gps{--wc:#111}
  .gps .ab.c{text-align:center}.gps .dsk{display:none!important}
  .gps .grp{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.gps .grp .btn{margin:0}.gps .btn.w{border:1px solid #111}
  .gps .dark{background:#6f6bbd;--wc:#fff;color:#fff}
  .gps .fld{border-bottom:1px solid ${TEAL};padding:8px 0;margin-bottom:6px;display:block}
  .gps .card{margin-top:16px;background:rgba(255,255,255,.14);border-radius:12px;padding:14px}
}
`;
const pos = (x, y, w, h) => ({ "--x": u(x), "--y": u(y), ...(w ? { "--w": u(w) } : {}), ...(h ? { "--h": u(h) } : {}) });
function Sec({ id, img, alt, children, cls = "" }) {
  return <section id={id} className={`sec ${cls}`}><img src={A(img)} alt={alt} className="block w-full" /><div className="layer">{children}</div></section>;
}
const Btn = ({ x, y, w = 200, h = 58, href, white, children }) => <a href={href} className={`btn ${white ? "w" : ""}`} style={{ ...pos(x, y, w, h), ...SF, fontWeight: 500, fontSize: fs(16, 13), color: white ? "#111" : "#fff" }}>{children}</a>;
const P = ({ x = 0, y, w, s = 18, c = "#222", cls = "", st, children }) => <p className={`ab ${cls}`} style={{ ...pos(x, y, w), ...SF, fontSize: fs(s, 14), lineHeight: 1.55, color: c, ...st }}>{children}</p>;
const H2 = ({ x = 0, y, w, s = 65, c = "#111", cls = "", children }) => <h2 className={`ab ${cls}`} style={{ ...pos(x, y, w), ...FR, fontSize: fs(s, 30), color: c }}>{children}</h2>;
const NAV = [["Welcome", "#top", 260], ["Sandy’s Story", "#story", 383], ["Talking About Grief", "#talk", 545], ["Grief Blogs", "#blogs", 1214], ["Book Reviews", "#reviews", 1353], ["Contact Us", "#contact", 1515], ["Store", "#book", 1655]];
const BLOGS = [["Omnism VS Religion", 180], ["Through my journey I’ve grown to believe that all Religions have a truth and path in the Universe to God or Enlightenment", 585], ["Having the right mindser & attitude can literally change your life", 990], ["After the ghost encounter", 1395]];
const LOREM = "Lorem Ipsum is simply dummy text of the printing and typesetting industry.";
const STD = "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.";
const POSTS = [
  ["Self-talk and Thoughts!", 160, 4721, 4790, ["In the beginning, it was so painful, so raw, so real. My self-talk was all about how much it hurt, how badly I wanted my son back, how un-fair life was, and how my life indeed “sucked”. I was keeping myself in that deep dark hole, not knowing how to climb out.", "I searched for answers as to why, how, only to find out the roadway I was driving on, was banked incorrectly, the guardrail I hit had every other post loose to allow breakaway, and it was sticking out like a knife not buried in the ground as required by law."], [161, 5094]],
  ["Trying to understand and accept what has happened", 1000, 5307, 5436, ["Trying to understand and accept what has happened—is the hardest thing I have ever had to do. How we react to the cruel events in our lives truly defines who we are. I found that I was so much more than the heartbroken woman at age 21, but it took 8 years to get that way, then Brandon died.", "I had to reach way down inside my being to climb out of the hell of depression. It took all of my friends and family to help me stop the downward spiral, and without them I would have given up"], [1001, 5709]],
  ["I encourage you to look for opportunities", 160, 5923, 6052, ["I encourage you to look for opportunities and to seek creative solutions to life’s challenges. Focus on what is possible and what is under your control. Focus on the love to push the pain out. When you fill your heart and soul with the memories of love and joy, there is not so much room for the pain.", "You will find the joy and fulfillment you seek. Also, it can allow you to become a beacon of light and hope to others."], [160, 6291]],
];

export default function GrievingInPlainSight() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="gps" id="top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mob sticky top-0 z-40 flex items-center justify-between px-5 py-3 text-white" style={{ background: "#6a5fb0" }}>
        <a href="#top" style={{ fontWeight: 700, letterSpacing: ".04em", fontSize: 15, textTransform: "uppercase" }}>Grieving In Plain Sight</a>
        <button onClick={() => setMenu(!menu)} className="rounded border border-white px-4 py-1.5 text-sm">{menu ? "Close" : "Menu"}</button>
        {menu && <nav className="absolute left-4 right-4 top-full mt-2 grid gap-3 rounded-xl p-5" style={{ background: "#6a5fb0" }}>{NAV.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </div>

      <Sec id="hero" img="s-hero.jpg" alt="Becoming Bigger Than Our Pain — Thru Love & Courage, framed by angel wings over a purple beach at sunset">
        {NAV.map(([l, h, x]) => <a key={l} href={h} className="ab dsk text-white hover:underline" style={{ ...pos(x, 59), ...SF, fontSize: fs(18, 12) }}>{l}</a>)}
        <P y={549} c="var(--wc)" cls="c capitalize lg:px-[calc(543*var(--u))]">Becoming Bigger Than Our Pain is more than just a self-help book and unlike any other book on grieving you’ll find in your local bookstore. It’s about how to help others who are dealing with a life threatening situation or death of a loved one. It is a guide on what to say and do to help others in that situation, and also what not to do.</P>
        <div className="grp justify-center">
          <Btn x={750} y={664} href="#story" white>Read More</Btn>
          <Btn x={970} y={664} href="#book">Buy Now</Btn>
        </div>
      </Sec>

      <Sec id="story" img="s-story.jpg" alt="Sandy with photos of her children">
        <H2 x={812} y={1086 - 963} w={700}>Sandy’s Story</H2>
        <div className="ab" style={{ ...pos(812, 1201 - 963, 947), ...SF, fontSize: fs(18, 14), lineHeight: 1.55, color: "#222" }}>
          <p>I have given birth to 4 children, 2 who walk this earth, and 2 who grew their wings, and passed on from this earth. My first child died in a car accident when I was 21 years old, and I was the driver. Then 8 years later my 4th born child died from brain cancer. I know grief and survivor’s guilt. I have had 40 years to learn about my grief journey, and how to live my life with grief. People always ask does it get better or easier? I can say yes it does, but only when I was ready to be better.</p>
          <p style={{ marginTop: "1.55em" }}>This is what I hope to empower my reader with. The knowledge that they don’t have to remain stuck in the pain. Of course there are times when pain is triggered by something, but we can control our reaction to those triggers, and let the pain flow out of us, not hold onto it. Self-talk is how we live everyday, learn to change your life by how you talk to yourself!</p>
        </div>
        <div className="grp"><Btn x={812} y={1526 - 963} href="#book">Read More</Btn></div>
      </Sec>

      <Sec id="book" img="s-book.jpg" alt="Two book cover mockups in front of a woman’s eyes and clouds" cls="dark">
        <H2 y={1786 - 1707} c="var(--wc)" cls="c">About The Book</H2>
        <P y={1865 - 1707} c="var(--wc)" cls="c lg:px-[calc(320*var(--u))]">{STD}</P>
        <div className="grp justify-center">
          <Btn x={750} y={2655 - 1707} href="#contact" white>Read More</Btn>
          <Btn x={970} y={2655 - 1707} href="#contact">Buy Now</Btn>
        </div>
      </Sec>

      <Sec id="reviews" img="s-testi.jpg" alt="Reader Teresa and her five-star review">
        <H2 y={2880 - 2792} cls="c">Testimonials</H2>
        <P y={2954 - 2792} cls="c lg:px-[calc(487*var(--u))]">{STD}</P>
        <P x={813} y={3173 - 2792} w={798} s={20}>Sandy, Just got done reading your book. It really had an impact on my personal journey thru grief. Your story &amp; your insightfulness should be shared by every, &amp; any means possible. You definitely have a calling upon your life. Follow your heart. And I pray that God s blessings abound toward you in all that you do. Thank you for sharing.</P>
        <P x={894} y={3355 - 2792} s={20} st={{ fontWeight: 500 }}>Teresa</P>
      </Sec>

      <Sec id="blogs" img="s-blogs.jpg" alt="Blog cards: mother and baby, a cosmic figure, a mindset quote and a face in the clouds" cls="dark">
        <H2 x={160} y={3644 - 3559} w={908} c="var(--wc)">Blogs</H2>
        <P x={160} y={3718 - 3559} w={908} c="var(--wc)">{STD}</P>
        <a href="#blogs" className="ab dsk uppercase text-white" style={{ ...pos(1560, 3681 - 3559, 200), height: u(58), lineHeight: u(58), textAlign: "center", fontWeight: 500, fontSize: fs(16, 12) }}>View All</a>
        {BLOGS.map(([t, x]) => (
          <article key={x} className="card">
            <h3 className="ab clamp text-white" style={{ ...pos(x, 4171 - 3559, 346), fontWeight: 700, fontSize: fs(18, 15) }}>{t}</h3>
            <p className="ab text-white" style={{ ...pos(x, 4201 - 3559, 346), fontSize: fs(16, 13), lineHeight: 1.3 }}>{LOREM}</p>
            <a href="#blogs" className="ab underline text-white" style={{ ...pos(x, 4251 - 3559), fontSize: fs(16, 13) }}>Learn More →</a>
          </article>
        ))}
      </Sec>

      <Sec id="talk" img="s-talk.jpg" alt="Quote cards: To get over the past, I AM, and I give up freely what is no longer serving me">
        <H2 y={4490 - 4391} cls="c">Talking about Grief</H2>
        <P y={4564 - 4391} cls="c lg:px-[calc(487*var(--u))]">{STD}</P>
        {POSTS.map(([t, x, y, by, ps, [bx, bty]]) => (
          <article key={t} style={{ marginTop: 26 }}>
            <h3 className="ab" style={{ ...pos(x, y - 4391, 760), ...FR, fontSize: fs(45, 24) }}>{t}</h3>
            <div className="ab" style={{ ...pos(x, by - 4391, 760), ...OS, fontSize: fs(19, 14), lineHeight: 1.7, color: "#111" }}>
              {ps.map((p, i) => <p key={i} style={{ marginTop: i ? "1.75em" : 0 }}>{p}</p>)}
            </div>
            <div className="grp"><Btn x={bx} y={bty - 4391} href="#talk">Read More</Btn></div>
          </article>
        ))}
      </Sec>

      <Sec id="contact" img="s-contact.jpg" alt="The book Becoming Bigger Than Our Pain by Sandy Brosam">
        <H2 x={1003} y={6621 - 6522} w={600} s={43}>Get In Touch With Us</H2>
        <P x={1003} y={6684 - 6522} w={581} s={17} c="#111" st={{ textAlign: "justify" }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s,</P>
        {sent ? (
          <p className="ab" style={{ ...pos(1003, 6783 - 6522, 597), fontSize: fs(20, 15), background: TEAL, color: "#fff", padding: u(24), borderRadius: 4 }}>Thank you — your message has been sent.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            {[["Name", 6783, "John Doe", "text"], ["Email Address", 6875, "EMAIL ADDRESS", "email"], ["Phone Number", 6967, "(+00) xxx-xxx-xxxx", "tel"]].map(([l, y, ph, t]) => (
              <label key={l} className="block" style={{ marginTop: 12 }}>
                <span className="ab uppercase" style={{ ...pos(1003, y - 6522), fontWeight: 700, fontSize: fs(20, 13) }}>{l}</span>
                <input className="fld uppercase" type={t} required={l !== "Phone Number"} placeholder={ph} aria-label={l} style={{ ...pos(1003, y + 27 - 6522, 597, 32), fontSize: fs(16, 14) }} />
              </label>
            ))}
            <label className="block" style={{ marginTop: 12 }}>
              <span className="ab uppercase" style={{ ...pos(1003, 7059 - 6522), fontWeight: 700, fontSize: fs(20, 13) }}>Message</span>
              <textarea className="fld" rows={3} placeholder="WRITE YOUR MESSAGE HERE..." aria-label="Message" style={{ ...pos(1003, 7092 - 6522, 597, 74), fontSize: fs(16, 14), resize: "none", paddingTop: u(40) }} />
            </label>
            <div className="grp"><button type="submit" className="btn" style={{ ...pos(1004, 7189 - 6522, 597, 58), fontWeight: 500, fontSize: fs(16, 13) }}>Submit</button></div>
          </form>
        )}
      </Sec>

      <Sec id="footer" img="s-foot.jpg" alt="Grieving In Plain Sight footer over a sunset beach" cls="dark">
        <P x={164} y={7487 - 7354} w={413} c="#fff">{STD}</P>
        <div className="grid grid-cols-2 gap-4 text-white lg:block">
          <div>
            <h4 className="ab" style={{ ...pos(774, 7412 - 7354), fontWeight: 700, fontSize: fs(25, 18) }}>Quick Links</h4>
            {NAV.map(([l, h], i) => <a key={l} href={h} className="ab hover:underline" style={{ ...pos(774, 7467 + i * 43 - 7354), fontSize: fs(18, 14) }}>{l}</a>)}
          </div>
          <div>
            <h4 className="ab" style={{ ...pos(1130, 7412 - 7354), fontWeight: 700, fontSize: fs(25, 18) }}>Useful Links</h4>
            {["Privacy Policy", "Terms & Conditions"].map((l, i) => <a key={l} href="#top" className="ab hover:underline" style={{ ...pos(1130, 7467 + i * 43 - 7354), fontSize: fs(18, 14) }}>{l}</a>)}
            <h4 className="ab" style={{ ...pos(1500, 7412 - 7354), fontWeight: 700, fontSize: fs(25, 18) }}>Contact Info</h4>
            <p className="ab" style={{ ...pos(1500, 7467 - 7354), fontSize: fs(16, 13) }}>Phone</p>
            <a href="tel:123456789" className="ab" style={{ ...pos(1500, 7499 - 7354), fontSize: fs(18, 14) }}>123-456-789</a>
            <p className="ab" style={{ ...pos(1500, 7564 - 7354), fontSize: fs(16, 13) }}>Email</p>
            <a href="mailto:demo@mail.com" className="ab capitalize" style={{ ...pos(1500, 7599 - 7354), fontSize: fs(18, 14) }}>demo@mail.com</a>
          </div>
        </div>
        <p className="mob text-center text-white" style={{ fontSize: 13, marginTop: 22 }}>Copyright © 2026 <b>Grieving In Plain Sight</b> - All Rights Reserved.</p>
      </Sec>
    </div>
  );
}
