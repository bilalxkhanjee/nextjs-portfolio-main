import { Suspense } from "react";
import WorkHeader, { WorkFooter } from "../WorkHeader";
import WebsitesGrid from "./WebsitesGrid";
import { sites } from "../data/sites";
import { designs } from "../data/designs";
import DesignCard from "../designs/DesignCard";

export const metadata = {
  title: "Website portfolio by industry · Muhammad Bilal",
  description: "40 live concept websites for healthcare, restaurants, beauty, real estate, home services and more. Filter by industry.",
};

export default function WebsitesPage() {
  const cards = sites.map(({ slug, name, industry, type, city, photos, theme, template }) => ({ slug, name, industry, type, city, photo: photos[0], accent: theme.ac, template }));
  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <section className="mx-auto max-w-[1400px] px-5 pb-6 pt-14 sm:px-8 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">✦ Websites</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-7xl">
          {sites.length + designs.length} websites, <span className="bolt-text">designed and built</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/70">Client homepages designed in Figma, plus live coded concepts you can filter by industry and share with a client.</p>
      </section>
      <section id="designs" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pb-16 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-t border-ink/10 pt-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">✦ Client website designs</p>
            <h2 className="mt-3 text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-5xl">{designs.length} websites designed in Figma</h2>
          </div>
          <p className="max-w-md text-ink/65">Real client homepages I designed, from author sites and clinics to SaaS and agencies. Hover a card to scroll the page.</p>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {designs.map((d, i) => <DesignCard key={d.slug} d={d} priority={i < 3} />)}
        </ul>
      </section>
      <section className="mx-auto max-w-[1400px] px-5 pb-2 sm:px-8 lg:px-12">
        <div className="border-t border-ink/10 pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">✦ Live concept websites</p>
          <h2 className="mt-3 text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-5xl">{sites.length} coded concepts</h2>
        </div>
      </section>
      <Suspense fallback={<div className="h-96" />}>
        <WebsitesGrid cards={cards} />
      </Suspense>
      <WorkFooter />
    </main>
  );
}
