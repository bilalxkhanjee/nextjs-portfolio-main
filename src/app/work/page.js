import { apps } from "./data/apps";
import { posts } from "./data/posts";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import WorkHeader, { WorkFooter } from "./WorkHeader";
import { sites } from "./data/sites";
import { projects } from "../data";
import { img } from "./data/photos";
import { automations } from "./data/automations";

export const metadata = {
  title: "Work by service · Muhammad Bilal",
  description: "Websites, UI/UX design, mobile apps, AI automations and marketing work by Muhammad Bilal, filterable by industry.",
};

const services = [
  { slug: "websites", title: "Websites", count: `${sites.length} live demo sites`, text: "Working websites for real industries, each with a full case study and a live link.", cover: img(sites[0].photos[0], 900), ready: true },
  { slug: "ui-ux", title: "UI/UX & app design", count: `${projects.length} design projects`, text: "Web and mobile app designs from Figma: dashboards, booking flows and landing pages.", cover: "/images/work/32.webp", ready: true },
  { slug: "ai-automations", title: "AI automations", count: `${automations.length} n8n workflows`, text: "n8n workflows with diagrams and importable JSON for lead capture, bookings and follow-ups.", ready: true },
  { slug: "mobile-apps", title: "Mobile app case studies", count: `${apps.length} app case studies`, text: "Concept app case studies with problem, user flow, key screens and design system.", cover: img(apps[0].photo, 900), ready: true },
  { slug: "marketing", title: "Marketing", count: `${posts.length} social posts`, text: "On-brand Instagram post designs and captions for every industry.", cover: img(sites[8].photos[0], 900), ready: true },
];

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <section className="mx-auto max-w-[1400px] px-5 pb-10 pt-14 sm:px-8 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">✦ Portfolio</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-7xl">
          Work for <span className="bolt-text">every service</span> I offer
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/70">Pick a service, then filter by industry to see the work closest to your business. Every filter has its own link you can share.</p>
      </section>
      <section className="mx-auto grid max-w-[1400px] gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-12">
        {services.map((s) => {
          const inner = (
            <>
              <div className="relative h-52 overflow-hidden rounded-2xl bg-brand-900">
                {s.cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.cover} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                ) : (
                  <div className="bolt-panel grain absolute inset-0" />
                )}
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-800">{s.count}</span>
              </div>
              <div className="flex items-start justify-between gap-4 p-2 pt-5">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">{s.title}</h2>
                  <p className="mt-2 text-sm text-ink/60">{s.text}</p>
                </div>
                {s.ready && <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-bolt text-white"><ArrowUpRightIcon className="h-4 w-4" /></span>}
              </div>
            </>
          );
          return s.ready ? (
            <Link key={s.slug} href={`/work/${s.slug}`} className="group rounded-[28px] bg-white p-3 transition hover:shadow-xl">{inner}</Link>
          ) : (
            <div key={s.slug} className="rounded-[28px] bg-white/60 p-3 opacity-70">{inner}</div>
          );
        })}
      </section>
      <WorkFooter />
    </main>
  );
}
