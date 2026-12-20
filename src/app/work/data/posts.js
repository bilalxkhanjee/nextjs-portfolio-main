import { sites } from "./sites";

// Social media post concepts generated from each brand's own system (colours, fonts, photos, services).
const layouts = ["overlay", "split", "tips", "spotlight"];
const tag = (s) => "#" + s.replace(/[^a-z0-9]/gi, "");

export const posts = sites.flatMap((s, i) => {
  const svc = s.services || s.features || [];
  const priced = (s.services || []).find((x) => x.p && /\d/.test(x.p)) || svc[0] || { t: s.type, p: "" };
  const items = svc.length ? svc : (s.listings || s.products || []).map((x) => ({ t: x.t || x.n }));
  const base = { site: s.slug, brand: s.name, industry: s.industry, theme: s.theme, cta: s.cta.split(" ").slice(0, 3).join(" ") };
  const two = [layouts[i % 4], layouts[(i + 2) % 4]];
  return two.map((layout, k) => ({
    ...base,
    id: `${s.slug}-${k}`,
    layout,
    photo: s.photos[k % s.photos.length],
    headline: layout === "tips" ? `${Math.min(3, items.length)} reasons to choose ${s.name}` : layout === "spotlight" ? priced.t : k === 0 ? s.hero.title : s.hero.eyebrow,
    list: items.slice(0, 3).map((x) => x.t),
    kicker: "Spotlight",
    price: priced.p || "",
    caption: `${s.hero.text}\n\n${s.cta} — link in bio.\n\n${[tag(s.type), tag(s.city.split(",")[0]), tag(s.name)].join(" ")}`,
  }));
});
