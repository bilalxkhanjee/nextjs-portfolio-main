import Link from "next/link";

// Browser-window card that shows the top of a full-length design and scrolls through it on hover.
export default function DesignCard({ d, priority = false }) {
  const travel = Math.max(0, d.h - 700); // px of the 768-wide image hidden below the fold
  return (
    <li className="group overflow-hidden rounded-[24px] bg-white">
      <Link href={`/work/designs/${d.slug}`} className="block">
        <div className="relative h-64 overflow-hidden bg-[#E9ECEF] p-4 pb-0">
          <div className="h-full overflow-hidden rounded-t-[12px] bg-white shadow-[0_18px_40px_-18px_rgba(0,0,0,.45)] ring-1 ring-black/5">
            <div className="flex h-6 items-center gap-1.5 border-b border-black/5 bg-[#F6F7F8] px-3">
              <span className="h-2 w-2 rounded-full bg-[#FF5F57]" /><span className="h-2 w-2 rounded-full bg-[#FEBC2E]" /><span className="h-2 w-2 rounded-full bg-[#28C840]" />
              <span className="ml-3 h-3 flex-1 rounded-full bg-black/[.06]" />
            </div>
            <div className="relative h-[calc(100%-24px)] overflow-hidden">
              <img
                src={d.src}
                alt={`${d.name} website design`}
                loading={priority ? "eager" : "lazy"}
                className="absolute left-0 top-0 w-full transition-transform ease-in-out group-hover:[transform:translateY(var(--t))]"
                style={{ "--t": `calc(-100% + 230px)`, transitionDuration: `${Math.min(9, 2 + travel / 900)}s` }}
              />
            </div>
          </div>
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm">{d.tag}</span>
          <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-medium text-white backdrop-blur">{d.live ? "Designed & built" : "Client design"}</span>
        </div>
      </Link>
      <div className="flex items-center justify-between gap-3 p-5">
        <div className="min-w-0">
          <p className="truncate text-lg font-extrabold tracking-tight">{d.name}</p>
          <p className="truncate text-sm font-medium text-ink/70">{d.tag} · Figma website design</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link href={`/work/designs/${d.slug}`} className="rounded-full border border-ink/15 px-3.5 py-2 text-xs font-semibold hover:border-brand-600">Design</Link>
          {d.live && <a href={d.live} target="_blank" rel="noreferrer" className="rounded-full bg-bolt px-3.5 py-2 text-xs font-semibold text-white">Live ↗</a>}
        </div>
      </div>
    </li>
  );
}
