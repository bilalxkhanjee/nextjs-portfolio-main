import { sitesA } from "./sites-a";
import { sitesB } from "./sites-b";
import { DIRECTION, DIRECTION_INFO } from "../../demos/content";
import { FLAG_INFO } from "../../demos/flag/info";

// Which sites have a three.js scene (see demos/dirs)
const THREE_D = {
  editorial: "Liquid chrome 3D blob (three.js shader) behind the pull quote",
  kinetic: "Orbiting 3D rings in the hero that react to the mouse and scroll",
  product: "3D particle field in the hero and floating glass shapes in the final call-to-action",
  estate: "Live 3D terrain behind the hero search",
  local: "Floating 3D glass shapes in the call-to-action band",
  shop: "Liquid 3D orb that re-colours with the selected product colour",
  playful: "Floating 3D glass shapes around the hero photo",
  stay: "Calm 3D ocean scene (or a breathing orb for yoga) between sections",
};
const has3D = (dir, v) => THREE_D[dir] && !(dir === "kinetic" && v === 1) && !(dir === "estate" && v === 1);

const challenges = {
  healthcare: "Patients judge a clinic by its website before they ever call. Most local practices still send people to outdated pages where booking means phoning during office hours.",
  restaurants: "Diners decide where to eat from their phone in under a minute. They want the menu, the vibe and a way to book or order, without a PDF or a broken link.",
  beauty: "Beauty clients book on impulse, often late at night. If the prices, the work and the booking button aren't one tap away, they book somewhere else.",
  fitness: "People shopping for a gym or coach compare a few options side by side. Clear pricing, real atmosphere and an easy first step decide who gets the sign-up.",
  "real-estate": "Buyers and renters browse dozens of listings a day. A property site has to make searching feel effortless and make every listing look its best.",
  "home-services": "When a pipe bursts or a roof leaks, homeowners call the first company that looks trustworthy and answers fast. Trust signals and a quote form above the fold win the job.",
  professional: "Clients choosing a lawyer, accountant or adviser need to feel safe before they reach out. The site has to explain complex services simply and make the first call feel low-risk.",
  education: "Parents and learners want to know exactly what they'll get, who teaches it and what it costs, before they commit time or money.",
  ecommerce: "Online shoppers bounce in seconds if products are hard to browse or checkout feels slow. The store has to feel premium and make adding to cart effortless.",
  automotive: "Car owners are wary of being overcharged. A site that shows transparent prices, real work and quick booking turns that worry into trust.",
  hospitality: "Travellers fall in love with a place through photos and story, then need the details and a clear way to book.",
  tech: "Software buyers skim fast. The product has to explain itself in one screen, prove value with features and make pricing easy to compare.",
};

const templateInfo = {
  pro: {
    solution: "A calm, trustworthy layout that leads with the main promise and booking button, backs it up with quick facts, then explains every service in plain language with an FAQ to answer objections.",
    features: ["Booking form with confirmation state", "Service cards with clear pricing", "Step-by-step 'how it works' section", "Accordion FAQ", "Mobile-first navigation"],
    pages: ["Home", "Services", "About", "FAQ", "Book online"],
  },
  bold: {
    solution: "A high-energy, dark design with oversized type and full-bleed photography, a scrolling service ticker and side-by-side plans so visitors can pick an option in seconds.",
    features: ["Full-bleed hero with overlay", "Animated service marquee", "Pricing plans with highlighted pick", "Price list", "Booking call-to-action band"],
    pages: ["Home", "Services", "Pricing", "Gallery", "Book"],
  },
  editorial: {
    solution: "An elegant, magazine-style design with refined typography, generous white space and a price menu that reads like a printed card, so the brand feels premium.",
    features: ["Editorial hero with layered imagery", "Price menu with dotted leaders", "Brand story with pull quote", "Photo gallery", "Appointment request form"],
    pages: ["Home", "Menu of services", "Our story", "Gallery", "Book"],
  },
  restaurant: {
    solution: "A mouth-watering, image-led design with a tabbed menu that works without PDFs, the story behind the food, and a reservation form right where hungry visitors need it.",
    features: ["Interactive tabbed menu", "Full-screen food photography", "Opening hours & location block", "Reservation / order form", "Sticky mobile call-to-action"],
    pages: ["Home", "Menu", "Our story", "Gallery", "Reserve"],
  },
  listings: {
    solution: "A clean, search-first design where visitors filter listings instantly, see the key facts on every card and can request a viewing from any listing.",
    features: ["Instant category filters", "Listing cards with key facts", "Hero search bar", "Trust stats", "Enquiry form"],
    pages: ["Home", "Listings", "About", "Contact"],
  },
  local: {
    solution: "A conversion-focused local-business layout: phone number and emergency line in the top bar, a quote form in the hero, trust badges, service areas and real reviews.",
    features: ["Instant quote form in hero", "Click-to-call top bar", "Trust badges", "Service-area list for local SEO", "Accordion FAQ"],
    pages: ["Home", "Services", "Areas we serve", "Reviews", "Get a quote"],
  },
  saas: {
    solution: "A product-led landing page with a live-looking dashboard in the hero, a features grid, monthly/yearly pricing toggle and an FAQ that handles objections.",
    features: ["Coded dashboard mockup", "Logo strip", "Feature grid", "Monthly / yearly pricing toggle", "FAQ accordion"],
    pages: ["Home", "Features", "Pricing", "FAQ", "Sign up"],
  },
  shop: {
    solution: "A clean storefront with category filters, quick add-to-cart and a slide-out cart, built to make browsing feel effortless on any device.",
    features: ["Category filters", "Add to cart with live count", "Slide-out cart with totals", "Announcement bar", "Newsletter signup"],
    pages: ["Home", "Shop", "Product", "Cart", "About"],
  },
};

export const sites = [...sitesA, ...sitesB].map((s) => {
  const flag = FLAG_INFO[s.slug];
  const [dir, v] = DIRECTION[s.slug] || [];
  const info = flag ? { ...flag, pages: ["Home"] } : DIRECTION_INFO[dir] || templateInfo[s.template];
  const d3 = !flag && has3D(dir, v);
  return {
    ...s,
    direction: info.name,
    caseStudy: {
      challenge: challenges[s.industry],
      solution: info.solution,
      features: d3 ? [THREE_D[dir], ...info.features] : info.features,
      pages: info.pages,
      role: "UI/UX design & development",
      tools: ["Figma", "Next.js", "Tailwind CSS", "Framer Motion", ...(d3 ? ["Three.js / WebGL"] : [])],
    },
  };
});

export const getSite = (slug) => sites.find((s) => s.slug === slug);
