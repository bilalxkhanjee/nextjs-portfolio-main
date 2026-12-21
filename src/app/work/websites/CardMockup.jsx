"use client";
import { useEffect, useRef, useState } from "react";
import { img } from "../data/photos";

// A laptop + phone mockup of the live demo for each portfolio card.
// Iframes mount only when the card scrolls into view, so 40 cards stay light.
function Screen({ src, w, h, title, live }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(0.2);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / w)); ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: `${w} / ${h}` }}>
      {live && <iframe src={src} title={title} loading="lazy" tabIndex={-1} aria-hidden="true" scrolling="no" className="pointer-events-none absolute left-0 top-0 origin-top-left border-0" style={{ width: w, height: h, transform: `scale(${scale})` }} />}
    </div>
  );
}
export default function CardMockup({ slug, name, photo, accent }) {
  const ref = useRef(null); const [live, setLive] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLive(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  const src = `/demos/${slug}?embed=1`;
  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden" style={{ background: `radial-gradient(ellipse at 30% 0%, ${accent}55, transparent 60%), linear-gradient(160deg, #EEF1EF, #DDE3E0)` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img(photo, 600)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-2xl" />
      <div className="absolute left-[7%] right-[14%] top-[12%] transition duration-700 group-hover:-translate-y-1.5">
        <div className="overflow-hidden rounded-[10px] bg-white shadow-[0_24px_50px_-20px_rgba(0,0,0,.45)] ring-1 ring-black/10">
          <div className="flex items-center gap-1 bg-[#ECEEED] px-2.5 py-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[#FF5F57]" /><span className="h-1.5 w-1.5 rounded-full bg-[#FEBC2E]" /><span className="h-1.5 w-1.5 rounded-full bg-[#28C840]" /><span className="ml-2 h-2.5 flex-1 rounded-full bg-white" /></div>
          <Screen src={src} w={1440} h={900} title={`${name} desktop`} live={live} />
        </div>
      </div>
      <div className="absolute bottom-[-18%] right-[5%] w-[22%] rounded-[16px] border-[4px] border-[#1b1f1e] bg-[#1b1f1e] shadow-2xl transition duration-700 group-hover:-translate-y-2">
        <div className="overflow-hidden rounded-[12px]"><Screen src={src} w={390} h={844} title={`${name} mobile`} live={live} /></div>
      </div>
    </div>
  );
}
