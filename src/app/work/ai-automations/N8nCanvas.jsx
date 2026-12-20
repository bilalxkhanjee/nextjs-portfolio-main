"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { KINDS, GX, GY, outputsOf } from "../data/n8nkit";
import { BRAND } from "../data/brandIcons";

// Core node glyphs (24×24, stroked).
const GLYPH = {
  webhook: "M9 17a4 4 0 1 1-3.5-6M15 7a4 4 0 1 1 3 6.8M12 9l-3.5 7h7M15 7l-3 2M6 17h3",
  form: "M6 3h9l4 4v14H6zM9 10h7M9 14h7M9 18h4",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  chat: "M4 5h16v11H9l-5 4z",
  alert: "M12 3 2 20h20zM12 10v4M12 17v.5",
  pencil: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
  code: "m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  split: "M4 12h6l4-6h6M14 18l-4-6M20 18h-6M17 3l3 3-3 3M17 15l3 3-3 3",
  switch: "M4 12h4M8 12l4-7h8M8 12h12M8 12l4 7h8",
  merge: "M4 6h5l5 6h6M4 18h5l5-6M17 9l3 3-3 3",
  pause: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 9v6M14 9v6",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  loop: "M17 3l3 3-3 3M20 6H8a4 4 0 0 0-4 4v1M7 21l-3-3 3-3M4 18h12a4 4 0 0 0 4-4v-1",
  filter: "M4 5h16l-6 8v6l-4 2v-8z",
  stack: "M12 3 3 8l9 5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5",
  fork: "M12 3v6M12 9l-6 6v6M12 9l6 6v6M12 9v12",
  dedupe: "M8 8h11v11H8zM5 16V5h11",
  calendar: "M4 6h16v15H4zM4 10h16M9 3v5M15 3v5",
  reply: "M10 8 4 13l6 5M4 13h10a6 6 0 0 1 6 6",
  subflow: "M4 4h7v7H4zM13 13h7v7h-7zM7.5 11v4.5H13",
  html: "M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12",
  file: "M6 3h9l4 4v14H6zM14 3v5h5",
  arrow: "M4 12h15M14 7l5 5-5 5",
  robot: "M6 9h12v10H6zM12 4v5M9 13v1M15 13v1M9 17h6M3 13v2M21 13v2",
  chain: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  scan: "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 10h8M8 14h5",
  tag: "M3 12V4h8l10 10-8 8zM7.5 8a.5.5 0 1 0 0 .01",
  smile: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5v.5M15 9.5v.5",
  memory: "M5 6h14v12H5zM9 6v12M15 6v12M5 12h14M2 9h3M2 15h3M19 9h3M19 15h3",
  braces: "M8 4c-2 0-2 2-2 4s-1 4-3 4c2 0 3 2 3 4s0 4 2 4M16 4c2 0 2 2 2 4s1 4 3 4c-2 0-3 2-3 4s0 4-2 4",
  books: "M4 4h5v16H4zM9 4h5v16H9zM15 5l4-1 3 15-4 1z",
  vector: "M12 3 4 7.5v9L12 21l8-4.5v-9zM12 12l8-4.5M12 12v9M12 12 4 7.5",
  search: "M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM16 16l5 5",
  calc: "M5 3h14v18H5zM8 7h8M8 12h2M14 12h2M8 16h2M14 16h2",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z",
};

const NOTE = { 1: ["#FFF5D6", "#F7D36B"], 3: ["#FDE7E5", "#F3A39A"], 4: ["#E7F6EC", "#8FD0A4"], 5: ["#E6F1FD", "#8DB8EE"], 6: ["#EFE9FD", "#B8A3F2"], 7: ["#F3F3F4", "#D6D6DA"] };
const SUBLABEL = { ai_languageModel: "Chat Model", ai_memory: "Memory", ai_tool: "Tool", ai_outputParser: "Output Parser", ai_vectorStore: "Vector Store", ai_embedding: "Embedding" };

function Icon({ kind, size = 40 }) {
  const d = KINDS[kind];
  if (d.icon.startsWith("si:")) {
    const b = BRAND[d.icon.slice(3)];
    if (!b) return null;
    const fill = ["#FFFFFF", "#000000"].includes(b.c.toUpperCase()) ? "#111" : b.c;
    return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><path d={b.p} fill={fill} /></svg>;
  }
  const g = GLYPH[d.icon.slice(5)];
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={d.c || "#555"} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={g} /></svg>;
}

// Geometry ------------------------------------------------------------
const SIZE = (k) => {
  const d = KINDS[k];
  if (d.subnode) return { w: 76, h: 76, round: true };
  if (d.agent) return { w: 250, h: 96 };
  return { w: 96, h: 96 };
};

function layout(w) {
  const pos = {};
  for (const n of w.nodes) {
    const s = SIZE(n.k);
    pos[n.n] = { ...s, x: n.x * GX - s.w / 2, y: n.y * GY - s.h / 2, cx: n.x * GX, cy: n.y * GY, node: n };
  }
  // sub-node ports on each parent's bottom edge, grouped by connection type
  const parentPorts = {};
  for (const [sub, parent] of w.subs) {
    const type = KINDS[pos[sub].node.k].subnode;
    (parentPorts[parent] ||= []);
    if (!parentPorts[parent].includes(type)) parentPorts[parent].push(type);
  }
  const order = ["ai_languageModel", "ai_memory", "ai_tool", "ai_outputParser", "ai_vectorStore", "ai_embedding"];
  for (const p in parentPorts) parentPorts[p].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const grow = (x1, y1, x2, y2) => { minX = Math.min(minX, x1); minY = Math.min(minY, y1); maxX = Math.max(maxX, x2); maxY = Math.max(maxY, y2); };
  Object.values(pos).forEach((p) => grow(p.x - 30, p.y - 10, p.x + p.w + 30, p.y + p.h + 60));
  (w.notes || []).forEach((s) => grow(s.x * GX, s.y * GY, s.x * GX + s.w * GX, s.y * GY + s.h * GY));
  const pad = w.notes?.length ? 60 : 24;
  return { pos, parentPorts, box: { x: minX - pad, y: minY - pad, w: maxX - minX + pad * 2, h: maxY - minY + pad * 2 } };
}

function outPort(p, i, count) {
  const step = p.h / (count + 1);
  return [p.x + p.w, p.y + step * (i + 1)];
}
function inPort(p, i, count) {
  const step = p.h / (count + 1);
  return [p.x, p.y + step * (i + 1)];
}
function edgePath([sx, sy], [tx, ty]) {
  if (tx > sx + 30) {
    const dx = Math.max(50, (tx - sx) / 2);
    return `M${sx},${sy} C${sx + dx},${sy} ${tx - dx},${ty} ${tx},${ty}`;
  }
  // backwards edge (loops): go out right, under both nodes, and back in from the left
  const low = Math.max(sy, ty) + 120;
  const r = 24;
  return `M${sx},${sy} h${r} q${r},0 ${r},${r} V${low - r} q0,${r} ${-r},${r} H${tx - 2 * r} q${-r},0 ${-r},${-r} V${ty + r} q0,${-r} ${r},${-r} H${tx}`;
}

// Execution order for the run animation (BFS from triggers over main links, then sub-nodes with their parent).
function runOrder(w) {
  const adj = {};
  w.links.forEach(([a, b]) => (adj[a] ||= []).push(b));
  const triggers = w.nodes.filter((n) => KINDS[n.k].trigger && n.k !== "errorTrigger").map((n) => n.n);
  const seen = new Set(triggers); const order = [...triggers]; const q = [...triggers];
  while (q.length) { const a = q.shift(); for (const b of adj[a] || []) if (!seen.has(b)) { seen.add(b); order.push(b); q.push(b); } }
  return order;
}

// Component -------------------------------------------------------------
export default function N8nCanvas({ w, mode = "full", autoplay = true }) {
  const { pos, parentPorts, box } = useMemo(() => layout(w), [w]);
  const order = useMemo(() => runOrder(w), [w]);
  const subsOf = useMemo(() => { const m = {}; w.subs.forEach(([s, p]) => (m[p] ||= []).push(s)); return m; }, [w]);
  const wrap = useRef(null);
  const [view, setView] = useState({ k: 0.5, x: 0, y: 0 });
  const [state, setState] = useState(() => (mode === "thumb" ? "done" : "idle")); // idle | running | done
  const [step, setStep] = useState(mode === "thumb" ? 999 : -1);
  const drag = useRef(null);

  const fit = useCallback((all) => {
    const el = wrap.current; if (!el) return;
    const W = el.clientWidth, H = el.clientHeight;
    const k = Math.min(W / box.w, H / box.h) * (mode === "thumb" ? 1 : 0.94);
    const minK = mode === "thumb" || all === true ? 0 : W >= 900 ? 0.62 : 0.46;
    if (k >= minK) setView({ k, x: (W - box.w * k) / 2 - box.x * k, y: (H - box.h * k) / 2 - box.y * k });
    // too big to read when fitted: open at the trigger end, readable, and let people drag along
    else setView({ k: minK, x: 24 - (box.x + 40) * minK, y: H * 0.46 });
  }, [box, mode]);

  useEffect(() => {
    fit();
    const ro = new ResizeObserver(() => fit());
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [fit]);

  const run = useCallback(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { setStep(999); setState("done"); return; }
    setState("running"); setStep(-1);
    let i = -1;
    const tick = () => { i += 1; setStep(i); if (i < order.length) timer.current = setTimeout(tick, 260); else setState("done"); };
    timer.current = setTimeout(tick, 200);
  }, [order]);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  // start the run when the canvas scrolls into view
  useEffect(() => {
    if (mode === "thumb" || !autoplay || !wrap.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, [mode, autoplay, run]);

  const doneSet = useMemo(() => {
    const s = new Set(order.slice(0, Math.max(0, step)));
    if (step >= order.length) w.nodes.forEach((n) => s.add(n.n));
    // sub-nodes light up with their parent
    for (const p of [...s]) (subsOf[p] || []).forEach((c) => { s.add(c); (subsOf[c] || []).forEach((g) => { s.add(g); (subsOf[g] || []).forEach((h) => s.add(h)); }); });
    return s;
  }, [order, step, w.nodes, subsOf]);
  const runningNode = state === "running" ? order[step] : null;

  // pan & zoom (full mode)
  const onWheel = (e) => {
    if (mode === "thumb" || !(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    zoomAt(e.deltaY < 0 ? 1.12 : 1 / 1.12, e.clientX, e.clientY);
  };
  const zoomAt = (f, cx, cy) => setView((v) => {
    const r = wrap.current.getBoundingClientRect();
    const px = (cx ?? r.left + r.width / 2) - r.left, py = (cy ?? r.top + r.height / 2) - r.top;
    const k = Math.min(2, Math.max(0.15, v.k * f));
    return { k, x: px - ((px - v.x) * k) / v.k, y: py - ((py - v.y) * k) / v.k };
  });
  const onDown = (e) => { if (mode === "thumb") return; drag.current = { x: e.clientX, y: e.clientY, v: view }; e.currentTarget.setPointerCapture?.(e.pointerId); };
  const onMove = (e) => { const d = drag.current; if (!d) return; setView({ ...d.v, x: d.v.x + e.clientX - d.x, y: d.v.y + e.clientY - d.y }); };
  const onUp = () => { drag.current = null; };

  const edges = [];
  for (const [a, b, out = 0, inp = 0] of w.links) {
    const pa = pos[a], pb = pos[b];
    const outs = outputsOf(pa.node);
    const ins = KINDS[pb.node.k].inputs || 1;
    const s = outPort(pa, out, Math.max(1, outs.length));
    const t = inPort(pb, inp, ins);
    const lit = doneSet.has(a) && doneSet.has(b);
    edges.push({ key: `${a}>${b}>${out}>${inp}`, d: edgePath(s, t), lit, mid: [(s[0] + t[0]) / 2, (s[1] + t[1]) / 2 - 10], back: t[0] <= s[0] + 30 });
  }
  const subEdges = [];
  for (const [sub, parent] of w.subs) {
    const ps = pos[sub], pp = pos[parent];
    const type = KINDS[ps.node.k].subnode;
    const ports = parentPorts[parent];
    const i = ports.indexOf(type);
    const px = pp.x + (pp.w / (ports.length + 1)) * (i + 1), py = pp.y + pp.h;
    const sx = ps.x + ps.w / 2, sy = ps.y;
    const dy = Math.max(30, (sy - py) / 2);
    subEdges.push({ key: `${sub}>${parent}`, d: `M${sx},${sy} C${sx},${sy - dy} ${px},${py + dy} ${px},${py}`, lit: doneSet.has(sub) });
  }

  const thumb = mode === "thumb";
  return (
    <div
      ref={wrap}
      className={`n8n-canvas relative h-full w-full select-none overflow-hidden ${thumb ? "" : "cursor-grab active:cursor-grabbing"}`}
      style={{ backgroundColor: "#F7F7F8", backgroundImage: "radial-gradient(#D7D7DC 1px, transparent 1px)", backgroundSize: `${Math.max(14, 22 * view.k)}px ${Math.max(14, 22 * view.k)}px`, backgroundPosition: `${view.x}px ${view.y}px`, touchAction: thumb ? "auto" : "none" }}
      onWheel={onWheel} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp}
      aria-label={`n8n workflow canvas: ${w.title}`} role="img"
    >
      <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})`, width: 1, height: 1 }}>
        {/* sticky notes */}
        {(w.notes || []).map((s, i) => {
          const [bg, bd] = NOTE[s.color] || NOTE[7];
          const [head, ...body] = s.text.split("\n");
          return (
            <div key={i} className="absolute rounded-[6px] border p-4 text-[#333]" style={{ left: s.x * GX, top: s.y * GY, width: s.w * GX, height: s.h * GY, background: bg, borderColor: bd }}>
              <p className="text-[19px] font-bold leading-tight">{head.replace(/^#+\s*/, "")}</p>
              {body.length > 0 && <p className="mt-1.5 text-[14px] leading-snug text-[#555]">{body.join(" ")}</p>}
            </div>
          );
        })}
        {/* edges */}
        <svg className="absolute overflow-visible" style={{ left: 0, top: 0, width: 1, height: 1 }} aria-hidden="true">
          <defs>
            <marker id={`arr-${w.slug}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#B4B4BC" /></marker>
            <marker id={`arrg-${w.slug}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#29A568" /></marker>
          </defs>
          {subEdges.map((e) => <path key={e.key} d={e.d} fill="none" stroke={e.lit ? "#29A568" : "#B4B4BC"} strokeWidth="2" strokeDasharray="6 5" />)}
          {edges.map((e) => (
            <g key={e.key}>
              <path d={e.d} fill="none" stroke={e.lit ? "#29A568" : "#B4B4BC"} strokeWidth="2.2" markerEnd={`url(#${e.lit ? "arrg" : "arr"}-${w.slug})`} style={{ transition: "stroke .25s" }} />
              {e.lit && !thumb && !e.back && <text x={e.mid[0]} y={e.mid[1]} textAnchor="middle" fontSize="12" fill="#29A568" fontWeight="600">1 item</text>}
            </g>
          ))}
        </svg>
        {/* nodes */}
        {Object.values(pos).map((p) => {
          const d = KINDS[p.node.k];
          const done = doneSet.has(p.node.n), running = runningNode === p.node.n;
          const outs = outputsOf(p.node);
          const ports = parentPorts[p.node.n] || [];
          const radius = d.subnode ? "50%" : d.trigger ? "40px 8px 8px 40px" : "8px";
          return (
            <div key={p.node.n} className="absolute" style={{ left: p.x, top: p.y, width: p.w }}>
              <div className="relative flex items-center justify-center bg-white" style={{ width: p.w, height: p.h, borderRadius: radius, border: `2px solid ${running ? "#FF6D5A" : done ? "#29A568" : "#C9C9D1"}`, boxShadow: running ? "0 0 0 6px rgba(255,109,90,.18)" : "0 1px 2px rgba(0,0,0,.06)", transition: "border-color .25s, box-shadow .25s" }}>
                {d.agent ? (
                  <div className="flex items-center gap-3 px-4">
                    <Icon kind={p.node.k} size={34} />
                    <span className="text-[15px] font-semibold leading-tight text-[#333]">{p.node.n}</span>
                  </div>
                ) : (
                  <Icon kind={p.node.k} size={d.subnode ? 32 : 44} />
                )}
                {d.trigger && <span className="absolute -left-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-[#FF6D5A] text-[11px] text-white" aria-hidden="true">⚡</span>}
                {done && !d.subnode && <span className="absolute -bottom-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-[#29A568] text-[13px] font-bold text-white" aria-hidden="true">✓</span>}
                {running && <span className="absolute -bottom-2 -right-2 h-6 w-6 animate-spin rounded-full border-[3px] border-[#FF6D5A] border-t-transparent" aria-hidden="true" />}
                {/* input / output handles */}
                {!d.trigger && !d.subnode && Array.from({ length: d.inputs || 1 }).map((_, i) => <span key={i} className="absolute -left-[5px] h-2.5 w-2 rounded-sm bg-[#9E9EA8]" style={{ top: (p.h / ((d.inputs || 1) + 1)) * (i + 1) - 5 }} />)}
                {!d.subnode && outs.map((label, i) => (
                  <span key={i} className="absolute -right-[6px] h-3 w-3 rounded-full border-2 border-white bg-[#9E9EA8]" style={{ top: (p.h / (outs.length + 1)) * (i + 1) - 6 }}>
                    {label && !thumb && <span className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap text-[11px] font-medium text-[#8A8A94]">{label}</span>}
                  </span>
                ))}
                {ports.map((t, i) => (
                  <span key={t} className="absolute bottom-[-6px] h-3 w-3 rotate-45 border-2 border-white bg-[#9E9EA8]" style={{ left: (p.w / (ports.length + 1)) * (i + 1) - 6 }}>
                    {!thumb && <span className="absolute left-1/2 top-3 -translate-x-1/2 -rotate-45 whitespace-nowrap text-[10px] font-medium text-[#8A8A94]">{SUBLABEL[t]}{t === "ai_languageModel" ? "*" : ""}</span>}
                  </span>
                ))}
              </div>
              {!d.agent && (
                <div className="mx-auto mt-2 text-center" style={{ width: Math.max(p.w + 70, 170), marginLeft: -(Math.max(p.w + 70, 170) - p.w) / 2 }}>
                  <p className="text-[14px] font-semibold leading-tight text-[#333]">{p.node.n}</p>
                  {!thumb && <p className="mt-0.5 truncate text-[11px] text-[#9A9AA3]">{d.sub(p.node.p || {})}</p>}
                </div>
              )}
              {d.agent && !thumb && <p className="mt-1 text-center text-[11px] text-[#9A9AA3]">{d.sub(p.node.p || {})}</p>}
            </div>
          );
        })}
      </div>

      {!thumb && (
        <>
          <div className="absolute bottom-4 left-4 flex gap-1.5" onPointerDown={(e) => e.stopPropagation()}>
            {[["Zoom to fit", "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5", () => fit(true)], ["Zoom in", "M12 5v14M5 12h14", () => zoomAt(1.25)], ["Zoom out", "M5 12h14", () => zoomAt(0.8)]].map(([label, d, fn]) => (
              <button key={label} type="button" onClick={fn} aria-label={label} title={label} className="grid h-9 w-9 place-items-center rounded-md border border-[#D6D6DA] bg-white text-[#555] shadow-sm hover:text-[#FF6D5A]">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={d} /></svg>
              </button>
            ))}
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2" onPointerDown={(e) => e.stopPropagation()}>
            <button type="button" onClick={run} disabled={state === "running"} className="flex items-center gap-2 rounded-md bg-[#FF6D5A] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#f2553f] disabled:opacity-70">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /></svg>
              {state === "running" ? "Executing workflow…" : "Test workflow"}
            </button>
          </div>
          {state === "done" && (
            <p className="absolute bottom-[18px] right-4 hidden rounded-md bg-white/90 px-3 py-1.5 text-xs font-medium text-[#29A568] shadow-sm sm:block">✓ Workflow executed successfully</p>
          )}
        </>
      )}
    </div>
  );
}
