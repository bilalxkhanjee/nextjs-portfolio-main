import { Suspense } from "react";
import WorkHeader, { WorkFooter } from "../WorkHeader";
import WebsitesGrid from "./WebsitesGrid";
import { sites } from "../data/sites";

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
          {sites.length} live websites, <span className="bolt-text">filtered by industry</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/70">Every site is a working concept for a fictional business, with a case study and a live link. Choose an industry, then copy the link to share it with a client.</p>
      </section>
      <Suspense fallback={<div className="h-96" />}>
        <WebsitesGrid cards={cards} />
      </Suspense>
      <WorkFooter />
    </main>
  );
}
