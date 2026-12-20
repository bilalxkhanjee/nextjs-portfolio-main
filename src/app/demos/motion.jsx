"use client";
// Motion toolkit shared by the concept sites. Everything respects prefers-reduced-motion.
import { Children, useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, useAnimationFrame, AnimatePresence } from "framer-motion";
import { img } from "../work/data/photos";

export const ease = [0.22, 1, 0.36, 1];

// Fade + rise + un-blur when scrolled into view
export function Up({ children, d = 0, y = 36, className = "", as = "div", once = true }) {
  const M = motion[as];
  const reduce = useReducedMotion();
  return (
    <M className={className} initial={reduce ? false : { opacity: 0, y, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once, margin: "-8% 0px" }} transition={{ duration: 0.9, delay: d, ease }}>
      {children}
    </M>
  );
}

// Words slide up from behind a mask, one after another
export function Words({ text, className = "", d = 0, stagger = 0.06, as = "span", inView = true }) {
  const reduce = useReducedMotion();
  const T = motion[as];
  const words = String(text).split(" ");
  const anim = inView ? { whileInView: "show", viewport: { once: true, margin: "-5% 0px" } } : { animate: "show" };
  return (
    <T className={className} initial={reduce ? false : "hide"} {...anim} transition={{ staggerChildren: stagger, delayChildren: d }} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
          <motion.span className="inline-block" variants={{ hide: { y: "110%", rotate: 4 }, show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease } } }}>
            {w}{i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </T>
  );
}

// Letters drop in (for big display words)
export function Chars({ text, className = "", d = 0, inView = false }) {
  const reduce = useReducedMotion();
  const anim = inView ? { whileInView: "show", viewport: { once: true } } : { animate: "show" };
  return (
    <motion.span className={`inline-block ${className}`} initial={reduce ? false : "hide"} {...anim} transition={{ staggerChildren: 0.035, delayChildren: d }} aria-label={text}>
      {String(text).split("").map((c, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
          <motion.span className="inline-block" variants={{ hide: { y: "105%" }, show: { y: "0%", transition: { duration: 1, ease } } }}>{c === " " ? "\u00A0" : c}</motion.span>
        </span>
      ))}
    </motion.span>
  );
}

// Photo that wipes in (clip-path) and settles from a slight zoom
export function Reveal({ id, w = 1600, alt = "", className = "", from = "bottom", d = 0, imgClass = "" }) {
  const reduce = useReducedMotion();
  const clip = { bottom: "inset(100% 0 0 0)", top: "inset(0 0 100% 0)", left: "inset(0 100% 0 0)", right: "inset(0 0 0 100%)", circle: "circle(0% at 50% 50%)" }[from];
  const end = from === "circle" ? "circle(75% at 50% 50%)" : "inset(0% 0 0 0)";
  return (
    <motion.div className={`overflow-hidden ${className}`} initial={reduce ? false : { clipPath: clip }} whileInView={{ clipPath: end }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 1.3, delay: d, ease }}>
      <motion.img src={img(id, w)} alt={alt} loading="lazy" className={`h-full w-full object-cover ${imgClass}`} initial={reduce ? false : { scale: 1.25 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, delay: d, ease }} />
    </motion.div>
  );
}

// Moves its child up/down as the page scrolls past it
export function Parallax({ children, amount = 80, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [amount, -amount]);
  return <motion.div ref={ref} style={{ y }} className={className}>{children}</motion.div>;
}

// Full-bleed photo with a slow cinematic zoom
export function KenBurns({ id, w = 2000, alt = "", className = "", scale = 1.12 }) {
  const reduce = useReducedMotion();
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.img src={img(id, w)} alt={alt} className="h-full w-full object-cover" initial={{ scale: reduce ? 1 : scale }} animate={{ scale: 1 }} transition={{ duration: 7, ease: "easeOut" }} />
    </div>
  );
}

// Infinite marquee whose speed reacts to scroll velocity
export function VMarquee({ children, base = -2.2, className = "" }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const factor = useTransform(vel, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
  const dir = useRef(1);
  const wrap = (v) => ((((v + 50) % 50) + 50) % 50) - 50;
  useAnimationFrame((t, delta) => {
    if (reduce) return;
    let move = dir.current * base * (delta / 1000);
    if (factor.get() < 0) dir.current = -1; else if (factor.get() > 0) dir.current = 1;
    move += dir.current * move * factor.get();
    x.set(wrap(x.get() + move));
  });
  const tx = useTransform(x, (v) => `${v}%`);
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div className="flex w-max" style={{ x: tx }}>{children}{children}</motion.div>
    </div>
  );
}

// Number that counts up when it scrolls into view, keeping any prefix/suffix ("2,500+", "4.9★", "15 min")
export function Count({ value, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const m = String(value).match(/^(\D*)([\d.,]+)(.*)$/);
  const [shown, setShown] = useState(m && !reduce ? `${m[1]}0${m[3]}` : value);
  useEffect(() => {
    if (!m || !inView || reduce) { setShown(value); return; }
    const target = parseFloat(m[2].replace(/,/g, "")); const dec = (m[2].split(".")[1] || "").length; const comma = m[2].includes(",");
    let raf; const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1400); const e = 1 - Math.pow(1 - p, 3);
      let n = (target * e).toFixed(dec); if (comma) n = Number(n).toLocaleString("en-US");
      setShown(`${m[1]}${n}${m[3]}`);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  return <span ref={ref} className={className}>{shown}</span>;
}

// Button/link that leans toward the cursor
export function Magnetic({ children, className = "", strength = 0.35 }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 }); const y = useSpring(0, { stiffness: 200, damping: 15 });
  return (
    <motion.span ref={ref} className={`inline-block ${className}`} style={{ x, y }}
      onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const r = ref.current.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.span>
  );
}

// Card that tilts in 3D toward the cursor
export function Tilt({ children, className = "", max = 8 }) {
  const rx = useSpring(0, { stiffness: 150, damping: 15 }); const ry = useSpring(0, { stiffness: 150, damping: 15 });
  return (
    <motion.div className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2); rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2); }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
    </motion.div>
  );
}

// Horizontal, swipeable, snapping row with arrow buttons
export function DragRow({ children, className = "", itemClass = "w-[78%] sm:w-[46%] lg:w-[32%]", label = "Gallery", buttons = true }) {
  const ref = useRef(null);
  const go = (dir) => { const el = ref.current; el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" }); };
  return (
    <div className={className}>
      {buttons && (
        <div className="mb-5 flex justify-end gap-2">
          {[-1, 1].map((d) => (
            <button key={d} type="button" onClick={() => go(d)} aria-label={d < 0 ? "Previous" : "Next"} className="grid h-11 w-11 place-items-center rounded-full border border-current/25 transition hover:scale-105" style={{ borderColor: "color-mix(in srgb, currentColor 25%, transparent)" }}>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: d < 0 ? "scaleX(-1)" : "" }}><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </button>
          ))}
        </div>
      )}
      <div ref={ref} role="region" aria-label={label} tabIndex={0} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {Children.map(children, (c) => <div className={`shrink-0 snap-start ${itemClass}`}>{c}</div>)}
      </div>
    </div>
  );
}

// Section that pins and slides its content sideways as you scroll (falls back to a swipe row on small screens)
export function HScroll({ children, className = "", panels = 4 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${((panels - 1) / panels) * 100}%`]);
  return (
    <>
      <section ref={ref} className={`relative hidden md:block ${className}`} style={{ height: `${panels * 80}vh` }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div style={{ x, width: `${panels * 100 * 0.62}vw` }} className="flex gap-8 pl-[6vw]">{children}</motion.div>
        </div>
      </section>
      <div className={`md:hidden ${className}`}>
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 py-16 [scrollbar-width:none]">{Children.map(children, (c) => <div className="w-[82%] shrink-0 snap-start">{c}</div>)}</div>
      </div>
    </>
  );
}

// Text steps on one side, a sticky photo that cross-fades to match the step in view
export function Story({ steps, renderStep, imgClass = "rounded-[var(--r)]", side = "right" }) {
  const [active, setActive] = useState(0);
  return (
    <div className={`grid gap-10 md:grid-cols-2 ${side === "left" ? "md:[&>*:first-child]:order-2" : ""}`}>
      <div>
        {steps.map((s, i) => <StoryStep key={i} i={i} onActive={setActive}>{renderStep(s, i, active === i)}</StoryStep>)}
      </div>
      <div className="relative hidden md:block">
        <div className={`sticky top-[12vh] h-[76vh] overflow-hidden ${imgClass}`}>
          <AnimatePresence mode="popLayout">
            <motion.img key={active} src={img(steps[active].img, 1400)} alt="" className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease }} />
          </AnimatePresence>
          <div className="absolute bottom-4 left-4 flex gap-1.5">{steps.map((_, i) => <span key={i} className="h-1.5 rounded-full bg-white transition-all" style={{ width: i === active ? 28 : 8, opacity: i === active ? 1 : 0.5 }} />)}</div>
        </div>
      </div>
    </div>
  );
}
function StoryStep({ i, onActive, children }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => { if (inView) onActive(i); }, [inView, i, onActive]);
  return <div ref={ref} className="flex min-h-[48vh] items-center py-8 md:min-h-[70vh]">{children}</div>;
}

// List where the hovered row shows a floating photo that follows the cursor (rows show a thumbnail on touch screens)
export function CursorList({ items, renderRow, className = "" }) {
  const [hover, setHover] = useState(null);
  const x = useSpring(0, { stiffness: 250, damping: 25 }); const y = useSpring(0, { stiffness: 250, damping: 25 });
  return (
    <div className={`relative ${className}`} onPointerMove={(e) => { if (e.pointerType !== "mouse") return; x.set(e.clientX); y.set(e.clientY); }} onPointerLeave={() => setHover(null)}>
      {items.map((it, i) => <div key={i} onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}>{renderRow(it, i, hover === i)}</div>)}
      <AnimatePresence>
        {hover !== null && items[hover]?.img && (
          <motion.img key="pv" src={img(items[hover].img, 700)} alt="" className="pointer-events-none fixed left-0 top-0 z-40 hidden h-56 w-44 rounded-2xl object-cover shadow-2xl md:block" style={{ x, y, translateX: "-50%", translateY: "-50%" }} initial={{ opacity: 0, scale: 0.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.35, ease }} />
        )}
      </AnimatePresence>
    </div>
  );
}

// Drag the handle to compare two photos
export function BeforeAfter({ a, b, labels = ["Before", "After"], className = "" }) {
  const [p, setP] = useState(50);
  const ref = useRef(null);
  const set = (clientX) => { const r = ref.current.getBoundingClientRect(); setP(Math.max(3, Math.min(97, ((clientX - r.left) / r.width) * 100))); };
  return (
    <div ref={ref} className={`relative select-none overflow-hidden ${className}`} onPointerDown={(e) => { set(e.clientX); e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e) => e.buttons && set(e.clientX)} style={{ touchAction: "pan-y" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img(b, 1400)} alt={labels[1]} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img(a, 1400)} alt={labels[0]} className="h-full w-full object-cover grayscale-[60%] brightness-90 sepia-[30%]" />
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">{labels[0]}</span>
      <span className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">{labels[1]}</span>
      <div className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${p}%` }}>
        <input type="range" min="3" max="97" value={p} onChange={(e) => setP(+e.target.value)} aria-label="Compare before and after" className="absolute inset-y-0 -left-6 w-12 cursor-ew-resize opacity-0" />
        <span className="absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow-xl" aria-hidden="true">⟷</span>
      </div>
    </div>
  );
}

// Thin reading-progress bar
export function Progress({ color = "var(--ac)" }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left" style={{ scaleX, background: color }} />;
}

// Animated accordion row
export function Fold({ q, a, className = "" }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold sm:text-xl">
        {q}
        <motion.span animate={{ rotate: open ? 45 : 0 }} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xl" style={{ background: "color-mix(in srgb, currentColor 8%, transparent)" }}>+</motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
            <p className="pb-6 pr-12 dmut">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Scroll-linked value helper for components
export function useSectionProgress(offset = ["start end", "end start"]) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return [ref, scrollYProgress];
}

export { motion, AnimatePresence, useScroll, useTransform, useSpring, useReducedMotion, useInView };

// Paragraph whose words light up one by one as it scrolls through the screen
export function ScrollText({ text, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = String(text).split(" ");
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => <LitWord key={i} p={scrollYProgress} i={i} n={words.length}>{w}</LitWord>)}
    </p>
  );
}
function LitWord({ p, i, n, children }) {
  const reduce = useReducedMotion();
  const o = useTransform(p, [i / n, (i + 1) / n], reduce ? [1, 1] : [0.15, 1]);
  return <motion.span aria-hidden="true" style={{ opacity: o }}>{children} </motion.span>;
}
