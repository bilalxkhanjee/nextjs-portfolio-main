import { Suspense } from "react";
import WorkHeader, { WorkFooter } from "../WorkHeader";
import AppsGrid from "./AppsGrid";
import { apps } from "../data/apps";

export const metadata = {
  title: "Mobile app case studies · Muhammad Bilal",
  description: "Concept mobile app case studies for healthcare, restaurants, beauty, fitness, real estate and more.",
};

export default function MobileAppsPage() {
  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <section className="mx-auto max-w-[1400px] px-5 pb-6 pt-14 sm:px-8 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">✦ Mobile apps</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-7xl">
          App case studies <span className="bolt-text">for every industry</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/70">Concept apps designed from problem to polished screens: who it&apos;s for, the user flow, key features and the design system.</p>
      </section>
      <Suspense fallback={<div className="h-96" />}>
        <AppsGrid apps={apps} />
      </Suspense>
      <WorkFooter />
    </main>
  );
}
