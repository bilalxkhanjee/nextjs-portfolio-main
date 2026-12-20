"use client";
import { useEffect, useRef, useState } from "react";

// Scales a live iframe of the demo site into a laptop and a phone frame.
function Scaled({ src, w, h, title }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: `${w} / ${h}` }}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        tabIndex={-1}
        className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
        style={{ width: w, height: h, transform: `scale(${scale})` }}
      />
    </div>
  );
}

export default function DeviceMockups({ slug, name }) {
  const src = `/demos/${slug}`;
  return (
    <div className="relative mx-auto max-w-6xl">
      <div className="mx-auto w-[88%]">
        <div className="rounded-t-[18px] border-[10px] border-b-0 border-[#1b1f1e] bg-[#1b1f1e] shadow-2xl">
          <div className="overflow-hidden rounded-t-[8px]">
            <Scaled src={src} w={1440} h={900} title={`${name} desktop preview`} />
          </div>
        </div>
        <div className="relative mx-[-6%] h-4 rounded-b-[14px] bg-gradient-to-b from-[#d7dbda] to-[#b9bfbd]">
          <div className="absolute left-1/2 top-0 h-1.5 w-24 -translate-x-1/2 rounded-b-lg bg-[#a6acaa]" />
        </div>
      </div>
      <div className="absolute -bottom-8 right-0 w-[24%] min-w-[110px] max-w-[230px] rounded-[30px] border-[7px] border-[#1b1f1e] bg-[#1b1f1e] shadow-2xl sm:right-2">
        <div className="overflow-hidden rounded-[22px]">
          <Scaled src={src} w={390} h={844} title={`${name} mobile preview`} />
        </div>
      </div>
    </div>
  );
}
