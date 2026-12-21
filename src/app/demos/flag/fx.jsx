"use client";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

// ——— Showpiece effects used by the flagship heroes ———

// Giant type that sits BEHIND the lower part of a photo (mountains, a subject, a skyline).
// A second copy of the photo, masked to its lower part, is layered over the text.
export function DepthHero({ id, src, children, cut = 58, mask: maskIn, className = "", textClass = "", overlay = "", parallax = true, imgClass = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", parallax ? "18%" : "0%"]);
  const txtY = useTransform(scrollYProgress, [0, 1], ["0%", parallax ? "45%" : "0%"]);
  const mask = maskIn || `linear-gradient(to bottom, transparent ${cut - 6}%, black ${cut + 6}%)`;
  return (
    <section id={id} ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img style={{ y: bgY }} src={src} alt="" className={`absolute inset-0 h-[115%] w-full object-cover ${imgClass}`} />
      {overlay && <div className="absolute inset-0" style={{ background: overlay }} />}
      <motion.div style={{ y: txtY }} className={`absolute inset-x-0 ${textClass}`}>{children}</motion.div>
      <motion.img style={{ y: bgY, WebkitMaskImage: mask, maskImage: mask }} src={src} alt="" aria-hidden="true" className={`pointer-events-none absolute inset-0 h-[115%] w-full object-cover ${imgClass}`} />
    </section>
  );
}

// Frosted glass panel
export const glass = (dark = false) => ({
  background: dark ? "rgba(20,20,28,.42)" : "rgba(255,255,255,.38)",
  backdropFilter: "blur(18px) saturate(1.4)",
  WebkitBackdropFilter: "blur(18px) saturate(1.4)",
  border: `1px solid ${dark ? "rgba(255,255,255,.14)" : "rgba(255,255,255,.6)"}`,
  boxShadow: dark ? "0 20px 60px -20px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.08)" : "0 20px 60px -24px rgba(30,40,60,.35), inset 0 1px 0 rgba(255,255,255,.7)",
});

export function Float({ children, d = 0, amp = 10, dur = 6, className = "", style }) {
  const still = useReducedMotion();
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y: 30 }} animate={still ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -amp, 0] }} transition={still ? { duration: 0.6, delay: d } : { opacity: { duration: 0.8, delay: d }, y: { duration: dur, delay: d, repeat: Infinity, ease: "easeInOut" } }}>
      {children}
    </motion.div>
  );
}

// Vertical light beam (Huly-style) on dark backgrounds
export function LightBeam({ color = "#7C8CFF", className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <motion.div className="absolute left-1/2 top-0 h-[78%] w-[3px] -translate-x-1/2" style={{ background: `linear-gradient(to bottom, transparent, ${color} 30%, #fff 92%)`, boxShadow: `0 0 40px 8px ${color}` }} animate={{ opacity: [0.75, 1, 0.8, 1] }} transition={{ duration: 3, repeat: Infinity }} />
      <div className="absolute left-1/2 top-0 h-[80%] w-[260px] -translate-x-1/2 blur-3xl" style={{ background: `linear-gradient(to bottom, transparent, ${color}55 50%, ${color}99)` }} />
      <motion.div className="absolute left-1/2 top-[70%] h-[260px] w-[900px] -translate-x-1/2 rounded-[50%] blur-3xl" style={{ background: `radial-gradient(closest-side, ${color}cc, transparent)` }} animate={{ scaleX: [1, 1.08, 1] }} transition={{ duration: 5, repeat: Infinity }} />
      <div className="absolute left-1/2 top-[76%] h-[2px] w-[70%] -translate-x-1/2" style={{ background: `linear-gradient(90deg, transparent, #fff, transparent)` }} />
    </div>
  );
}

// Aurora curtains (Mintlify-style)
export function Aurora({ colors = ["#22c55e", "#14b8a6", "#0ea5e9"], className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {colors.map((c, i) => (
        <motion.div key={i} className="absolute top-[-20%] h-[90%] w-[40%] rounded-[50%] blur-[90px]" style={{ left: `${10 + i * 25}%`, background: c, opacity: 0.45 }} animate={{ x: [0, 60, -40, 0], scaleY: [1, 1.2, 0.9, 1], rotate: [-8, 6, -4, -8] }} transition={{ duration: 16 + i * 3, repeat: Infinity, ease: "easeInOut" }} />
      ))}
      {Array.from({ length: 60 }).map((_, i) => <span key={`s${i}`} className="absolute h-[2px] w-[2px] rounded-full bg-white" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 60}%`, opacity: 0.25 + ((i * 7) % 10) / 20 }} />)}
    </div>
  );
}

// Halftone dot portrait drawn on canvas from a photo (Lemma-style). Dots swell near the cursor.
export function Halftone({ src, cols = 110, color = "#fff", bg = "transparent", className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext("2d");
    const im = new Image(); im.crossOrigin = "anonymous"; im.src = src;
    let lum = null, w = 0, h = 0, raf = 0, mx = -9999, my = -9999, t0 = performance.now();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      if (!lum) return;
      const W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(2, devicePixelRatio);
      if (cv.width !== W * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      if (bg !== "transparent") { ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); }
      const cell = W / w; const rows = Math.ceil(H / cell); const t = (performance.now() - t0) / 1000;
      ctx.fillStyle = color;
      for (let y = 0; y < Math.min(rows, h); y++) for (let x = 0; x < w; x++) {
        const L = lum[y * w + x]; const cx = x * cell + cell / 2, cy = y * cell + cell / 2;
        const dist = Math.hypot(cx - mx, cy - my); const boost = Math.max(0, 1 - dist / 140);
        const reveal = still ? 1 : Math.min(1, Math.max(0, t * 1.2 - (y / h) * 0.8));
        const r = (cell / 2) * Math.min(1, L * reveal + boost * 0.6) * 0.95;
        if (r > 0.25) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.fill(); }
      }
    };
    const loop = () => { draw(); raf = requestAnimationFrame(loop); };
    im.onload = () => {
      w = cols; h = Math.round(cols * (cv.clientHeight / cv.clientWidth));
      const off = document.createElement("canvas"); off.width = w; off.height = h;
      const o = off.getContext("2d");
      const ir = im.width / im.height, cr = w / h; let sw = im.width, sh = im.height, sx = 0, sy = 0;
      if (ir > cr) { sw = im.height * cr; sx = (im.width - sw) / 2; } else { sh = im.width / cr; sy = (im.height - sh) / 2; }
      o.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
      try { const d = o.getImageData(0, 0, w, h).data; lum = new Float32Array(w * h); for (let i = 0; i < w * h; i++) lum[i] = Math.pow((0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]) / 255, 1.3); } catch { return; }
      still ? draw() : loop();
    };
    const mv = (e) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; if (still) draw(); };
    const lv = () => { mx = my = -9999; };
    cv.addEventListener("pointermove", mv); cv.addEventListener("pointerleave", lv);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener("pointermove", mv); cv.removeEventListener("pointerleave", lv); };
  }, [src, cols, color, bg]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

// Spotlight that follows the cursor across a dark section
export function Spotlight({ color = "rgba(255,255,255,.12)", size = 520 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current?.parentElement; if (!el) return;
    const mv = (e) => { const r = el.getBoundingClientRect(); ref.current.style.background = `radial-gradient(${size}px circle at ${e.clientX - r.left}px ${e.clientY - r.top}px, ${color}, transparent 70%)`; };
    el.addEventListener("pointermove", mv); return () => el.removeEventListener("pointermove", mv);
  }, [color, size]);
  return <div ref={ref} className="pointer-events-none absolute inset-0" aria-hidden="true" />;
}
