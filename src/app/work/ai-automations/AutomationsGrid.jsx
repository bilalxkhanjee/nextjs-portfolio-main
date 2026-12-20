"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { LinkIcon, CheckIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { industries, industryLabel } from "../data/industries";
import { BRAND } from "../data/brandIcons";
import N8nCanvas from "./N8nCanvas";

const label = (ind) => (ind === "tech" ? "SaaS & Tech" : industryLabel(ind));

export default function AutomationsGrid({ cards }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const active = params.get("industry") || "all";
  const [copied, setCopied] = useState(false);
  const counts = Object.fromEntries(industries.map((i) => [i.slug, cards.filter((c) => c.industry === i.slug).length]));
  const shown = active === "all" ? cards : cards.filter((c) => c.industry === active);
  const choose = (slug) => { router.replace(`${pathname}${slug === "all" ? "" : `?industry=${slug}`}`, { scroll: false }); setCopied(false); };
  const copy = async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied(true); } catch { setCopied(false); } };

  return (
    <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
      <div className="sticky top-[76px] z-30 -mx-5 border-b border-ink/10 bg-paper/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:top-[80px] lg:-mx-12 lg:px-12">
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {[{ slug: "all", label: "All industries" }, ...industries.filter((i) => counts[i.slug] > 0)].map((i) => (
            <button key={i.slug} onClick={() => choose(i.slug)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${active === i.slug ? "bg-bolt text-white" : "bg-white text-ink/70 hover:text-ink"}`}>
              {i.slug === "all" ? i.label : label(i.slug)} <span className="opacity-60">{i.slug === "all" ? cards.length : counts[i.slug]}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink/60">Showing {shown.length} workflows</p>
        <button onClick={copy} className="flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold hover:border-brand-600">
          {copied ? <CheckIcon className="h-4 w-4 text-brand-600" /> : <LinkIcon className="h-4 w-4" />}{copied ? "Link copied" : "Copy link to this filter"}
        </button>
      </div>
      <ul className="mt-6 grid gap-5 md:grid-cols-2">
        {shown.map((c) => (
          <li key={c.slug}>
            <Link href={`/work/ai-automations/${c.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white transition hover:shadow-xl">
              <div className="relative h-60 border-b border-ink/10 sm:h-72">
                <N8nCanvas w={c.graph} mode="thumb" />
                <span className="absolute left-4 top-4 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#333] shadow-sm">{c.nodeCount} nodes · {c.aiCount} AI</span>
                <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#FF6D5A] text-white opacity-0 transition group-hover:opacity-100"><ArrowUpRightIcon className="h-4 w-4" /></span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold">{label(c.industry)}</span>
                  <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold">{c.pattern}</span>
                </div>
                <h2 className="mt-4 text-xl font-extrabold leading-tight tracking-tight">{c.title}</h2>
                <p className="mt-2 flex-1 text-sm text-ink/60">{c.summary}</p>
                <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Apps used">
                  {c.apps.slice(0, 9).map((icon) => {
                    const b = BRAND[icon.slice(3)];
                    return b ? <span key={icon} className="grid h-8 w-8 place-items-center rounded-lg border border-ink/10"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d={b.p} fill={["#FFFFFF", "#000000"].includes(b.c.toUpperCase()) ? "#111" : b.c} /></svg></span> : null;
                  })}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
