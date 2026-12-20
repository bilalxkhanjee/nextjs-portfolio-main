"use client";
import { useState } from "react";
import { ClipboardDocumentIcon, ArrowDownTrayIcon, CheckIcon } from "@heroicons/react/24/outline";

export default function JsonPanel({ json, slug }) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(json); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { setCopied(false); }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url; a.download = `${slug}.n8n.json`; a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="overflow-hidden rounded-[24px] bg-[#0F1115] text-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <p className="font-mono text-sm text-white/70">{slug}.n8n.json</p>
        <div className="flex gap-2">
          <button onClick={copy} className="flex items-center gap-2 rounded-full bg-bolt px-4 py-2 text-sm font-semibold">
            {copied ? <CheckIcon className="h-4 w-4" /> : <ClipboardDocumentIcon className="h-4 w-4" />}{copied ? "Copied" : "Copy JSON"}
          </button>
          <button onClick={download} className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/10">
            <ArrowDownTrayIcon className="h-4 w-4" /> Download
          </button>
        </div>
      </div>
      <pre className={`overflow-auto p-5 text-xs leading-relaxed text-[#B7F4E3] ${open ? "max-h-[640px]" : "max-h-56"}`}><code>{json}</code></pre>
      <button onClick={() => setOpen(!open)} className="w-full border-t border-white/10 py-3 text-sm font-semibold text-white/70 hover:text-white">{open ? "Show less" : "Show full JSON"}</button>
    </div>
  );
}
