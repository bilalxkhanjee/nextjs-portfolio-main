"use client";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { industries, industryLabel } from "../data/industries";
import { Phone, HomeScreen } from "./PhoneScreens";

export default function AppsGrid({ apps }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const active = params.get("industry") || "all";
  const shown = active === "all" ? apps : apps.filter((a) => a.industry === active);
  return (
    <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
      <div className="sticky top-[76px] z-30 lg:top-[80px] -mx-5 border-b border-ink/10 bg-paper/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {[{ slug: "all", label: "All industries" }, ...industries].map((i) => (
            <button key={i.slug} onClick={() => router.replace(`${pathname}${i.slug === "all" ? "" : `?industry=${i.slug}`}`, { scroll: false })}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${active === i.slug ? "bg-bolt text-white" : "bg-white text-ink/70 hover:text-ink"}`}>{i.label}</button>
          ))}
        </div>
      </div>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((a) => (
          <li key={a.slug}>
            <Link href={`/work/mobile-apps/${a.slug}`} className="group block overflow-hidden rounded-[28px] bg-white">
              <div className="flex h-[360px] justify-center overflow-hidden pt-8" style={{ background: `linear-gradient(160deg, ${a.c.ac}33, ${a.c.bg})` }}>
                <div className="transition duration-500 group-hover:-translate-y-3"><Phone className="!w-[220px]"><HomeScreen a={a} /></Phone></div>
              </div>
              <div className="p-6">
                <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold">{industryLabel(a.industry)}</span>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight">{a.name}</h2>
                <p className="mt-1 text-sm text-ink/60">{a.type} · {a.tagline}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
