"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "@/content/projects";
import { EASE, Reveal, RevealLines } from "@/components/motion/Reveal";
import { SlashList } from "@/components/ui/primitives";
import { ProjectVisual } from "@/components/mockups/ProjectVisual";
import { cn } from "@/lib/cn";

const items = projects.slice(1);
const pad = (n: number) => String(n).padStart(2, "0");
const GAP = 32;

/** "The creative collection" style centered carousel with blurred neighbours. */
export function Collection() {
  const [index, setIndex] = useState(0);
  const [cardW, setCardW] = useState(640);
  const [containerW, setContainerW] = useState(1200);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      setContainerW(w);
      setCardW(Math.min(640, w * 0.84));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = (dir: number) => setIndex((i) => Math.min(items.length - 1, Math.max(0, i + dir)));
  const x = (containerW - cardW) / 2 - index * (cardW + GAP);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28" aria-roledescription="carousel" aria-label="More case studies">
      <div className="container-x text-center">
        <Reveal>
          <p className="label">The engineering collection</p>
        </Reveal>
        <h2 className="mt-5 text-[2.6rem] leading-[1.02] font-light tracking-[-0.045em] text-fg sm:text-6xl">
          <RevealLines lines={["More work. Same standards."]} />
        </h2>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-md text-[0.85rem] leading-relaxed text-fg-muted">
            A live product, enterprise modernization, performance work and a full-stack build.
            <br className="hidden sm:block" /> Each one opens as a full case study.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <div
          ref={containerRef}
          className="relative mx-auto mt-14 max-w-[100rem]"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          <motion.div
            drag="x"
            dragSnapToOrigin
            dragElastic={0.2}
            onDragStart={() => (dragged.current = true)}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
              window.setTimeout(() => (dragged.current = false), 50);
            }}
            className="cursor-grab active:cursor-grabbing"
          >
            <motion.ul
              className="flex items-start"
              style={{ gap: GAP }}
              animate={{ x }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              {items.map((p, i) => {
                const active = i === index;
                return (
                  <motion.li
                    key={p.slug}
                    style={{ width: cardW }}
                    className="shrink-0"
                    animate={{
                      opacity: active ? 1 : 0.35,
                      scale: active ? 1 : 0.88,
                      filter: active ? "blur(0px)" : "blur(4px)",
                    }}
                    transition={{ duration: 0.8, ease: EASE }}
                    aria-hidden={!active}
                    onClick={() => !active && setIndex(i)}
                  >
                    <div className="mb-3 flex items-center justify-between text-left">
                      <p className="label text-[0.58rem]">
                        {pad(i + 1)} / {p.context}
                      </p>
                      <p className="label text-[0.58rem] text-fg-subtle">Case study</p>
                    </div>
                    <Link
                      href={`/work/${p.slug}`}
                      tabIndex={active ? 0 : -1}
                      onClickCapture={(e) => {
                        if (dragged.current || !active) e.preventDefault();
                      }}
                      draggable={false}
                      className="group relative block"
                    >
                      <ProjectVisual project={p} />
                      <span className="absolute inset-0 grid place-items-center">
                        <span className="glass flex items-center gap-3 rounded-full py-1.5 pr-5 pl-1.5 opacity-90 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100">
                          <span className="grid h-10 w-10 place-items-center rounded-full bg-ice text-night-950">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                          <span className="text-left">
                            <span className="block text-[0.8rem] font-medium text-fg">View case study</span>
                            <span className="block text-[0.6rem] text-fg-muted">{p.year} · {p.category}</span>
                          </span>
                        </span>
                      </span>
                    </Link>
                    <div className="mt-6 text-left">
                      <h3 className="text-[2rem] leading-tight font-light tracking-[-0.04em] text-fg">
                        {p.display[0]} <span className="text-ice-gradient">{p.display[1]}</span>
                      </h3>
                      <p className="mt-2 text-[0.85rem] leading-relaxed text-fg-muted">{p.tagline}</p>
                      <SlashList items={p.tags} className="mt-4" />
                      <div className="mt-5 flex flex-wrap gap-6 text-[0.8rem]">
                        <Link
                          href={`/work/${p.slug}`}
                          tabIndex={active ? 0 : -1}
                          className="group inline-flex items-center gap-2 border-b border-line-strong pb-1 text-fg transition-colors hover:border-ice"
                        >
                          Read the case study
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                        {p.links.live && (
                          <a
                            href={p.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={active ? 0 : -1}
                            className="inline-flex items-center gap-2 pb-1 text-fg-muted transition-colors hover:text-fg"
                          >
                            <ExternalLink className="h-3.5 w-3.5" /> Live demo
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          </motion.div>
        </div>
      </Reveal>

      <div className="container-x mt-12 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={index === 0}
          aria-label="Previous case study"
          className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-fg transition hover:border-ice/60 hover:bg-white/[0.04] disabled:opacity-30"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <p className="text-sm tabular-nums" aria-live="polite">
          <span className="text-fg">{pad(index + 1)}</span>
          <span className="mx-2 text-fg-subtle">/</span>
          <span className="text-fg-subtle">{pad(items.length)}</span>
        </p>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={index === items.length - 1}
          aria-label="Next case study"
          className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-fg transition hover:border-ice/60 hover:bg-white/[0.04] disabled:opacity-30"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      <p className={cn("label absolute right-8 bottom-10 hidden text-[0.55rem] lg:block")}>Drag to explore · Click to open</p>
    </section>
  );
}
