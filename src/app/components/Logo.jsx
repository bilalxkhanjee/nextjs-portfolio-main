// "bilal." in Instrument Serif italic, with a lightning bolt in place of the i's dot.
// tone="dark": ink text with the green gradient bolt (for light backgrounds)
// tone="light": white text and bolt (for the green gradient / dark backgrounds)

const BOLT = "M14 1 4 14h7l-2 9 11-14h-7l1-8z";

const Logo = ({ tone = "dark", className = "", title = "Bilal" }) => {
  const light = tone === "light";
  const gid = `logo-bolt-${tone}`;

  return (
    <span
      role="img"
      aria-label={title}
      className={`inline-flex items-baseline font-serif italic leading-none tracking-[-0.01em] ${
        light ? "text-white" : "text-ink"
      } ${className}`}
    >
      <span aria-hidden="true">b</span>
      <span aria-hidden="true" className="relative inline-block">
        ı
        <svg
          viewBox="0 0 24 24"
          className="absolute"
          style={{ width: "0.36em", height: "0.36em", left: "0.12em", top: "-0.17em" }}
        >
          {!light && (
            <defs>
              <linearGradient id={gid} x1="1" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#85BCB7" />
                <stop offset="0.45" stopColor="#00807B" />
                <stop offset="1" stopColor="#024C4B" />
              </linearGradient>
            </defs>
          )}
          <path d={BOLT} fill={light ? "#FFFFFF" : `url(#${gid})`} />
        </svg>
      </span>
      <span aria-hidden="true">lal</span>
      <span
        aria-hidden="true"
        className="ml-[0.04em] inline-block rounded-full"
        style={{
          width: "0.16em",
          height: "0.16em",
          background: light ? "#FFFFFF" : "linear-gradient(135deg,#85BCB7,#00807B 60%,#024C4B)",
        }}
      />
    </span>
  );
};

export default Logo;
