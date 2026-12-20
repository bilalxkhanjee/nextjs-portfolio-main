import { NODES } from "../data/n8n";

const short = (app) => app.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

function Node({ n, small = false }) {
  const d = NODES[n.kind];
  return (
    <div className={`flex shrink-0 flex-col items-center text-center ${small ? "w-24" : "w-32 sm:w-36"}`}>
      <div className={`relative grid place-items-center rounded-2xl border border-white/15 font-extrabold text-white shadow-lg ${small ? "h-12 w-12 text-sm" : "h-16 w-16 text-base"}`} style={{ background: d.color }}>
        {short(d.app)}
        {d.trigger && <span className="absolute -left-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-[#FF6D5A] text-[10px]" title="Trigger">⚡</span>}
      </div>
      <p className={`mt-2 font-semibold leading-tight ${small ? "text-[11px]" : "text-xs sm:text-sm"}`}>{n.label}</p>
      <p className="mt-0.5 text-[11px] text-white/50">{d.app}</p>
    </div>
  );
}

const Arrow = () => (
  <div className="mt-6 flex w-8 shrink-0 items-center sm:mt-7 sm:w-10" aria-hidden="true">
    <div className="h-0.5 flex-1 bg-white/30" />
    <div className="h-0 w-0 border-y-[5px] border-l-[7px] border-y-transparent border-l-white/30" />
  </div>
);

// Visual of the n8n workflow: main path, then an optional Yes/No branch.
export default function FlowDiagram({ flow }) {
  return (
    <div className="overflow-x-auto rounded-[24px] bg-[#1B1D24] p-6 text-white sm:p-10" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.08) 1px, transparent 1px)", backgroundSize: "18px 18px" }}>
      <div className="flex w-max items-start">
        {flow.main.map((n, i) => (
          <div key={i} className="flex items-start">
            {i > 0 && <Arrow />}
            <Node n={n} />
          </div>
        ))}
        {flow.cond && (
          <div className="flex items-start">
            <Arrow />
            <div className="flex w-32 shrink-0 flex-col items-center text-center sm:w-36">
              <div className="grid h-16 w-16 rotate-45 place-items-center rounded-xl bg-[#F59E0B] shadow-lg"><span className="-rotate-45 text-lg font-extrabold">?</span></div>
              <p className="mt-2 text-xs font-semibold sm:text-sm">{flow.cond}</p>
              <p className="mt-0.5 text-[11px] text-white/50">If</p>
            </div>
            <div className="ml-2 grid gap-6">
              {[["Yes", flow.branch.yes, "#22C55E"], ["No", flow.branch.no, "#EF4444"]].map(([label, nodes, c]) => (
                <div key={label} className="flex items-start">
                  <span className="mt-4 rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ background: c }}>{label}</span>
                  {nodes.map((n, i) => (
                    <div key={i} className="flex items-start"><Arrow /><Node n={n} small /></div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function MiniFlow({ flow }) {
  const all = [...flow.main, ...(flow.cond ? [{ kind: "if", label: flow.cond }] : []), ...flow.branch.yes];
  return (
    <div className="flex flex-wrap items-center gap-1">
      {all.map((n, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <span className="text-ink/30">→</span>}
          <span className="grid h-7 w-7 place-items-center rounded-lg text-[10px] font-extrabold text-white" style={{ background: NODES[n.kind].color }} title={NODES[n.kind].app}>
            {short(NODES[n.kind].app)}
          </span>
        </span>
      ))}
    </div>
  );
}
