import { img } from "../data/photos";

// Square Instagram-style post, scaled with container units so it works at any size.
export default function SocialPost({ p }) {
  return <div className="w-full" style={{ containerType: "inline-size" }}><PostInner p={p} /></div>;
}

function PostInner({ p }) {
  const t = p.theme;
  const base = { fontFamily: t.bf };
  const head = { fontFamily: t.hf, letterSpacing: t.ls ?? "-0.02em", lineHeight: 1.02, fontWeight: 700, textTransform: t.upper ? "uppercase" : "none" };
  const dark = (hex) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114) < 140; };
  const onAc = t.on;

  if (p.layout === "overlay")
    return (
      <div className="relative aspect-square overflow-hidden" style={base}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img(p.photo, 900)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
        <p className="absolute left-[6cqw] top-[6cqw] text-[4cqw] font-semibold text-white" style={head}>{p.brand}</p>
        <div className="absolute inset-x-[6cqw] bottom-[6cqw] text-white">
          <p className="text-[9cqw]" style={head}>{p.headline}</p>
          <span className="mt-[4cqw] inline-block whitespace-nowrap rounded-full px-[4cqw] py-[2cqw] text-[3.4cqw] font-bold" style={{ background: t.ac, color: onAc }}>{p.cta}</span>
        </div>
      </div>
    );

  if (p.layout === "split")
    return (
      <div className="flex aspect-square flex-col overflow-hidden" style={{ ...base, background: t.bg, color: t.ink }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img(p.photo, 900)} alt="" loading="lazy" className="h-[52%] w-full object-cover" />
        <div className="flex flex-1 flex-col justify-between p-[6cqw]">
          <p className="text-[7.5cqw]" style={head}>{p.headline}</p>
          <div className="flex items-center justify-between gap-[3cqw]">
            <span className="min-w-0 truncate text-[3.6cqw] font-semibold" style={{ color: t.ac }}>{p.brand}</span>
            <span className="shrink-0 whitespace-nowrap rounded-full px-[3.5cqw] py-[1.6cqw] text-[3.2cqw] font-bold" style={{ background: t.ac, color: onAc }}>{p.cta}</span>
          </div>
        </div>
      </div>
    );

  if (p.layout === "tips")
    return (
      <div className="flex aspect-square flex-col justify-between overflow-hidden p-[7cqw]" style={{ ...base, background: t.ac, color: onAc }}>
        <p className="text-[3.6cqw] font-semibold opacity-80">{p.brand}</p>
        <div>
          <p className="text-[8cqw]" style={head}>{p.headline}</p>
          <ol className="mt-[5cqw] grid gap-[2.4cqw]">
            {p.list.map((l, i) => (
              <li key={l} className="flex items-center gap-[3cqw] text-[4.2cqw] font-semibold">
                <span className="grid h-[7cqw] w-[7cqw] shrink-0 place-items-center rounded-full text-[3.4cqw]" style={{ background: onAc, color: t.ac }}>{i + 1}</span>{l}
              </li>
            ))}
          </ol>
        </div>
        <p className="text-[3.2cqw] opacity-80">Save this for later ↗</p>
      </div>
    );

  // spotlight
  return (
    <div className="relative flex aspect-square flex-col overflow-hidden p-[7cqw]" style={{ ...base, background: dark(t.bg) ? t.bg : t.sf === "#FFFFFF" ? t.bg : t.sf, color: t.ink }}>
      <p className="text-[3.6cqw] font-semibold" style={{ color: t.ac }}>{p.brand} · {p.kicker}</p>
      <p className="mt-[4cqw] max-w-[85%] text-[9.5cqw]" style={head}>{p.headline}</p>
      <div className="absolute bottom-[7cqw] right-[7cqw] h-[42cqw] w-[42cqw] overflow-hidden rounded-full ring-[1.5cqw]" style={{ "--tw-ring-color": t.ac }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img(p.photo, 600)} alt="" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="mt-auto">
        <p className="text-[6cqw] font-bold" style={{ color: t.ac, fontFamily: t.hf }}>{p.price}</p>
        <span className="mt-[2cqw] inline-block whitespace-nowrap rounded-full px-[3.5cqw] py-[1.6cqw] text-[3.2cqw] font-bold" style={{ background: t.ac, color: onAc }}>{p.cta}</span>
      </div>
    </div>
  );
}
