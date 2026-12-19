"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, FileDown } from "lucide-react";
import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Reveal, RevealLines } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/primitives";
import { ContactPanel } from "./ContactPanel";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  const row =
    "group flex items-center justify-between gap-4 border-b border-line py-4 text-[0.9rem] text-fg transition-colors hover:border-ice/50";

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[40rem] bg-[radial-gradient(60%_60%_at_50%_100%,rgb(45_108_255/0.22),transparent)]"
        aria-hidden="true"
      />
      <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel index="05">Let&apos;s work together</SectionLabel>
          </Reveal>
          <h2 className="mt-7 font-display text-[3.3rem] leading-[0.95] tracking-[-0.03em] text-fg sm:text-[4.6rem] lg:text-[4.1rem] xl:text-[4.6rem]">
            <RevealLines lines={["Have an idea?", "Let’s build it."]} lineClassName={(i) => (i === 1 ? "text-ice-gradient" : undefined)} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-fg-muted">
              Hiring for your team or need software built? Send a few lines — every message gets a personal reply.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 border-t border-line">
              <div className={row}>
                <a href={`mailto:${site.email}`} className="truncate transition-colors hover:text-ice">
                  {site.email}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  aria-label="Copy email address"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-strong text-fg-muted transition hover:text-fg"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-ice" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
                <span className="sr-only" aria-live="polite">{copied ? "Email copied" : ""}</span>
              </div>
              <a href={site.phone.href} className={row}>
                {site.phone.display}
                <ArrowUpRight className="h-4 w-4 text-fg-subtle transition-colors group-hover:text-ice" />
              </a>
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={row}>
                <span className="flex items-center gap-3">
                  <LinkedInIcon className="h-4 w-4 text-fg-muted" /> LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4 text-fg-subtle transition-colors group-hover:text-ice" />
              </a>
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className={row}>
                <span className="flex items-center gap-3">
                  <GitHubIcon className="h-4 w-4 text-fg-muted" /> GitHub
                </span>
                <ArrowUpRight className="h-4 w-4 text-fg-subtle transition-colors group-hover:text-ice" />
              </a>
              <a href={site.resume.href} download={site.resume.fileName} className={row}>
                <span className="flex items-center gap-3">
                  <FileDown className="h-4 w-4 text-fg-muted" /> Download résumé (PDF)
                </span>
                <ArrowUpRight className="h-4 w-4 text-fg-subtle transition-colors group-hover:text-ice" />
              </a>
            </div>
            <p className="label mt-6 text-[0.58rem]">
              {site.timezone} · {site.availability.detail}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7 lg:pt-16">
          <ContactPanel />
        </Reveal>
      </div>
    </section>
  );
}
