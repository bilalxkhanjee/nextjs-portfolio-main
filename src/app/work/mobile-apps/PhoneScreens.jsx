import { img } from "../data/photos";

// Three coded app screens per concept app: home, list, booking/checkout.
export function Phone({ children, className = "" }) {
  return (
    <div className={`relative w-[230px] shrink-0 rounded-[38px] border-[8px] border-[#111] bg-[#111] shadow-2xl sm:w-[260px] ${className}`}>
      <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#111]" />
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[30px]">{children}</div>
    </div>
  );
}

const Status = ({ c }) => (
  <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-semibold" style={{ color: c.ink }}>
    <span>9:41</span><span className="tracking-widest">●●● ▮</span>
  </div>
);

const TabBar = ({ c, active = 0 }) => (
  <div className="absolute inset-x-0 bottom-0 flex justify-around border-t px-4 pb-4 pt-2.5" style={{ background: c.sf, borderColor: `${c.mt}33` }}>
    {["Home", "Browse", "Book", "Me"].map((t, i) => (
      <div key={t} className="flex flex-col items-center gap-1">
        <span className="h-4 w-4 rounded-md" style={{ background: i === active ? c.ac : `${c.mt}55` }} />
        <span className="text-[9px] font-semibold" style={{ color: i === active ? c.ac : c.mt }}>{t}</span>
      </div>
    ))}
  </div>
);

export function HomeScreen({ a }) {
  const { c, home } = a;
  return (
    <div className="absolute inset-0" style={{ background: c.bg, color: c.ink, fontFamily: a.font }}>
      <Status c={c} />
      <div className="px-4 pt-4">
        <p className="text-[11px]" style={{ color: c.mt }}>{home.hello}</p>
        <p className="mt-0.5 text-lg font-bold leading-tight tracking-tight">{home.title}</p>
        <div className="mt-3 overflow-hidden rounded-2xl" style={{ background: c.sf }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img(a.photo, 500)} alt="" className="h-24 w-full object-cover" />
          <div className="flex items-center justify-between p-3">
            <div className="min-w-0"><p className="truncate text-[12px] font-bold">{home.card[0]}</p><p className="truncate text-[10px]" style={{ color: c.mt }}>{home.card[1]}</p></div>
            <span className="shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold" style={{ background: c.ac, color: c.bg === "#0D0F12" || c.bg === "#0B0C12" ? "#111" : "#fff" }}>{home.card[2]}</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {home.tiles.map((t) => (
            <div key={t} className="flex flex-col items-center gap-1 rounded-xl py-2.5" style={{ background: c.sf }}>
              <span className="h-6 w-6 rounded-lg" style={{ background: `${c.ac}26` }} />
              <span className="text-[9px] font-semibold">{t}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[11px] font-bold">{a.list.title}</p>
        <div className="mt-2 grid gap-2">
          {a.list.items.slice(0, 2).map(([t, s, p]) => (
            <div key={t} className="flex items-center justify-between rounded-xl px-3 py-2.5" style={{ background: c.sf }}>
              <div><p className="text-[11px] font-semibold">{t}</p><p className="text-[9px]" style={{ color: c.mt }}>{s}</p></div>
              <span className="text-[11px] font-bold" style={{ color: c.ac }}>{p}</span>
            </div>
          ))}
        </div>
      </div>
      <TabBar c={c} active={0} />
    </div>
  );
}

export function ListScreen({ a }) {
  const { c, list } = a;
  return (
    <div className="absolute inset-0" style={{ background: c.bg, color: c.ink, fontFamily: a.font }}>
      <Status c={c} />
      <div className="px-4 pt-4">
        <p className="text-lg font-bold tracking-tight">{list.title}</p>
        <div className="mt-3 flex items-center gap-2 rounded-xl px-3 py-2.5 text-[11px]" style={{ background: c.sf, color: c.mt }}>⌕ Search</div>
        <div className="mt-3 flex gap-1.5">
          {["All", ...a.home.tiles.slice(0, 2)].map((t, i) => <span key={t} className="rounded-full px-3 py-1 text-[10px] font-semibold" style={i === 0 ? { background: c.ink, color: c.bg } : { background: c.sf }}>{t}</span>)}
        </div>
        <div className="mt-3 grid gap-2">
          {list.items.map(([t, s, p], i) => (
            <div key={t} className="flex items-center gap-3 rounded-2xl p-2.5" style={{ background: c.sf, outline: i === 0 ? `2px solid ${c.ac}` : "none" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(a.photo, 200)} alt="" className="h-11 w-11 rounded-xl object-cover" />
              <div className="min-w-0 flex-1"><p className="truncate text-[11px] font-bold">{t}</p><p className="truncate text-[9px]" style={{ color: c.mt }}>{s}</p></div>
              <span className="text-[11px] font-bold" style={{ color: c.ac }}>{p}</span>
            </div>
          ))}
        </div>
      </div>
      <TabBar c={c} active={1} />
    </div>
  );
}

export function BookScreen({ a }) {
  const { c, book } = a;
  const dark = c.bg === "#0D0F12" || c.bg === "#0B0C12";
  return (
    <div className="absolute inset-0" style={{ background: c.bg, color: c.ink, fontFamily: a.font }}>
      <Status c={c} />
      <div className="px-4 pt-4">
        <p className="text-[11px]" style={{ color: c.mt }}>← Back</p>
        <p className="mt-1 text-lg font-bold tracking-tight">{book.title}</p>
        <div className="mt-3 rounded-2xl p-3" style={{ background: c.sf }}>
          <p className="text-[11px] font-semibold">{book.day}</p>
          <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[9px]" style={{ color: c.mt }}>
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i}>{d}</span>)}
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="grid h-5 place-items-center rounded-full text-[9px] font-semibold" style={i === 10 ? { background: c.ac, color: dark ? "#111" : "#fff" } : { color: c.ink }}>{i + 4}</span>
            ))}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {book.slots.map((s, i) => (
            <span key={s} className="rounded-xl py-2 text-center text-[11px] font-semibold" style={i === book.pick ? { background: c.ac, color: dark ? "#111" : "#fff" } : { background: c.sf }}>{s}</span>
          ))}
        </div>
        <div className="mt-3 rounded-2xl p-3 text-[10px]" style={{ background: c.sf }}>
          <div className="flex justify-between"><span style={{ color: c.mt }}>Selected</span><b>{a.list.items[0][0]}</b></div>
          <div className="mt-1.5 flex justify-between"><span style={{ color: c.mt }}>Time</span><b>{book.slots[book.pick]}</b></div>
        </div>
      </div>
      <div className="absolute inset-x-4 bottom-6 rounded-2xl py-3 text-center text-[12px] font-bold" style={{ background: c.ac, color: dark ? "#111" : "#fff" }}>{book.cta}</div>
    </div>
  );
}
