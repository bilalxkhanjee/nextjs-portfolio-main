import { sites } from "./work/data/sites";
import { apps } from "./work/data/apps";
import { workflows as automations } from "./work/data/workflows";

const BASE = "https://bilalxkhanjee.vercel.app";

export default function sitemap() {
  const now = new Date();
  const fixed = ["", "/work", "/work/websites", "/work/ui-ux", "/work/mobile-apps", "/work/ai-automations", "/work/marketing"];
  return [
    ...fixed.map((p) => ({ url: `${BASE}${p}`, lastModified: now })),
    ...sites.map((s) => ({ url: `${BASE}/work/websites/${s.slug}`, lastModified: now })),
    ...apps.map((a) => ({ url: `${BASE}/work/mobile-apps/${a.slug}`, lastModified: now })),
    ...automations.map((a) => ({ url: `${BASE}/work/ai-automations/${a.slug}`, lastModified: now })),
  ];
}
