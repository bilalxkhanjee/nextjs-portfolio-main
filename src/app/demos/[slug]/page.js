import { notFound } from "next/navigation";
import { sites, getSite } from "../../work/data/sites";
import { Demo } from "../templates";

export function generateStaticParams() {
  return sites.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const site = getSite(params.slug);
  if (!site) return {};
  return {
    title: `${site.name} · ${site.type} website concept`,
    description: `${site.hero.text} A concept website designed and built by Muhammad Bilal.`,
    robots: { index: false },
  };
}

export default function DemoPage({ params }) {
  const site = getSite(params.slug);
  if (!site) notFound();
  return <Demo site={site} />;
}
