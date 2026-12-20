export const industries = [
  { slug: "healthcare", label: "Healthcare" },
  { slug: "restaurants", label: "Restaurants & Food" },
  { slug: "beauty", label: "Beauty & Wellness" },
  { slug: "fitness", label: "Fitness" },
  { slug: "real-estate", label: "Real Estate" },
  { slug: "home-services", label: "Home Services" },
  { slug: "professional", label: "Legal & Finance" },
  { slug: "education", label: "Education" },
  { slug: "ecommerce", label: "E-commerce" },
  { slug: "automotive", label: "Automotive" },
  { slug: "hospitality", label: "Travel & Hospitality" },
  { slug: "tech", label: "SaaS & Tech" },
];

export const industryLabel = (slug) =>
  industries.find((i) => i.slug === slug)?.label ?? slug;

// Font stacks available to the demo sites (loaded in src/app/demos/layout.js)
export const F = {
  inter: '"Inter Tight Variable", system-ui, sans-serif',
  fraunces: '"Fraunces Variable", Georgia, serif',
  playfair: '"Playfair Display", Georgia, serif',
  dmsans: '"DM Sans Variable", system-ui, sans-serif',
  manrope: '"Manrope Variable", system-ui, sans-serif',
  sora: '"Sora Variable", system-ui, sans-serif',
  outfit: '"Outfit Variable", system-ui, sans-serif',
  cormorant: '"Cormorant Garamond", Georgia, serif',
  archivo: '"Archivo Variable", system-ui, sans-serif',
  jakarta: '"Plus Jakarta Sans Variable", system-ui, sans-serif',
  syne: '"Syne Variable", system-ui, sans-serif',
  grotesk: '"Space Grotesk Variable", system-ui, sans-serif',
  dmserif: '"DM Serif Display", Georgia, serif',
  bebas: '"Bebas Neue", Impact, sans-serif',
  nunito: '"Nunito Variable", system-ui, sans-serif',
  baskerville: '"Libre Baskerville", Georgia, serif',
  instrument: '"Instrument Serif", Georgia, serif',
};
