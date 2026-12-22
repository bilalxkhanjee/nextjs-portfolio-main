import { notFound } from "next/navigation";
import { liveSites } from "../sites";

export function generateStaticParams() {
  return Object.keys(liveSites).map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const s = liveSites[params.slug];
  if (!s) return {};
  return { title: `${s.name} · website by Muhammad Bilal`, robots: { index: false } };
}

export default function LiveSite({ params }) {
  const s = liveSites[params.slug];
  if (!s) notFound();
  const C = s.Component;
  return <C />;
}
