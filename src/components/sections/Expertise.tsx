"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { expertise } from "@/content/skills";
import { ButtonLink, SectionLabel, Tag } from "@/components/ui/primitives";
import { EASE, Reveal } from "@/components/motion/Reveal";
import { useMotionPref } from "@/components/providers";
import { GlobeScene } from "@/components/three";
import { ScenePanels } from "./ScenePanels";
import { cn } from "@/lib/cn";

const AUTO_MS = 8000;
const pad = (n: number) => String(n).padStart(2, "0");

export function Expertise() {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [pulse, setPulse] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { margin: "-20% 0px -20% 0px" });
  const { paused } = useMotionPref();
  const autoplay = inView && !paused && !hovering;
  const tab = expertise[index];

  const select = (i: number) => {
    setIndex(i);
    setPulse((p) => p + 1);
  };

  // Auto-advance through the tabs while the section is on screen.
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => {
      setIndex((index + 1) % expertise.length);
      setPulse((p) => p + 1);
    }, AUTO_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, index]);

  return (
    <section id="expertise" ref={sectionRef} className="relative overflow-x-clip py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" aria-hidden="true" />
      <div className="container-x">
        <Reveal className="flex items-center justify-between">
          <SectionLabel index="01">What I build</SectionLabel>
          <p className="text-sm tabular-nums" aria-live="polite">
            <span className="text-fg">{pad(index + 1)}</span>
            <span className="mx-2 text-fg-subtle">/</span>
            <span className="text-fg-subtle">{pad(expertise.length)}</span>
          </p>
        </Reveal>

        <div
          className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          {/* Visual */}
          <Reveal className="relative h-[22rem] min-w-0 sm:h-[28rem] lg:col-span-6 lg:h-[32rem]">
            <GlobeScene className="absolute -inset-[8%]" radius={1.4} camZ={5.6} delay={0.2} arcs={18} pulseKey={pulse} tilt={0.45} />
            <AnimatePresence mode="popLayout">
              <motion.div key={tab.id} className="absolute inset-0">
                <ScenePanels scene={tab.scene} />
              </motion.div>
            </AnimatePresence>
            <p className="label absolute bottom-0 left-0 text-[0.58rem]">Explore the stack</p>
          </Reveal>

          {/* Content card */}
          <Reveal delay={0.1} className="min-w-0 lg:col-span-6">
            <div className="glass relative min-h-[30rem] overflow-hidden rounded-[1.75rem] p-7 sm:p-10">
              <div className="pointer-events-none absolute -top-32 -right-24 h-72 w-72 rounded-full bg-glow/20 blur-3xl" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab.id}
                  initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -14, filter: "blur(8px)", transition: { duration: 0.3, ease: "easeIn" } }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="relative"
                >
                  <h2 className="text-[2.5rem] leading-[1.02] font-light tracking-[-0.045em] text-fg sm:text-[3.6rem]">
                    <span className="block">{tab.title[0]}</span>
                    <span className="text-ice-gradient block pb-1">{tab.title[1]}</span>
                  </h2>
                  <p className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-fg-muted">{tab.intro}</p>
                  <ul className="mt-7 space-y-4">
                    {tab.items.map((it, i) => (
                      <motion.li
                        key={it.title}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.08 }}
                        className="flex gap-3"
                      >
                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-ice" aria-hidden="true" />
                        <div>
                          <p className="text-[0.92rem] font-medium text-fg">{it.title}</p>
                          <p className="mt-0.5 text-[0.82rem] text-fg-muted">{it.body}</p>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {tab.chips.map((c) => (
                      <li key={c}>
                        <Tag>{c}</Tag>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <ButtonLink href="/#contact" variant="outline">
                      Discuss your project
                    </ButtonLink>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {/* Tab bar with auto-progress */}
        <Reveal delay={0.15} className="mt-10">
          <div role="tablist" aria-label="Expertise areas" className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
            {expertise.map((t, i) => {
              const active = i === index;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => select(i)}
                  className={cn(
                    "relative flex items-center gap-3 px-5 py-4 text-left text-[0.82rem] transition-colors duration-500 sm:px-6 sm:py-5",
                    active ? "bg-night-800 text-fg" : "bg-night-950 text-fg-muted hover:bg-night-900 hover:text-fg",
                  )}
                >
                  <span className="text-[0.65rem] text-fg-subtle tabular-nums">{pad(i + 1)}</span>
                  {t.tab}
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.04]">
                    {active && (
                      <motion.span
                        key={`${t.id}-${pulse}-${autoplay}`}
                        className="block h-full origin-left bg-gradient-to-r from-ice/60 to-ice"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: autoplay ? 1 : 0.999 }}
                        transition={{ duration: autoplay ? AUTO_MS / 1000 : 0.4, ease: "linear" }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
