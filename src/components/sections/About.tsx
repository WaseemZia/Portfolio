"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { site } from "@/content/site";
import { skillGroups, stackRows } from "@/content/skills";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/primitives";

const statement =
  "I build the systems businesses run on — backend services, REST APIs and business applications in C#, .NET and ASP.NET Core, with SQL Server, PostgreSQL, MongoDB and Redis underneath. I care about clean architecture, honest estimates and software that stays fast as it grows.";

const stats = [
  { value: site.yearsLabel, label: "years building production software" },
  { value: "~40%", label: "less database load after introducing Redis caching" },
  { value: "4 → 1", label: "application modules consolidated into one" },
  { value: "NUST", label: "B.E. Computer Engineering, 2017 – 2021" },
];

/** A word whose brightness is tied to scroll position. */
function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = statement.split(" ");

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="04">About</SectionLabel>
        </Reveal>

        {/* Scroll-lit statement */}
        <p
          ref={ref}
          className="mt-10 max-w-5xl text-[1.75rem] leading-[1.22] font-light tracking-[-0.035em] text-fg sm:text-[2.6rem] lg:text-[3.1rem]"
        >
          <span className="sr-only">{statement}</span>
          <span aria-hidden="true">
            {words.map((w, i) => {
              const start = i / words.length;
              return (
                <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>
                  {w}
                </Word>
              );
            })}
          </span>
        </p>

        {/* Stats */}
        <Stagger className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.label} className="bg-night-950 p-6 sm:p-8">
              <p className="text-[2.4rem] leading-none font-light tracking-[-0.05em] text-fg sm:text-[3.2rem]">{s.value}</p>
              <p className="mt-3 text-[0.78rem] leading-snug text-fg-muted">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Skills from the CV */}
        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="label">Technical skills</p>
            <p className="mt-4 max-w-xs text-[0.9rem] leading-relaxed text-fg-muted">{site.summary}</p>
          </Reveal>
          <Stagger as="ul" className="divide-y divide-line border-y border-line lg:col-span-8" gap={0.05}>
            {skillGroups.map((g) => (
              <StaggerItem as="li" key={g.title} className="group grid grid-cols-12 gap-4 py-5">
                <span className="col-span-12 text-[0.85rem] text-fg transition-colors group-hover:text-ice sm:col-span-3">
                  {g.title}
                </span>
                <span className="col-span-12 text-[0.85rem] leading-relaxed text-fg-muted sm:col-span-9">
                  {g.items.join("  ·  ")}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>

      {/* Serif stack marquee */}
      <div className="mt-24 space-y-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-hidden="true">
        {stackRows.map((row, r) => (
          <div key={r} className={r === 0 ? "animate-marquee flex w-max" : "animate-marquee-rev flex w-max"}>
            {[...row, ...row].map((t, i) => (
              <span
                key={i}
                className={`flex items-center gap-10 pr-10 font-display text-5xl whitespace-nowrap sm:text-7xl ${
                  r === 0 ? "text-fg/90" : "text-ice-gradient italic"
                }`}
              >
                {t}
                <span className="h-2 w-2 rounded-full bg-ice/50" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
