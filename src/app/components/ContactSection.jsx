"use client";
import { useState } from "react";
import { ArrowUpRightIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { contact } from "../data";

const field =
  "w-full rounded-xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink placeholder-ink/40 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

const ContactSection = () => {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: e.target.email.value,
          subject: e.target.subject.value,
          message: e.target.message.value,
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="p-2 sm:p-3">
      <div className="bolt-panel grain relative overflow-hidden rounded-[28px] px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-24">
        <div className="relative z-10 mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">✦ Contact</p>
            <h2 className="mt-5 text-5xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-6xl lg:text-[80px]">
              Let&apos;s build something{" "}
              <span className="font-serif font-normal normal-case italic tracking-normal">great</span>
            </h2>
            <p className="mt-6 max-w-md text-white/85">
              Have a project, a role or just a question? My inbox is always open and I&apos;ll get
              back to you soon.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand-800 transition hover:bg-brand-50">
                <EnvelopeIcon className="h-4 w-4" /> {contact.email}
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:bg-white/25">
                LinkedIn <ArrowUpRightIcon className="h-4 w-4" />
              </a>
              <a href={contact.behance} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:bg-white/25">
                Behance <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 text-ink shadow-2xl shadow-brand-950/30 sm:p-8">
            {status === "sent" ? (
              <div className="py-16 text-center">
                <p className="text-2xl font-bold">Message sent ✦</p>
                <p className="mt-2 text-ink/60">Thanks for reaching out. I&apos;ll reply soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">Your email</label>
                  <input id="email" name="email" type="email" required placeholder="you@company.com" className={field} />
                </div>
                <div>
                  <label htmlFor="subject" className="mb-2 block text-sm font-medium">Subject</label>
                  <input id="subject" name="subject" type="text" required placeholder="Project enquiry" className={field} />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
                  <textarea id="message" name="message" rows={5} required placeholder="Tell me about your project..." className={field} />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-2 rounded-full bg-bolt px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
                >
                  {status === "sending" ? "Sending..." : "Send message"}
                </button>
                {status === "error" && (
                  <p className="text-sm text-red-600">
                    Something went wrong. Please email me at {contact.email}.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
