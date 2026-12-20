"use client";
import { useState } from "react";
import { Shell, Nav, Img, H, Icon, SectionHead, Testimonials, Faq, BookingForm, Footer, Stars } from "./parts";

/* ───────── PRO: clinics, law, finance, education ───────── */
function Pro({ site }) {
  const v = site.variant || "split";
  return (
    <Shell site={site}>
      <Nav site={site} links={["Services", "About", "FAQ", "Book"]} />
      <section id="top" className="dsec !pt-12 sm:!pt-16">
        {v === "center" ? (
          <div className="dwrap text-center">
            <span className="dpill">{site.hero.eyebrow}</span>
            <H as="h1" site={site} className="mx-auto mt-5 max-w-4xl text-4xl sm:text-6xl lg:text-7xl">{site.hero.title}</H>
            <p className="mx-auto mt-6 max-w-2xl text-lg dmut">{site.hero.text}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#book" className="dbtn">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a>
              <a href="#services" className="dbtn2">Our services</a>
            </div>
            <div className="relative mx-auto mt-12 h-[280px] max-w-5xl overflow-hidden sm:h-[460px]" style={{ borderRadius: "calc(var(--r) * 1.5)" }}>
              <Img id={site.photos[0]} alt={`${site.name} ${site.type}`} />
              <div className="absolute inset-x-4 bottom-4 hidden grid-cols-3 gap-3 sm:grid">
                {site.stats.map(([a, b]) => (
                  <div key={b} className="dcard px-5 py-4 text-left shadow-lg"><p className="dh text-2xl">{a}</p><p className="text-sm dmut">{b}</p></div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="dwrap grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="dpill">{site.hero.eyebrow}</span>
              <H as="h1" site={site} className="mt-5 text-4xl sm:text-6xl">{site.hero.title}</H>
              <p className="mt-6 max-w-xl text-lg dmut">{site.hero.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#book" className="dbtn">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a>
                <a href={`tel:${site.contact.phone}`} className="dbtn2"><Icon n="phone" className="h-4 w-4" /> {site.contact.phone}</a>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t dline pt-6">
                {site.stats.map(([a, b]) => (<div key={b}><p className="dh text-xl sm:text-2xl">{a}</p><p className="text-sm dmut">{b}</p></div>))}
              </div>
            </div>
            <div className="relative">
              {v === "playful" && <div className="absolute -right-2 -top-4 h-32 w-32 rounded-full sm:-right-6 sm:-top-6 sm:h-40 sm:w-40" style={{ background: "var(--alt)" }} />}
              {v === "playful" && <div className="absolute -bottom-6 -left-6 h-28 w-28 rounded-full" style={{ background: "var(--ac)", opacity: 0.85 }} />}
              <div className="relative h-[360px] overflow-hidden sm:h-[540px]" style={{ borderRadius: "calc(var(--r) * 1.6)" }}>
                <Img id={site.photos[0]} alt={`${site.name} ${site.type}`} />
              </div>
              <div className="dcard absolute -bottom-5 left-5 flex items-center gap-3 px-5 py-4 shadow-xl">
                <Stars /><span className="text-sm font-semibold">Loved by local families</span>
              </div>
            </div>
          </div>
        )}
      </section>

      <section id="services" className="dsec dsf">
        <div className="dwrap">
          <SectionHead site={site} eyebrow="What we do" title="Services" text={`Everything ${site.name} offers, with clear prices where we can give them.`} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {site.services.map((s, i) => (
              <div key={s.t} className="flex flex-col rounded-[var(--r)] border dline p-7" style={{ background: "var(--bg)" }}>
                <span className="dh text-sm dac">0{i + 1}</span>
                <h3 className="dh mt-4 text-xl">{s.t}</h3>
                <p className="mt-2 flex-1 dmut">{s.d}</p>
                {s.p && <p className="mt-5 text-sm font-semibold dac">{s.p}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="dsec">
        <div className="dwrap grid items-center gap-12 lg:grid-cols-2">
          <div className="grid h-[420px] grid-cols-2 gap-4">
            <div className="overflow-hidden" style={{ borderRadius: "var(--r)" }}><Img id={site.photos[1]} w={900} alt="" /></div>
            <div className="mt-12 overflow-hidden" style={{ borderRadius: "var(--r)" }}><Img id={site.photos[2]} w={900} alt="" /></div>
          </div>
          <div>
            <SectionHead site={site} eyebrow="About us" title={`Why people choose ${site.name}`} text={site.about} />
            <ol className="mt-8 grid gap-3">
              {site.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4 rounded-[var(--r)] border dline px-5 py-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold" style={{ background: "var(--ac)", color: "var(--on)" }}>{i + 1}</span>
                  <span className="font-medium">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Testimonials site={site} />
      <Faq site={site} />

      <section id="book" className="dsec">
        <div className="dwrap">
          <div className="grid gap-10 rounded-[calc(var(--r)*1.5)] p-6 sm:p-12 lg:grid-cols-[1fr_1.3fr]" style={{ background: "var(--ac)", color: "var(--on)" }}>
            <div>
              <H site={site} className="text-3xl sm:text-5xl">{site.cta}</H>
              <p className="mt-4 opacity-85">Pick a time that suits you and we&apos;ll confirm within the hour.</p>
              <div className="mt-8 grid gap-3 text-sm">
                <span className="flex items-center gap-2"><Icon n="phone" className="h-4 w-4" /> {site.contact.phone}</span>
                <span className="flex items-center gap-2"><Icon n="clock" className="h-4 w-4" /> {site.contact.hours}</span>
                <span className="flex items-center gap-2"><Icon n="pin" className="h-4 w-4" /> {site.city}</span>
              </div>
            </div>
            <div className="rounded-[var(--r)] p-6 sm:p-8" style={{ background: "var(--bg)", color: "var(--ink)" }}>
              <BookingForm site={site} fields={["name", "phone", "service", "date", "note"]} />
            </div>
          </div>
        </div>
      </section>
      <Footer site={site} />
    </Shell>
  );
}

/* ───────── BOLD: gyms, barbers, detailing, coaches ───────── */
function Bold({ site }) {
  return (
    <Shell site={site}>
      <section id="top" className="relative min-h-[100svh] overflow-hidden">
        <Img id={site.photos[0]} w={2000} alt="" className="absolute inset-0 !rounded-none" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, color-mix(in srgb, var(--bg) 55%, transparent) 0%, color-mix(in srgb, var(--bg) 70%, transparent) 50%, var(--bg) 100%)" }} />
        <Nav site={site} links={["Services", "Pricing", "Reviews", "Book"]} transparent />
        <div className="dwrap relative flex min-h-[100svh] flex-col justify-end pb-14 pt-32">
          <p className="dac text-sm font-bold uppercase tracking-[0.2em]">{site.hero.eyebrow}</p>
          <H as="h1" site={site} className="mt-4 max-w-5xl text-5xl sm:text-7xl lg:text-[104px]">{site.hero.title}</H>
          <p className="mt-6 max-w-xl text-lg dmut">{site.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className="dbtn">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a>
            <a href="#pricing" className="dbtn2">See pricing</a>
          </div>
          {site.stats && (
            <div className="mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t dline pt-6">
              {site.stats.map(([a, b]) => (<div key={b}><p className="dh text-3xl dac">{a}</p><p className="text-sm dmut">{b}</p></div>))}
            </div>
          )}
        </div>
      </section>

      <div className="overflow-hidden py-5" style={{ background: "var(--ac)", color: "var(--on)" }}>
        <div className="dmarq flex w-max gap-10 whitespace-nowrap">
          {[...site.services, ...site.services, ...site.services, ...site.services].map((s, i) => (
            <span key={i} className={`dh text-2xl ${site.theme.upper ? "up" : ""}`}>{s.t} <span className="opacity-50">✦</span></span>
          ))}
        </div>
      </div>

      <section id="services" className="dsec">
        <div className="dwrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHead site={site} eyebrow="Services" title="What we do best" />
            <div className="mt-8 h-[320px] overflow-hidden" style={{ borderRadius: "var(--r)" }}><Img id={site.photos[1]} w={1000} alt="" /></div>
          </div>
          <div className="divide-y dline border-y">
            {site.services.map((s) => (
              <div key={s.t} className="flex items-start justify-between gap-6 py-6">
                <div><h3 className={`dh text-2xl ${site.theme.upper ? "up" : ""}`}>{s.t}</h3><p className="mt-1 dmut">{s.d}</p></div>
                {s.p && <span className="dh shrink-0 text-2xl dac">{s.p}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-4">
        <div className="dwrap grid gap-4 sm:grid-cols-3">
          {[site.photos[2], site.photos[3], site.photos[1]].map((p, i) => (
            <div key={i} className="h-64 overflow-hidden" style={{ borderRadius: "var(--r)" }}><Img id={p} w={900} alt="" /></div>
          ))}
        </div>
      </section>

      <section id="pricing" className="dsec">
        <div className="dwrap">
          <SectionHead site={site} eyebrow="Pricing" title="Pick your plan" center />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {site.plans.map((p) => (
              <div key={p.n} className="flex flex-col p-8" style={{ borderRadius: "var(--r)", background: p.hot ? "var(--ac)" : "var(--sf)", color: p.hot ? "var(--on)" : "var(--ink)" }}>
                <div className="flex items-center justify-between"><p className="font-semibold">{p.n}</p>{p.hot && <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: "var(--on)", color: "var(--ac)" }}>Most popular</span>}</div>
                <p className="dh mt-6 text-5xl">{p.p}</p>
                <ul className="mt-6 grid flex-1 gap-3">
                  {p.f.map((f) => <li key={f} className="flex items-center gap-2 text-sm"><Icon n="check" className="h-4 w-4" /> {f}</li>)}
                </ul>
                <a href="#book" className="mt-8 inline-flex justify-center rounded-[var(--r)] px-5 py-3 font-semibold" style={{ background: p.hot ? "var(--on)" : "var(--ac)", color: p.hot ? "var(--ac)" : "var(--on)" }}>Choose {p.n}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials site={site} dark />

      <section id="book" className="dsec">
        <div className="dwrap grid gap-10 lg:grid-cols-2">
          <div>
            <H site={site} className="text-5xl sm:text-7xl">Ready when you are.</H>
            <p className="mt-5 max-w-md text-lg dmut">Grab a slot online. We&apos;ll text you a confirmation straight away.</p>
          </div>
          <div className="dcard p-6 sm:p-8"><BookingForm site={site} fields={["name", "phone", "service", "date"]} /></div>
        </div>
      </section>
      <Footer site={site} dark />
    </Shell>
  );
}

/* ───────── EDITORIAL: salons, spas, hotels, venues ───────── */
function Editorial({ site }) {
  const hw = { fontWeight: 500 };
  return (
    <Shell site={site}>
      <Nav site={site} links={["Services", "Story", "Gallery", "Book"]} />
      <section id="top" className="dsec !pt-14">
        <div className="dwrap text-center">
          <p className="text-sm font-medium uppercase tracking-[0.25em] dmut">{site.hero.eyebrow}</p>
          <h1 className="dh mx-auto mt-6 max-w-4xl text-5xl sm:text-7xl lg:text-8xl" style={hw}>{site.hero.title}</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg dmut">{site.hero.text}</p>
          <a href="#book" className="dbtn mt-8">{site.cta}</a>
        </div>
        <div className="dwrap mt-14 grid h-[320px] grid-cols-[1fr_1.6fr_1fr] items-end gap-3 sm:h-[520px] sm:gap-5">
          <div className="h-[70%] overflow-hidden" style={{ borderRadius: "var(--r)" }}><Img id={site.photos[1]} w={800} alt="" /></div>
          <div className="h-full overflow-hidden" style={{ borderRadius: "var(--r)" }}><Img id={site.photos[0]} w={1400} alt={`${site.name}`} /></div>
          <div className="h-[55%] overflow-hidden" style={{ borderRadius: "var(--r)" }}><Img id={site.photos[2]} w={800} alt="" /></div>
        </div>
      </section>

      <section id="story" className="dsec dsf">
        <div className="dwrap grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <p className="dh text-4xl italic sm:text-6xl" style={hw}>&ldquo;{site.quote}&rdquo;</p>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] dac">Our story</p>
            <p className="mt-4 text-lg leading-relaxed">{site.about}</p>
          </div>
        </div>
      </section>

      <section id="services" className="dsec">
        <div className="dwrap max-w-3xl">
          <h2 className="dh text-center text-4xl sm:text-6xl" style={hw}>The menu</h2>
          <div className="mt-12 grid gap-8">
            {site.services.map((s) => (
              <div key={s.t}>
                <div className="flex items-baseline">
                  <h3 className="dh text-2xl sm:text-3xl" style={hw}>{s.t}</h3>
                  <span className="ddots" />
                  <span className="text-lg font-semibold dac">{s.p}</span>
                </div>
                <p className="mt-1 dmut">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="pb-20">
        <div className="dwrap grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {site.photos.map((p, i) => (
            <div key={i} className={`overflow-hidden ${i % 2 ? "mt-10 h-56 sm:h-80" : "h-56 sm:h-80"}`} style={{ borderRadius: "var(--r)" }}><Img id={p} w={800} alt="" /></div>
          ))}
        </div>
      </section>

      {site.testimonials?.[0] && (
        <section className="dsec dsf">
          <div className="dwrap max-w-3xl text-center">
            <div className="flex justify-center"><Stars /></div>
            <p className="dh mt-6 text-3xl italic sm:text-5xl" style={hw}>&ldquo;{site.testimonials[0].q}&rdquo;</p>
            <p className="mt-6 text-sm dmut">{site.testimonials[0].n} · {site.testimonials[0].r} · sample review</p>
          </div>
        </section>
      )}

      <section id="book" className="dsec">
        <div className="dwrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="dh text-4xl sm:text-6xl" style={hw}>{site.cta}</h2>
            <p className="mt-4 max-w-md text-lg dmut">Tell us what you&apos;d like and when. We&apos;ll confirm by text or email.</p>
            <div className="mt-8 grid gap-3 text-sm">
              <span className="flex items-center gap-2"><Icon n="phone" className="h-4 w-4" /> {site.contact.phone}</span>
              <span className="flex items-center gap-2"><Icon n="clock" className="h-4 w-4" /> {site.contact.hours}</span>
            </div>
          </div>
          <div className="dcard p-6 sm:p-8"><BookingForm site={site} fields={["name", "phone", "service", "date", "note"]} /></div>
        </div>
      </section>
      <Footer site={site} />
    </Shell>
  );
}

/* ───────── RESTAURANT ───────── */
function Restaurant({ site }) {
  const tabs = Object.keys(site.menu);
  const [tab, setTab] = useState(tabs[0]);
  return (
    <Shell site={site}>
      <section id="top" className="relative min-h-[92svh] overflow-hidden text-white">
        <Img id={site.photos[0]} w={2000} alt={`${site.name} food`} className="absolute inset-0 !rounded-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30" />
        <Nav site={site} links={["Menu", "About", "Visit"]} dark transparent />
        <div className="dwrap relative flex min-h-[92svh] flex-col justify-end pb-16 pt-28">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] opacity-80">{site.hero.eyebrow}</p>
          <H as="h1" site={site} className="mt-4 max-w-4xl text-5xl sm:text-7xl lg:text-8xl">{site.hero.title}</H>
          <p className="mt-6 max-w-xl text-lg opacity-85">{site.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className="dbtn">{site.cta}</a>
            <a href="#menu" className="dbtn2">View menu</a>
          </div>
          <div className="mt-10 flex flex-wrap gap-3 text-sm">
            <span className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur"><Icon n="clock" className="h-4 w-4" /> {site.contact.hours}</span>
            <span className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur"><Icon n="pin" className="h-4 w-4" /> {site.city}</span>
          </div>
        </div>
      </section>

      <section id="menu" className="dsec" style={site.variant === "loud" ? { background: "var(--ac)", color: "var(--on)" } : {}}>
        <div className="dwrap max-w-4xl">
          <H site={site} className="text-center text-4xl sm:text-6xl">The menu</H>
          <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist">
            {tabs.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className="rounded-full px-5 py-2.5 text-sm font-semibold transition"
                style={tab === t ? { background: site.variant === "loud" ? "var(--on)" : "var(--ac)", color: site.variant === "loud" ? "var(--ac)" : "var(--on)" } : { border: "1.5px solid color-mix(in srgb, currentColor 30%, transparent)" }}>
                {t}
              </button>
            ))}
          </div>
          <div className="mt-10 grid gap-6">
            {site.menu[tab].map(([n, d, p]) => (
              <div key={n} className="flex items-baseline gap-2">
                <div className="min-w-0"><p className="dh text-xl sm:text-2xl">{n}</p><p className="text-sm opacity-70">{d}</p></div>
                <span className="ddots" />
                <span className="dh text-xl">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="dsec">
        <div className="dwrap grid items-center gap-12 lg:grid-cols-2">
          <div className="h-[420px] overflow-hidden" style={{ borderRadius: "var(--r)" }}><Img id={site.photos[1]} w={1200} alt="" /></div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] dac">Our story</p>
            <H site={site} className="mt-4 text-4xl sm:text-5xl">Made with care, every day.</H>
            <p className="mt-5 text-lg leading-relaxed dmut">{site.story}</p>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="dwrap grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[site.photos[2], site.photos[3], site.photos[1], site.photos[0]].map((p, i) => (
            <div key={i} className="h-48 overflow-hidden sm:h-72" style={{ borderRadius: "var(--r)" }}><Img id={p} w={700} alt="" /></div>
          ))}
        </div>
      </section>

      <section id="visit" className="dsec dsf">
        <div id="book" className="dwrap grid gap-12 lg:grid-cols-2">
          <div>
            <H site={site} className="text-4xl sm:text-6xl">Come hungry.</H>
            <div className="mt-8 grid gap-4 text-lg">
              <span className="flex items-center gap-3"><Icon n="clock" /> {site.contact.hours}</span>
              <span className="flex items-center gap-3"><Icon n="pin" /> {site.city}</span>
              <span className="flex items-center gap-3"><Icon n="phone" /> {site.contact.phone}</span>
            </div>
          </div>
          <div className="rounded-[var(--r)] p-6 sm:p-8" style={{ background: "var(--bg)" }}>
            <BookingForm site={site} title={site.cta} fields={["name", "phone", "date", "time", "guests", "note"]} />
          </div>
        </div>
      </section>
      <Footer site={site} />
    </Shell>
  );
}

/* ───────── LISTINGS: real estate, rentals, travel ───────── */
function Listings({ site }) {
  const types = ["All", ...new Set(site.listings.map((l) => l.type))];
  const [type, setType] = useState("All");
  const [q, setQ] = useState("");
  const shown = site.listings.filter((l) => (type === "All" || l.type === type) && (l.t + l.loc).toLowerCase().includes(q.toLowerCase()));
  return (
    <Shell site={site}>
      <Nav site={site} links={["Listings", "About", "Contact"]} />
      <section id="top" className="px-3 pt-3">
        <div className="relative overflow-hidden" style={{ borderRadius: "calc(var(--r) * 1.6)" }}>
          <Img id={site.photos[0]} w={2000} alt="" className="absolute inset-0 !rounded-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />
          <div className="dwrap relative py-24 text-white sm:py-36">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] opacity-80">{site.hero.eyebrow}</p>
            <H as="h1" site={site} className="mt-4 max-w-3xl text-5xl sm:text-7xl">{site.hero.title}</H>
            <p className="mt-5 max-w-xl text-lg opacity-85">{site.hero.text}</p>
            <div className="mt-8 flex max-w-2xl flex-col gap-2 rounded-[var(--r)] bg-white p-2 text-[#111] shadow-2xl sm:flex-row">
              <label className="flex flex-1 items-center gap-2 px-3"><Icon n="search" className="h-5 w-5 opacity-50" /><span className="sr-only">Search</span>
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or area" className="w-full bg-transparent py-3 text-base outline-none" />
              </label>
              <a href="#listings" className="dbtn">Search</a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="dwrap grid grid-cols-3 gap-6">
          {site.stats.map(([a, b]) => (<div key={b}><p className="dh text-3xl sm:text-4xl">{a}</p><p className="text-sm dmut">{b}</p></div>))}
        </div>
      </section>

      <section id="listings" className="dsec !pt-8">
        <div className="dwrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead site={site} eyebrow="Featured" title="Available now" />
            <div className="flex flex-wrap gap-2">
              {types.map((t) => (
                <button key={t} onClick={() => setType(t)} className="rounded-full px-4 py-2 text-sm font-semibold transition" style={type === t ? { background: "var(--ac)", color: "var(--on)" } : { border: "1px solid color-mix(in srgb, var(--ink) 20%, transparent)" }}>{t}</button>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((l) => (
              <article key={l.t} className="group overflow-hidden dcard border dline">
                <div className="relative h-60 overflow-hidden"><Img id={l.img} w={900} alt={l.t} className="!rounded-none transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#111]">{l.type}</span>
                </div>
                <div className="p-5">
                  <p className="dh text-2xl">{l.price}</p>
                  <h3 className="mt-1 font-semibold">{l.t}</h3>
                  <p className="mt-1 flex items-center gap-1 text-sm dmut"><Icon n="pin" className="h-4 w-4" /> {l.loc}</p>
                  <p className="mt-3 border-t dline pt-3 text-sm dmut">{l.meta}</p>
                  <a href="#contact" className="dbtn mt-4 w-full !py-2.5 text-sm">Enquire</a>
                </div>
              </article>
            ))}
            {shown.length === 0 && <p className="dmut">Nothing matches that search. Try another area.</p>}
          </div>
        </div>
      </section>

      <section id="about" className="dsec dsf">
        <div className="dwrap grid items-center gap-12 lg:grid-cols-2">
          <div className="h-[400px] overflow-hidden" style={{ borderRadius: "var(--r)" }}><Img id={site.photos[1]} w={1200} alt="" /></div>
          <SectionHead site={site} eyebrow={`About ${site.name}`} title="People who know the market" text={site.about} />
        </div>
      </section>

      <section id="contact" className="dsec">
        <div id="book" className="dwrap grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead site={site} eyebrow="Contact" title={site.cta} text="Tell us what you're looking for and we'll send options that fit." />
            <div className="mt-8 grid gap-3 text-sm">
              <span className="flex items-center gap-2"><Icon n="phone" className="h-4 w-4" /> {site.contact.phone}</span>
              <span className="flex items-center gap-2"><Icon n="clock" className="h-4 w-4" /> {site.contact.hours}</span>
            </div>
          </div>
          <div className="dcard border dline p-6 sm:p-8"><BookingForm site={site} fields={["name", "phone", "email", "date", "note"]} /></div>
        </div>
      </section>
      <Footer site={site} />
    </Shell>
  );
}

/* ───────── LOCAL: plumbers, roofers, cleaners, mechanics ───────── */
function Local({ site }) {
  const dark = site.variant === "dark";
  return (
    <Shell site={site}>
      <div className="text-sm font-semibold" style={{ background: "var(--alt)", color: dark ? "#fff" : "var(--ink)" }}>
        <div className="dwrap flex h-10 items-center justify-between gap-4">
          <span className="truncate">{site.contact.hours}</span>
          <a href={`tel:${site.contact.phone}`} className="flex shrink-0 items-center gap-2"><Icon n="phone" className="h-4 w-4" /> {site.contact.phone}</a>
        </div>
      </div>
      <Nav site={site} links={["Services", "Areas", "Reviews", "FAQ"]} />
      <section id="top" className="relative overflow-hidden">
        <Img id={site.photos[0]} w={2000} alt="" className="absolute inset-0 !rounded-none" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(0,0,0,.82), rgba(0,0,0,.55) 55%, rgba(0,0,0,.25))" }} />
        <div className="dwrap relative grid items-center gap-10 py-16 text-white sm:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="inline-flex rounded-full px-3 py-1 text-xs font-bold" style={{ background: "var(--alt)", color: dark ? "#fff" : "var(--ink)" }}>{site.hero.eyebrow}</span>
            <H as="h1" site={site} className="mt-5 text-4xl sm:text-6xl">{site.hero.title}</H>
            <p className="mt-5 max-w-xl text-lg opacity-85">{site.hero.text}</p>
            <ul className="mt-7 grid gap-2 sm:grid-cols-2">
              {site.badges.map((b) => <li key={b} className="flex items-center gap-2 text-sm font-medium"><span className="grid h-5 w-5 place-items-center rounded-full" style={{ background: "var(--ac)" }}><Icon n="check" className="h-3 w-3" /></span>{b}</li>)}
            </ul>
          </div>
          <div id="book" className="rounded-[var(--r)] p-6 text-[var(--ink)] shadow-2xl sm:p-8" style={{ background: "var(--bg)" }}>
            <BookingForm site={site} title={site.cta} fields={["name", "phone", "service", "address"]} button="Send my request" />
          </div>
        </div>
      </section>

      <section id="services" className="dsec">
        <div className="dwrap">
          <SectionHead site={site} eyebrow="Services" title="What we can help with" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {site.services.map((s) => (
              <div key={s.t} className="dcard border dline p-7 transition hover:-translate-y-1 hover:shadow-xl">
                <span className="grid h-12 w-12 place-items-center rounded-[var(--r)]" style={{ background: "color-mix(in srgb, var(--ac) 14%, transparent)", color: "var(--ac)" }}><Icon n="spark" className="h-6 w-6" /></span>
                <h3 className="dh mt-5 text-xl">{s.t}</h3>
                <p className="mt-2 dmut">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dsec" style={{ background: dark ? "var(--ink)" : "var(--sf)", color: dark ? "var(--bg)" : "var(--ink)" }}>
        <div className="dwrap">
          <SectionHead site={site} eyebrow="How it works" title="Simple from start to finish" light={dark} />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {site.steps.map((s, i) => (
              <li key={s} className="rounded-[var(--r)] p-6" style={{ border: "1px solid color-mix(in srgb, currentColor 15%, transparent)" }}>
                <span className="dh text-5xl dac">0{i + 1}</span>
                <p className="mt-4 text-lg font-semibold">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="areas" className="dsec">
        <div className="dwrap grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHead site={site} eyebrow="Areas we serve" title={`Local to ${site.city.split(",")[0]}`} text="Our vans cover these areas every day. Not sure if you're in range? Just ask." />
          <div className="flex flex-wrap gap-3">
            {site.areas.map((a) => <span key={a} className="flex items-center gap-2 rounded-full border dline px-4 py-2 font-medium"><Icon n="pin" className="h-4 w-4 dac" /> {a}</span>)}
          </div>
        </div>
      </section>

      <Testimonials site={site} />
      <Faq site={site} />

      <section className="pb-20">
        <div className="dwrap">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[calc(var(--r)*1.5)] p-8 sm:flex-row sm:items-center sm:p-12" style={{ background: "var(--ac)", color: "var(--on)" }}>
            <H site={site} className="text-3xl sm:text-5xl">Need help today?</H>
            <a href={`tel:${site.contact.phone}`} className="inline-flex items-center gap-2 rounded-[var(--r)] px-6 py-4 text-lg font-bold" style={{ background: "var(--on)", color: "var(--ac)" }}><Icon n="phone" /> {site.contact.phone}</a>
          </div>
        </div>
      </section>
      <Footer site={site} />
    </Shell>
  );
}

/* ───────── SAAS ───────── */
function Dashboard({ site }) {
  const bars = [42, 58, 51, 66, 72, 61, 80, 76, 88, 84, 92, 97];
  return (
    <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-[calc(var(--r)*1.2)] border dline text-left shadow-2xl" style={{ background: "var(--sf)" }}>
      <div className="flex items-center gap-2 border-b dline px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" /><span className="h-3 w-3 rounded-full bg-[#FEBC2E]" /><span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 text-xs dmut">app.{site.slug}.io/dashboard</span>
      </div>
      <div className="grid sm:grid-cols-[180px_1fr]">
        <aside className="hidden border-r dline p-4 text-sm sm:block">
          <p className="dh mb-4">{site.name}</p>
          {["Overview", ...site.features.slice(0, 4).map((f) => f.t)].map((l, i) => (
            <p key={l} className="truncate rounded-lg px-3 py-2" style={i === 0 ? { background: "color-mix(in srgb, var(--ac) 15%, transparent)", color: "var(--ac)", fontWeight: 600 } : { opacity: 0.7 }}>{l}</p>
          ))}
        </aside>
        <div className="p-5">
          <div className="grid grid-cols-3 gap-3">
            {[["This month", "+24%"], ["Active", "1,284"], ["Response", "1.2s"]].map(([a, b]) => (
              <div key={a} className="rounded-xl border dline p-3"><p className="text-xs dmut">{a}</p><p className="dh mt-1 text-lg sm:text-2xl">{b}</p></div>
            ))}
          </div>
          <div className="mt-4 flex h-36 items-end gap-1.5 rounded-xl border dline p-4 sm:h-44">
            {bars.map((h, i) => <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: i === bars.length - 1 ? "var(--ac)" : "color-mix(in srgb, var(--ac) 35%, transparent)" }} />)}
          </div>
          <p className="mt-3 text-[11px] dmut">Illustrative data</p>
        </div>
      </div>
    </div>
  );
}

function Saas({ site }) {
  const [yearly, setYearly] = useState(true);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const glow = site.variant === "dark" || site.variant === "agency";
  return (
    <Shell site={site}>
      <Nav site={site} links={["Features", "Pricing", "FAQ"]} />
      <section id="top" className="relative overflow-hidden dsec !pt-16">
        {glow && <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-30 blur-3xl" style={{ background: "var(--ac)" }} />}
        <div className="dwrap relative text-center">
          <span className="dpill">{site.hero.eyebrow}</span>
          <H as="h1" site={site} className="mx-auto mt-6 max-w-4xl text-4xl sm:text-6xl lg:text-7xl">{site.hero.title}</H>
          <p className="mx-auto mt-6 max-w-2xl text-lg dmut">{site.hero.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#book" className="dbtn">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a>
            <a href="#features" className="dbtn2">See how it works</a>
          </div>
          {site.variant === "agency" ? (
            <div className="mx-auto mt-14 grid h-[300px] max-w-5xl grid-cols-3 gap-3 sm:h-[420px]">
              {site.photos.slice(0, 3).map((p, i) => <div key={i} className={`overflow-hidden ${i === 1 ? "" : "mt-10"}`} style={{ borderRadius: "var(--r)" }}><Img id={p} w={900} alt="" /></div>)}
            </div>
          ) : (
            <Dashboard site={site} />
          )}
        </div>
      </section>

      <section className="border-y dline py-8">
        <div className="dwrap flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-lg font-semibold dmut">
          {site.logos.map((l) => <span key={l} className="dh">{l}</span>)}
        </div>
      </section>

      <section id="features" className="dsec">
        <div className="dwrap">
          <SectionHead site={site} eyebrow="Features" title="Everything you need, nothing you don't" center />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {site.features.map((f) => (
              <div key={f.t} className="dcard border dline p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: "color-mix(in srgb, var(--ac) 15%, transparent)", color: "var(--ac)" }}><Icon n="spark" /></span>
                <h3 className="dh mt-5 text-xl">{f.t}</h3>
                <p className="mt-2 dmut">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="dsec dsf">
        <div className="dwrap">
          <SectionHead site={site} eyebrow="Pricing" title="Simple, honest pricing" center />
          <div className="mt-8 flex justify-center">
            <div className="inline-flex rounded-full border dline p-1" style={{ background: "var(--bg)" }}>
              {["Monthly", "Yearly"].map((l) => (
                <button key={l} onClick={() => setYearly(l === "Yearly")} className="rounded-full px-5 py-2 text-sm font-semibold" style={(l === "Yearly") === yearly ? { background: "var(--ac)", color: "var(--on)" } : {}}>{l}{l === "Yearly" && " · save 20%"}</button>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {site.plans.map((p) => (
              <div key={p.n} className="flex flex-col rounded-[var(--r)] border p-8" style={{ background: "var(--bg)", borderColor: p.hot ? "var(--ac)" : "color-mix(in srgb, var(--ink) 12%, transparent)", boxShadow: p.hot ? "0 20px 60px -20px color-mix(in srgb, var(--ac) 50%, transparent)" : "none" }}>
                <div className="flex items-center justify-between"><p className="font-semibold">{p.n}</p>{p.hot && <span className="dpill">Popular</span>}</div>
                <p className="dh mt-5 text-5xl">{yearly ? p.py : p.p}</p>
                <ul className="mt-6 grid flex-1 gap-3 text-sm">
                  {p.f.map((f) => <li key={f} className="flex items-center gap-2"><Icon n="check" className="h-4 w-4 dac" /> {f}</li>)}
                </ul>
                <a href="#book" className={p.hot ? "dbtn mt-8" : "dbtn2 mt-8"}>Get started</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq site={site} />

      <section id="book" className="pb-20">
        <div className="dwrap">
          <div className="rounded-[calc(var(--r)*1.5)] px-6 py-14 text-center sm:px-12" style={{ background: "var(--ac)", color: "var(--on)" }}>
            <H site={site} className="mx-auto max-w-2xl text-3xl sm:text-5xl">{site.cta} today</H>
            {done ? (
              <p className="mt-6 text-lg font-semibold">Thanks! In a live site, {email || "you"} would now get a welcome email.</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row">
                <label className="sr-only" htmlFor="cta-email">Work email</label>
                <input id="cta-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="dinput flex-1 !border-0" />
                <button className="rounded-[var(--r)] px-6 py-3 font-semibold" style={{ background: "var(--on)", color: "var(--ac)" }}>{site.cta}</button>
              </form>
            )}
          </div>
        </div>
      </section>
      <Footer site={site} />
    </Shell>
  );
}

/* ───────── SHOP ───────── */
function Shop({ site }) {
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState({});
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const [subbed, setSubbed] = useState(false);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = site.products.reduce((s, p) => s + (cart[p.n] || 0) * p.p, 0);
  const add = (n) => { setCart((c) => ({ ...c, [n]: (c[n] || 0) + 1 })); setOpen(true); setChecked(false); };
  const dec = (n) => setCart((c) => { const v = (c[n] || 0) - 1; const nc = { ...c }; if (v <= 0) delete nc[n]; else nc[n] = v; return nc; });
  const shown = site.products.filter((p) => cat === "All" || p.cat === cat);
  return (
    <Shell site={site}>
      <div className="py-2 text-center text-xs font-semibold tracking-wide" style={{ background: "var(--ink)", color: "var(--bg)" }}>{site.contact.phone} · {site.contact.hours}</div>
      <header className="sticky top-0 z-50 border-b dline backdrop-blur" style={{ background: "color-mix(in srgb, var(--bg) 90%, transparent)" }}>
        <div className="dwrap flex h-[68px] items-center justify-between">
          <a href="#top" className="dh text-xl">{site.name}</a>
          <nav className="hidden gap-8 text-sm font-medium md:flex">{site.categories.map((c) => <a key={c} href="#shop" onClick={() => setCat(c)} className="opacity-80 hover:opacity-100">{c}</a>)}</nav>
          <button onClick={() => setOpen(true)} className="relative grid h-11 w-11 place-items-center rounded-full border dline" aria-label={`Open cart, ${count} items`}>
            <Icon n="cart" />
            {count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full px-1 text-[11px] font-bold" style={{ background: "var(--ac)", color: "var(--on)" }}>{count}</span>}
          </button>
        </div>
      </header>

      <section id="top" className="dwrap grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] dac">{site.hero.eyebrow}</p>
          <H as="h1" site={site} className="mt-4 text-5xl sm:text-7xl">{site.hero.title}</H>
          <p className="mt-5 max-w-lg text-lg dmut">{site.hero.text}</p>
          <a href="#shop" className="dbtn mt-8">{site.cta} <Icon n="arrow" className="h-4 w-4" /></a>
        </div>
        <div className="h-[380px] overflow-hidden sm:h-[560px]" style={{ borderRadius: "calc(var(--r) * 1.4)" }}><Img id={site.photos[0]} w={1400} alt={`${site.name} collection`} /></div>
      </section>

      <section id="shop" className="dsec !pt-6">
        <div className="dwrap">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHead site={site} title="Shop" />
            <div className="flex flex-wrap gap-2">
              {["All", ...site.categories].map((c) => (
                <button key={c} onClick={() => setCat(c)} className="rounded-full px-4 py-2 text-sm font-semibold" style={cat === c ? { background: "var(--ink)", color: "var(--bg)" } : { border: "1px solid color-mix(in srgb, var(--ink) 20%, transparent)" }}>{c}</button>
              ))}
            </div>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {shown.map((p) => (
              <article key={p.n} className="group">
                <div className="aspect-[4/5] overflow-hidden" style={{ borderRadius: "var(--r)", background: "var(--sf)" }}><Img id={p.img} w={800} alt={p.n} className="!rounded-none transition duration-500 group-hover:scale-105" /></div>
                <div className="mt-3 flex items-start justify-between gap-3">
                  <div><h3 className="font-semibold">{p.n}</h3><p className="text-sm dmut">{p.cat}</p></div>
                  <p className="font-semibold">${p.p}</p>
                </div>
                <button onClick={() => add(p.n)} className="dbtn2 mt-3 w-full !py-2.5 text-sm">Add to cart</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="dwrap">
          <div className="relative overflow-hidden" style={{ borderRadius: "calc(var(--r) * 1.4)" }}>
            <Img id={site.photos[1]} w={1800} alt="" className="absolute inset-0 !rounded-none" />
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative px-6 py-20 text-center text-white sm:py-28">
              <H site={site} className="mx-auto max-w-2xl text-4xl sm:text-6xl">Join the list. Get 10% off.</H>
              {subbed ? <p className="mt-8 text-lg font-semibold">You&apos;re on the list. (Concept store, no email sent.)</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setSubbed(true); }} className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row">
                <label className="sr-only" htmlFor="news">Email</label>
                <input id="news" type="email" required placeholder="Your email" className="dinput flex-1 !border-0 !bg-white !text-[#111]" />
                <button className="dbtn">Subscribe</button>
              </form>)}
            </div>
          </div>
        </div>
      </section>
      <Footer site={site} />

      {open && (
        <div className="fixed inset-0 z-[70]">
          <button aria-label="Close cart" onClick={() => setOpen(false)} className="absolute inset-0 bg-black/40" />
          <aside className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col p-6 shadow-2xl" style={{ background: "var(--bg)", color: "var(--ink)" }}>
            <div className="flex items-center justify-between"><p className="dh text-2xl">Your cart</p><button onClick={() => setOpen(false)} aria-label="Close cart" className="grid h-10 w-10 place-items-center rounded-full border dline"><Icon n="x" /></button></div>
            <div className="mt-6 flex-1 space-y-4 overflow-y-auto">
              {count === 0 && <p className="dmut">Your cart is empty.</p>}
              {site.products.filter((p) => cart[p.n]).map((p) => (
                <div key={p.n} className="flex items-center gap-3">
                  <div className="h-16 w-14 shrink-0 overflow-hidden" style={{ borderRadius: "calc(var(--r) / 2)" }}><Img id={p.img} w={200} alt="" /></div>
                  <div className="flex-1"><p className="text-sm font-semibold">{p.n}</p><p className="text-sm dmut">${p.p}</p></div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => dec(p.n)} aria-label={`Remove one ${p.n}`} className="grid h-8 w-8 place-items-center rounded-full border dline">−</button>
                    <span className="w-4 text-center text-sm">{cart[p.n]}</span>
                    <button onClick={() => add(p.n)} aria-label={`Add one ${p.n}`} className="grid h-8 w-8 place-items-center rounded-full border dline">+</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t dline pt-5">
              <div className="flex justify-between font-semibold"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
              {checked ? <p className="mt-4 text-sm dmut">This is a concept store, so checkout stops here. In a live build this goes to Shopify or Stripe.</p> : <button disabled={count === 0} onClick={() => setChecked(true)} className="dbtn mt-4 w-full disabled:opacity-50">Checkout</button>}
            </div>
          </aside>
        </div>
      )}
    </Shell>
  );
}

export const templates = { pro: Pro, bold: Bold, editorial: Editorial, restaurant: Restaurant, listings: Listings, local: Local, saas: Saas, shop: Shop };

import { DIRECTION } from "./content";
import { FLAGS } from "./flag";
import Cinema from "./dirs/Cinema";
import EditorialDir from "./dirs/Editorial";
import Kinetic from "./dirs/Kinetic";
import MenuDir from "./dirs/Menu";
import ProductDir from "./dirs/Product";
import EstateDir from "./dirs/Estate";
import LocalDir from "./dirs/Local";
import ShopDir from "./dirs/Shop";
import PlayfulDir from "./dirs/Playful";
import StayDir from "./dirs/Stay";

const directions = { cinema: Cinema, editorial: EditorialDir, kinetic: Kinetic, menu: MenuDir, product: ProductDir, estate: EstateDir, local: LocalDir, shop: ShopDir, playful: PlayfulDir, stay: StayDir };

export function Demo({ site }) {
  const F = FLAGS[site.slug];
  if (F) return <F site={site} />;
  const [dir, v] = DIRECTION[site.slug] || [];
  const D = directions[dir];
  if (D) return <Shell site={site}><D site={site} v={v} /></Shell>;
  const T = templates[site.template];
  return <T site={site} />;
}
