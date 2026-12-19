"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { site } from "@/content/site";
import { EASE } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

type Intent = "project" | "job" | "other";
type Status = "idle" | "sending" | "sent" | "fallback" | "error";

const intents: { id: Intent; label: string }[] = [
  { id: "project", label: "Project" },
  { id: "job", label: "Job opportunity" },
  { id: "other", label: "Other" },
];

const field =
  "peer w-full border-0 border-b border-line-strong bg-transparent px-0 pt-6 pb-2.5 text-[0.95rem] text-fg placeholder-transparent transition-colors focus:border-ice focus:ring-0 focus:outline-none";
const floatLabel =
  "pointer-events-none absolute top-0 left-0 text-[0.68rem] tracking-[0.14em] text-fg-subtle uppercase transition-all duration-300 peer-placeholder-shown:top-6 peer-placeholder-shown:text-[0.95rem] peer-placeholder-shown:tracking-normal peer-placeholder-shown:normal-case peer-focus:top-0 peer-focus:text-[0.68rem] peer-focus:tracking-[0.14em] peer-focus:uppercase peer-focus:text-ice";

/** Contact form — sends via /api/contact, falls back to a pre-filled email. */
export function ContactPanel() {
  const [intent, setIntent] = useState<Intent>("project");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function openMailClient(d: Record<string, string>) {
    const label = intents.find((i) => i.id === intent)?.label ?? "Message";
    const lines = [d.message, "", `— ${d.name}`, d.company && `Company: ${d.company}`, d.budget && `Budget: ${d.budget}`].filter(Boolean);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${label} — ${d.name}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    data.intent = intent;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (json.fallback) {
        openMailClient(data);
        setStatus("fallback");
        return;
      }
      setError(json.error ?? "Something went wrong. Please email me directly.");
      setStatus("error");
    } catch {
      openMailClient(data);
      setStatus("fallback");
    }
  }

  return (
    <form onSubmit={onSubmit} className="glass relative overflow-hidden rounded-[1.75rem] p-7 sm:p-10" aria-describedby="form-status">
      <div className="pointer-events-none absolute -right-20 -bottom-28 h-64 w-64 rounded-full bg-glow/25 blur-3xl" aria-hidden="true" />

      <fieldset className="relative">
        <legend className="label text-[0.6rem]">I&apos;m reaching out about</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {intents.map((it) => (
            <label key={it.id} className="relative cursor-pointer">
              <input
                type="radio"
                name="intent-choice"
                value={it.id}
                checked={intent === it.id}
                onChange={() => setIntent(it.id)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "block rounded-full border px-4 py-2 text-[0.8rem] transition-all duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-ice",
                  intent === it.id ? "border-ice bg-ice text-night-950" : "border-line-strong text-fg-muted hover:border-ice/50 hover:text-fg",
                )}
              >
                {it.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="relative mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <div className="relative">
          <input id="c-name" name="name" required autoComplete="name" placeholder="Name" className={field} />
          <label htmlFor="c-name" className={floatLabel}>Your name</label>
        </div>
        <div className="relative">
          <input id="c-email" name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
          <label htmlFor="c-email" className={floatLabel}>Email</label>
        </div>
        <div className="relative">
          <input id="c-company" name="company" autoComplete="organization" placeholder="Company" className={field} />
          <label htmlFor="c-company" className={floatLabel}>Company (optional)</label>
        </div>
        <AnimatePresence initial={false} mode="wait">
          {intent === "project" ? (
            <motion.div
              key="budget"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="relative"
            >
              <label htmlFor="c-budget" className="block text-[0.68rem] tracking-[0.14em] text-fg-subtle uppercase">
                Budget
              </label>
              <select id="c-budget" name="budget" defaultValue="" className={cn(field, "appearance-none pt-2")}>
                <option value="" className="bg-night-900">Not sure yet</option>
                <option className="bg-night-900">Under $5k</option>
                <option className="bg-night-900">$5k – $15k</option>
                <option className="bg-night-900">$15k – $40k</option>
                <option className="bg-night-900">$40k+</option>
              </select>
            </motion.div>
          ) : (
            <motion.div key="spacer" className="hidden sm:block" />
          )}
        </AnimatePresence>
        <div className="relative sm:col-span-2">
          <textarea
            id="c-message"
            name="message"
            required
            minLength={10}
            rows={4}
            placeholder="Message"
            className={cn(field, "resize-none")}
            data-lenis-prevent
          />
          <label htmlFor="c-message" className={floatLabel}>
            {intent === "job" ? "About the role" : intent === "project" ? "About your project" : "Your message"}
          </label>
        </div>
        <div className="hidden" aria-hidden="true">
          <label>
            Website <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      <div className="relative mt-9 flex flex-col-reverse items-start justify-between gap-5 sm:flex-row sm:items-center">
        <p id="form-status" role="status" aria-live="polite" className="text-[0.82rem]">
          {status === "sent" && <span className="text-ice">Thank you — your message is on its way.</span>}
          {status === "fallback" && (
            <span className="text-fg-muted">
              Your email app should open with the message ready. If not, write to{" "}
              <a className="text-fg underline" href={`mailto:${site.email}`}>{site.email}</a>.
            </span>
          )}
          {status === "error" && <span className="text-danger">{error}</span>}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex h-12 shrink-0 items-center gap-5 rounded-full bg-ice pr-2 pl-6 text-[0.85rem] font-medium text-night-950 shadow-[0_10px_40px_-12px_rgb(120_170_255/0.7)] transition-colors hover:bg-ice-strong disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
          <span className="grid h-8 w-8 place-items-center rounded-full bg-night-950/10">
            {status === "sending" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
            )}
          </span>
        </button>
      </div>
    </form>
  );
}
