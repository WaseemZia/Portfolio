"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { experience } from "@/content/experience";
import { site } from "@/content/site";
import { EASE, Reveal, RevealLines, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink, SectionLabel, Tag } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

export function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="03">Career</SectionLabel>
            </Reveal>
            <h2 className="mt-6 text-[3rem] leading-[0.98] font-light tracking-[-0.05em] text-fg sm:text-7xl">
              <RevealLines
                lines={[`${site.yearsLabel} years.`, "Three teams."]}
                lineClassName={(i) => (i === 1 ? "text-ice-gradient" : undefined)}
              />
            </h2>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[0.95rem] leading-relaxed text-fg-muted">
              From maintaining and modernizing .NET Framework applications to designing backend modules, caching and
              integrations for global clients — and now working directly with clients as a senior engineer.
            </p>
            <div className="mt-6">
              <ButtonLink href={site.resume.href} download={site.resume.fileName} variant="outline" prefetch={false}>
                Download résumé
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Stagger as="ol" className="mt-16 border-t border-line">
          {experience.map((job, i) => {
            const isOpen = open === i;
            return (
              <StaggerItem as="li" key={job.company} className="group/row relative border-b border-line">
                <span
                  className={cn(
                    "pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-glow/[0.09] via-glow/[0.03] to-transparent opacity-0 transition-opacity duration-700",
                    isOpen ? "opacity-100" : "group-hover/row:opacity-60",
                  )}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="group relative grid w-full grid-cols-12 items-center gap-4 px-1 py-7 text-left sm:px-4 sm:py-9"
                >
                  <span className="col-span-2 text-[0.7rem] text-fg-subtle tabular-nums sm:col-span-1">0{i + 1}</span>
                  <span className="col-span-10 sm:col-span-6">
                    <span className="block text-[1.7rem] leading-tight font-light tracking-[-0.04em] text-fg transition-transform duration-700 ease-out-expo group-hover:translate-x-2 sm:text-[2.6rem]">
                      {job.company}
                    </span>
                    <span className="mt-1 block text-[0.85rem] text-ice">{job.role}</span>
                  </span>
                  <span className="col-span-10 col-start-3 text-[0.78rem] text-fg-muted sm:col-span-4 sm:col-start-auto sm:text-right">
                    {job.current && (
                      <span className="mr-3 inline-flex items-center gap-1.5 rounded-full border border-ice/30 px-2 py-0.5 text-[0.65rem] text-ice">
                        <span className="h-1 w-1 rounded-full bg-ice" /> Now
                      </span>
                    )}
                    {job.period}
                  </span>
                  <span className="col-span-2 flex justify-end sm:col-span-1">
                    <span
                      className={cn(
                        "grid h-10 w-10 place-items-center rounded-full border border-line-strong transition-all duration-500",
                        isOpen ? "rotate-45 border-ice/60 bg-ice text-night-950" : "text-fg group-hover:border-ice/50",
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.7, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-4 px-1 pb-10 sm:px-4">
                        <div className="col-span-12 sm:col-span-6 sm:col-start-2">
                          <p className="text-[0.95rem] leading-relaxed text-fg">{job.summary}</p>
                          <ul className="mt-5 space-y-2.5">
                            {job.highlights.map((h) => (
                              <li key={h} className="flex gap-3 text-[0.85rem] leading-relaxed text-fg-muted">
                                <span className="mt-2.5 h-px w-4 shrink-0 bg-ice" aria-hidden="true" />
                                {h}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="col-span-12 sm:col-span-4 sm:col-start-9">
                          <p className="label text-[0.58rem]">Technologies</p>
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {job.stack.map((s) => (
                              <li key={s}>
                                <Tag>{s}</Tag>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal className="mt-8 flex flex-col gap-1 text-[0.82rem] text-fg-muted sm:flex-row sm:items-center sm:gap-4">
          <span className="label text-[0.58rem]">Education</span>
          <span className="text-fg">{site.education.degree}</span>
          <span className="hidden text-fg-subtle sm:inline">/</span>
          <span>{site.education.school}</span>
          <span className="hidden text-fg-subtle sm:inline">/</span>
          <span>{site.education.years}</span>
        </Reveal>
      </div>
    </section>
  );
}
