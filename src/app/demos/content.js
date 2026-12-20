// Normalises every concept site's data so any art direction can render it.
import { P } from "../work/data/photos";

const poolFor = (site) => {
  const key = Object.keys(P).find((k) => P[k].includes(site.photos[0]));
  const extra = key ? P[key] : [];
  return [...new Set([...site.photos, ...extra, ...(site.listings || []).map((l) => l.img), ...(site.products || []).map((p) => p.img)])];
};

export function content(site) {
  const pool = poolFor(site);
  const pic = (i) => pool[i % pool.length];
  const menuItems = site.menu ? Object.entries(site.menu).flatMap(([cat, rows]) => rows.map(([t, d, p]) => ({ t, d, p, cat }))) : [];
  const offers = (
    site.services ||
    site.features ||
    (site.listings && site.listings.map((l) => ({ t: l.t, d: `${l.meta} · ${l.loc}`, p: l.price, img: l.img, cat: l.type }))) ||
    (site.products && site.products.map((x) => ({ t: x.n, d: x.cat, p: `$${x.p}`, img: x.img, cat: x.cat }))) ||
    menuItems
  ).map((o, i) => ({ ...o, img: o.img || pic(i + 1) }));
  const steps = site.steps || ["Tell us what you need", "We plan it together", "We get to work", "You enjoy the result"];
  const quotes = site.testimonials?.length ? site.testimonials : [{ q: "Exactly what we hoped for, and easier than we expected.", n: "Sam P.", r: "Customer" }, { q: "Friendly, fast and properly good at what they do.", n: "Lena R.", r: "Customer" }];
  const stats = site.stats || [["4.9★", "average rating"], ["2,500+", "happy customers"], ["10 yrs", "in business"]];
  const story = site.story || site.about || site.hero.text;
  const line = site.quote || site.hero.title;
  return { pool, pic, offers, menuItems, steps, quotes, stats, story, line, faqs: site.faqs || [], plans: site.plans || [], badges: site.badges || [], areas: site.areas || [], logos: site.logos || [], categories: site.categories || [...new Set(offers.map((o) => o.cat).filter(Boolean))] };
}

// Which art direction each site uses, plus a variant so siblings look different.
export const DIRECTION = {
  "brightline-dental": ["cinema", 0], "stillwater-spa": ["cinema", 1], "glossworks-detailing": ["cinema", 2], "the-orchard-venue": ["cinema", 3], "shieldwise-insurance": ["cinema", 4],
  "lumiere-skin-studio": ["editorial", 0], "velvet-room-salon": ["editorial", 1], "whitmore-law": ["editorial", 2], "northstar-consulting": ["editorial", 3],
  "ironclad-gym": ["kinetic", 0], "kings-cut-barbers": ["kinetic", 1], "coach-rio-fitness": ["kinetic", 2], "motion-lab-physio": ["kinetic", 3],
  "maison-noir": ["menu", 0], "stack-and-smash": ["menu", 1], "crumb-and-co": ["menu", 2], "forno-rosso": ["menu", 3],
  "invoicely": ["product", 0], "replyflow-ai": ["product", 1], "skillforge-academy": ["product", 2], "clearpath-mortgage": ["product", 3], "ledgerly-accounting": ["product", 4],
  "haven-estates": ["estate", 0], "keystone-rentals": ["estate", 1],
  "flowfix-plumbing": ["local", 0], "summit-roofing": ["local", 1], "sparkle-home-cleaning": ["local", 2], "greenline-landscapes": ["local", 3], "torque-auto-repair": ["local", 4],
  "atelier-nord": ["shop", 0], "dewdrop-skincare": ["shop", 1], "ember-roasters": ["shop", 2],
  "little-oaks-preschool": ["playful", 0], "brightminds-tutoring": ["playful", 1], "paws-and-co-vet": ["playful", 2], "northgate-family-clinic": ["playful", 3], "polished-nail-studio": ["playful", 4],
  "casa-alma-hotel": ["stay", 0], "wanderly-travel": ["stay", 1], "sola-yoga": ["stay", 2],
};

// Case-study copy for each art direction.
export const DIRECTION_INFO = {
  cinema: { name: "Cinematic", solution: "A cinematic, photo-led site in the style of award-winning studios: a full-screen hero with a slow camera move, a huge headline, floating glass details, then a scroll story where the photo changes with each step.", features: ["Full-screen hero with slow zoom and split-text headline", "Glass detail cards and a live rating badge", "Sticky scroll story with cross-fading photos", "Swipeable gallery and counting stats", "Animated FAQ and magnetic booking button"], pages: ["Home", "Experience", "Services", "Gallery", "Book"] },
  editorial: { name: "Editorial", solution: "A magazine-style site with refined type, numbered chapters, photos that wipe in as you read, a services index that previews a photo under the cursor, and a moving quote ribbon.", features: ["Masthead hero with word-by-word reveal", "Images that wipe in on scroll", "Services index with cursor photo preview", "Numbered chapters with parallax", "Scroll-speed quote marquee"], pages: ["Home", "Index", "Story", "Journal", "Contact"] },
  kinetic: { name: "Kinetic", solution: "A loud, high-energy site where giant type reacts to scrolling: a marquee that speeds up with your scroll, a pinned horizontal section, 3D tilting plan cards and counters that run when they appear.", features: ["Giant scroll-scaling headline", "Scroll-velocity marquee", "Pinned horizontal programme section", "3D tilt membership cards", "Counting stats and timetable"], pages: ["Home", "Training", "Timetable", "Membership", "Join"] },
  menu: { name: "Menu-first", solution: "A food-first site: a spinning signature dish that turns as you scroll, an animated tabbed menu where hovering a dish shows its photo, a parallax story and a reservation picker.", features: ["Hero dish that rotates with scroll", "Animated menu tabs with sliding indicator", "Cursor photo preview on menu items", "Parallax story collage", "Party-size and time reservation picker"], pages: ["Home", "Menu", "Story", "Visit", "Reserve"] },
  product: { name: "Product", solution: "A product-led SaaS page with an animated aurora background, a coded dashboard whose charts draw themselves, a bento grid of live micro-interactions, a scrolling logo wall and an animated pricing toggle.", features: ["Aurora gradient hero with live dashboard", "Charts that draw on view", "Bento feature grid with micro-animations", "Logo marquee", "Monthly/yearly pricing with animated prices"], pages: ["Home", "Product", "Pricing", "Customers", "Sign up"] },
  estate: { name: "Property", solution: "A property site built around search: an animated map with pulsing pins, a filterable listing gallery with swipe and hover zoom, a listing preview drawer and a live mortgage calculator.", features: ["Animated map hero with pulsing pins", "Instant filters with animated reflow", "Listing preview drawer", "Live mortgage calculator sliders", "Swipeable featured homes"], pages: ["Home", "Listings", "Property", "Mortgage", "Contact"] },
  local: { name: "Local hero", solution: "A conversion-first local-business site: a step-by-step instant quote in the hero, a before/after slider you can drag, a process line that draws as you scroll and a coverage area ticker.", features: ["3-step instant quote form", "Drag before/after slider", "Process timeline that draws on scroll", "Trust badge ticker", "Coverage area list for local SEO"], pages: ["Home", "Services", "Our work", "Areas", "Get a quote"] },
  shop: { name: "Storefront", solution: "A product-led storefront: a hero where switching a variant re-colours the whole page, hotspots that explain the product, a swipeable shelf, a sticky add-to-cart bar and a slide-out cart.", features: ["Variant switcher that re-themes the page", "Product hotspots with details", "Swipeable product shelf", "Sticky add-to-cart bar", "Slide-out cart with totals"], pages: ["Home", "Shop", "Product", "Story", "Cart"] },
  playful: { name: "Playful", solution: "A warm, playful site with morphing blob shapes, bouncy cards, a floating-sticker hero, a weekly schedule with animated tabs and a quick quiz that recommends the right option.", features: ["Morphing blob hero with floating stickers", "Bouncy hover cards", "Animated schedule tabs", "Recommendation quiz", "Wavy section dividers"], pages: ["Home", "Programmes", "Schedule", "Quiz", "Visit"] },
  stay: { name: "Stay", solution: "A hospitality site that sells the feeling: a full-screen slideshow with progress bars, a floating booking bar, rooms that expand on hover, a pinned horizontal experiences reel and a lightbox gallery.", features: ["Full-screen auto slideshow", "Floating date and guest booking bar", "Expanding room panels", "Pinned horizontal experiences", "Lightbox gallery"], pages: ["Home", "Rooms", "Experiences", "Gallery", "Book"] },
};
