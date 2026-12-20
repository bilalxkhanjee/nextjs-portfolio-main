"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { LinkIcon, CheckIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { industries, industryLabel } from "../data/industries";
import { MiniFlow } from "./FlowDiagram";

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
      <div className="sticky top-[76px] z-30 lg:top-[80px] -mx-5 border-b border-ink/10 bg-paper/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {[{ slug: "all", label: "All industries" }, ...industries.filter((i) => counts[i.slug] > 0)].map((i) => (
            <button key={i.slug} onClick={() => choose(i.slug)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${active === i.slug ? "bg-bolt text-white" : "bg-white text-ink/70 hover:text-ink"}`}>
              {i.slug === "tech" ? "SaaS & General" : i.label} <span className="opacity-60">{i.slug === "all" ? cards.length : counts[i.slug]}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink/60">Showing {shown.length} automations</p>
        <button onClick={copy} className="flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold hover:border-brand-600">
          {copied ? <CheckIcon className="h-4 w-4 text-brand-600" /> : <LinkIcon className="h-4 w-4" />}{copied ? "Link copied" : "Copy link to this filter"}
        </button>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => (
          <li key={c.slug}>
            <Link href={`/work/ai-automations/${c.slug}`} className="group flex h-full flex-col rounded-[24px] bg-white p-6 transition hover:shadow-xl">
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold">{c.industry === "tech" ? "SaaS & General" : industryLabel(c.industry)}</span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bolt text-white transition group-hover:scale-110"><ArrowUpRightIcon className="h-4 w-4" /></span>
              </div>
              <h2 className="mt-5 text-xl font-extrabold leading-tight tracking-tight">{c.title}</h2>
              <p className="mt-2 flex-1 text-sm text-ink/60">{c.summary}</p>
              <div className="mt-5 border-t border-ink/10 pt-4"><MiniFlow flow={c.flow} /></div>
              <p className="mt-3 text-xs text-ink/50">{c.apps.join(" · ")}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
