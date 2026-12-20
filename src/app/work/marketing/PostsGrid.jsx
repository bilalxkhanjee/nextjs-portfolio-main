"use client";
import { useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { LinkIcon, CheckIcon } from "@heroicons/react/24/outline";
import { industries, industryLabel } from "../data/industries";
import SocialPost from "./SocialPost";

export default function PostsGrid({ posts }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const active = params.get("industry") || "all";
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(null);
  const shown = active === "all" ? posts : posts.filter((p) => p.industry === active);
  const copy = async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied(true); } catch { setCopied(false); } };
  return (
    <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
      <div className="sticky top-[76px] z-30 lg:top-[80px] -mx-5 border-b border-ink/10 bg-paper/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {[{ slug: "all", label: "All industries" }, ...industries].map((i) => (
            <button key={i.slug} onClick={() => { router.replace(`${pathname}${i.slug === "all" ? "" : `?industry=${i.slug}`}`, { scroll: false }); setCopied(false); }}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${active === i.slug ? "bg-bolt text-white" : "bg-white text-ink/70 hover:text-ink"}`}>{i.label}</button>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink/60">Showing {shown.length} posts · tap a post to see its caption</p>
        <button onClick={copy} className="flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold hover:border-brand-600">
          {copied ? <CheckIcon className="h-4 w-4 text-brand-600" /> : <LinkIcon className="h-4 w-4" />}{copied ? "Link copied" : "Copy link to this filter"}
        </button>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {shown.map((p) => (
          <li key={p.id}>
            <button onClick={() => setOpen(open === p.id ? null : p.id)} className="block w-full overflow-hidden rounded-[18px] text-left shadow-sm ring-1 ring-ink/5 transition hover:shadow-xl" aria-expanded={open === p.id}>
              <SocialPost p={p} />
            </button>
            <div className="mt-2 flex items-center justify-between gap-2 px-1 text-xs">
              <span className="truncate font-semibold">{p.brand}</span>
              <span className="shrink-0 text-ink/50">{industryLabel(p.industry)}</span>
            </div>
            {open === p.id && <p className="mt-2 whitespace-pre-line rounded-2xl bg-white p-4 text-xs leading-relaxed text-ink/75">{p.caption}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
