"use client";
import { useEffect, useState } from "react";
import N8nCanvas from "./N8nCanvas";

// n8n-style editor chrome around the canvas: header, tabs, side rail, full-screen toggle.
export default function N8nEditor({ w }) {
  const [full, setFull] = useState(false);
  const [active, setActive] = useState(true);
  useEffect(() => {
    if (!full) return;
    const onKey = (e) => e.key === "Escape" && setFull(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [full]);

  return (
    <div className={full ? "fixed inset-0 z-[80] bg-white" : "relative overflow-hidden rounded-[18px] border border-[#DCDCE0] bg-white shadow-[0_30px_80px_-30px_rgba(11,20,19,.35)]"}>
      <div className="flex h-full">
        {/* side rail */}
        <aside className="hidden w-14 shrink-0 flex-col items-center gap-4 border-r border-[#E6E6EA] bg-[#FBFBFC] py-4 sm:flex" aria-hidden="true">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#FF6D5A] text-sm font-black text-white">n</span>
          {["M4 6h16M4 12h16M4 18h10", "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5", "M5 4h14v16H5zM9 8h6M9 12h6", "M12 8v4l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M10 3h4l1 3 3 1 2-2 3 3-2 2 1 3 3 1v4"].map((d, i) => (
            <svg key={i} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={i === 0 ? "#FF6D5A" : "#9A9AA3"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
          ))}
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          {/* header */}
          <div className="flex h-14 items-center justify-between gap-3 border-b border-[#E6E6EA] px-4">
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <span className="hidden text-[#9A9AA3] md:inline">Personal /</span>
              <span className="truncate font-semibold text-[#333]">{w.title}</span>
              <span className="hidden shrink-0 rounded border border-[#DCDCE0] px-2 py-0.5 text-[11px] text-[#777] lg:inline">{w.industryLabel}</span>
              <span className="hidden shrink-0 rounded border border-[#DCDCE0] px-2 py-0.5 text-[11px] text-[#777] lg:inline">{w.pattern}</span>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-sm">
              <button type="button" onClick={() => setActive(!active)} className="flex items-center gap-2 text-[13px] text-[#555]" aria-pressed={active}>
                <span className="hidden sm:inline">{active ? "Active" : "Inactive"}</span>
                <span className={`relative h-5 w-9 rounded-full transition ${active ? "bg-[#29A568]" : "bg-[#C9C9D1]"}`}><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition ${active ? "left-[18px]" : "left-0.5"}`} /></span>
              </button>
              <span className="hidden rounded-md border border-[#DCDCE0] px-3 py-1.5 text-[13px] text-[#555] md:inline">Share</span>
              <span className="hidden text-[13px] text-[#9A9AA3] md:inline">Saved</span>
              <button type="button" onClick={() => setFull(!full)} className="rounded-md border border-[#DCDCE0] px-3 py-1.5 text-[13px] font-medium text-[#333] hover:border-[#FF6D5A]">
                {full ? "Exit full screen" : "Full screen"}
              </button>
            </div>
          </div>
          {/* tabs */}
          <div className="relative flex h-0 justify-center">
            <div className="absolute top-3 z-10 flex rounded-lg border border-[#E0E0E4] bg-white p-0.5 text-[13px] shadow-sm">
              <span className="rounded-md bg-[#F1F1F4] px-3 py-1 font-semibold text-[#333]">Editor</span>
              <span className="px-3 py-1 text-[#8A8A94]">Executions</span>
              <span className="hidden px-3 py-1 text-[#8A8A94] sm:inline">Evaluations</span>
            </div>
          </div>
          <div className={full ? "min-h-0 flex-1" : "h-[62vh] min-h-[420px] lg:h-[72vh]"}>
            <N8nCanvas w={w} />
          </div>
          <p className="border-t border-[#E6E6EA] px-4 py-2 text-[11px] text-[#9A9AA3]">
            Drag to move around · Ctrl/⌘ + scroll to zoom · {w.nodeCount} nodes · Concept workflow, import it with the JSON below
          </p>
        </div>
      </div>
    </div>
  );
}
