// Client website designs (Figma) with coded live builds where available.
// h = height of the 768-wide... screenshot is 710px wide; h in screenshot pixels.
export const designs = [
  { slug: "optimal-living", name: "Optimal Living", tag: "Care & support services", src: "/work/designs/optimal-living.jpg", h: 3265, live: "/live/optimal-living" },
  { slug: "algosol", name: "ALGOSOL", tag: "AI automation agency", src: "/work/designs/algosol.jpg", h: 5475, live: "/live/algosol" },
  { slug: "enriques-autocare", name: "Enrique’s AutoCare", tag: "Car detailing studio website", src: "/work/designs/enriques-autocare.jpg", h: 2758, live: "/live/enriques-autocare" },
  { slug: "lawrence-billings", name: "Lawrence Billings", tag: "Author website — Hath God Said… book series", src: "/work/designs/lawrence-billings.jpg", h: 2291, live: "/live/lawrence-billings" },
  { slug: "palm-crest", name: "Palm Crest Villas", tag: "55+ condo community website (Condo 8)", src: "/work/designs/palm-crest.jpg", h: 1768, live: "/live/palm-crest" },
  { slug: "crystal-fairbairn", name: "Crystal Fairbairn", tag: "Author & speaker — Surrender book and workshops", src: "/work/designs/crystal-fairbairn.jpg", h: 4195, live: "/live/crystal-fairbairn" },
  { slug: "hollie-benyosef", name: "Hollie Benyosef", tag: "Children’s book author — Schnauzer Tales", src: "/work/designs/hollie-benyosef.jpg", h: 2114, live: "/live/hollie-benyosef" },
  { slug: "coral-haven", name: "Coral Haven", tag: "55+ condo association community website", src: "/work/designs/coral-haven.jpg", h: 1787, live: "/live/coral-haven" },
  { slug: "james-charles", name: "James Charles", tag: "Author & psychologist website — memoir, media & speaking", src: "/work/designs/james-charles.jpg", h: 2877, live: "/live/james-charles" },
  { slug: "charles-reeves", name: "Charles N. Reeves", tag: "Children’s book author website", src: "/work/designs/charles-reeves.jpg", h: 2779, live: "/live/charles-reeves" },
  { slug: "soccer-zone", name: "Africa Soccer Zone", tag: "Football stats, fixtures & news portal", src: "/work/designs/soccer-zone.jpg", h: 2691, live: "/live/soccer-zone" },
  { slug: "richard-simmons", name: "Richard Simmons", tag: "Author website — redemption story, books & podcast", src: "/work/designs/richard-simmons.jpg", h: 2944, live: "/live/richard-simmons" },
  { slug: "lori-rehfeldt", name: "Lori Rehfeldt", tag: "Author website with shop, podcast & press", src: "/work/designs/lori-rehfeldt.jpg", h: 3973, live: "/live/lori-rehfeldt" },
  { slug: "vaultline", name: "Vaultline", tag: "Managed IT & cybersecurity website (CTEKS variant, completed)", src: "/work/designs/vaultline.jpg", h: 3055, live: "/live/vaultline" },
  { slug: "cteks", name: "CTEKS", tag: "Managed IT & cybersecurity website", src: "/work/designs/cteks.jpg", h: 2842, live: "/live/cteks" },
  { slug: "thermal-air", name: "Thermal Air", tag: "HVAC mechanical contractor website", src: "/work/designs/thermal-air.jpg", h: 2002, live: "/live/thermal-air" },
  { slug: "smilecraft", name: "SmileCraft", tag: "Dentures & implants clinic website", src: "/work/designs/smilecraft.jpg", h: 3146, live: "/live/smilecraft" },
  { slug: "eleanor", name: "Eleanor", tag: "Author & devotional book website", src: "/work/designs/eleanor.jpg", h: 2290, live: "/live/eleanor" },
  { slug: "leo-jackson", name: "Leo Jackson", tag: "Author & book website", src: "/work/designs/leo-jackson.jpg", h: 2636, live: "/live/leo-jackson" },
  { slug: "grip-n-rip", name: "Grip-n-Rip", tag: "Softball gear online shop", src: "/work/designs/grip-n-rip.jpg", h: 2075, live: "/live/grip-n-rip" },
  { slug: "event-sahulat", name: "Event Sahulat", tag: "Event & wedding marketplace", src: "/work/designs/event-sahulat.jpg", h: 5091, live: "/live/event-sahulat" },
  { slug: "software-agency", name: "Software Agency", tag: "Software development agency", src: "/work/designs/software-agency.jpg", h: 5395, live: "/live/software-agency" },
  { slug: "magnetic", name: "Magnetic", tag: "Software & AI studio", src: "/work/designs/magnetic.jpg", h: 3384, live: "/live/magnetic" },
  { slug: "inciter-sigma", name: "Inciter Sigma", tag: "Software & AI agency", src: "/work/designs/inciter-sigma.jpg", h: 4083, live: "/live/inciter-sigma" },
];
export const getDesign = (slug) => designs.find((d) => d.slug === slug);
