"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { EASE, Reveal, RevealLines } from "@/components/motion/Reveal";
import { SlashList } from "@/components/ui/primitives";
import { ProjectMockup } from "@/components/mockups/ProjectMockup";

const featured = projects[0];

const chips = [
  { label: "SQL Server", sub: "Transactions", pos: "top-[14%] left-[5%]" },
  { label: "MongoDB", sub: "Read models", pos: "top-[20%] right-[5%]" },
  { label: "Redis", sub: "Hot-path cache", pos: "bottom-[22%] left-[7%]" },
  { label: "JWT", sub: "Access control", pos: "bottom-[16%] right-[8%]" },
];

export function Featured() {
  const mediaRef = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: mediaRef, offset: ["start end", "end start"] });
  const zoom = useTransform(scrollYProgress, [0, 0.6], [1.18, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section id="featured" className="relative py-16 sm:py-24">
      <div className="container-x">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="label">Featured · {featured.category}</p>
            </Reveal>
            <h2 className="mt-5 text-[3.2rem] leading-[0.98] font-light tracking-[-0.05em] text-fg sm:text-7xl lg:text-[5.4rem]">
              <RevealLines lines={featured.display} lineClassName={(i) => (i === 1 ? "text-ice-gradient" : undefined)} />
            </h2>
          </div>
          <Reveal delay={0.15} className="lg:col-span-5 lg:pb-3">
            <p className="text-[0.95rem] leading-relaxed text-fg">{featured.summary}</p>
            <SlashList items={featured.tags} className="mt-5" />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12">
          <Link
            ref={mediaRef}
            href={`/work/${featured.slug}`}
            className="group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line-strong bg-night-900 sm:aspect-[16/9] lg:aspect-[16/8]"
            aria-label={`Explore the ${featured.name} case study`}
          >
            {/* Scroll-zoomed interface */}
            <motion.div style={{ scale: zoom, y }} className="absolute inset-0 flex items-center justify-center p-6 sm:p-14">
              <ProjectMockup
                project={featured}
                className="w-full max-w-4xl shadow-[0_60px_140px_-40px_rgb(0_0_0/0.95)] transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.02]"
              />
            </motion.div>

            {/* Cinematic grade */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_45%,transparent_40%,rgb(3_8_18/0.85))]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night-950/80 via-transparent to-night-950/30" />

            {/* Floating architecture chips */}
            {chips.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-20% 0px" }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.4 + i * 0.12 }}
                className={`absolute hidden sm:block ${c.pos}`}
              >
                <div className="glass animate-float rounded-xl px-3.5 py-2.5" style={{ animationDelay: `${-i * 1.4}s` }}>
                  <p className="text-[0.75rem] font-medium text-fg">{c.label}</p>
                  <p className="text-[0.62rem] text-fg-muted">{c.sub}</p>
                </div>
              </motion.div>
            ))}

            {/* Centered glass control — like a "watch the project" badge */}
            <div className="absolute inset-x-0 bottom-8 flex justify-center sm:inset-0 sm:items-center">
              <span className="glass flex items-center gap-4 rounded-full py-2 pr-6 pl-2 transition-transform duration-700 ease-out-expo group-hover:scale-105">
                <span className="animate-pulse-ring grid h-12 w-12 place-items-center rounded-full bg-ice text-night-950">
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
                </span>
                <span>
                  <span className="block text-sm font-medium text-fg">Explore the case study</span>
                  <span className="label block text-[0.55rem]">Client platform · Illustrative UI</span>
                </span>
              </span>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
