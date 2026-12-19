"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { RevealLines, Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/primitives";
import { RingsScene } from "@/components/three";

/** "02 / Selected work" — cinematic panel with the chrome rings scene. */
export function WorkIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.35], [0.9, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.35], [56, 28]);
  const textY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="work" className="relative pt-10 pb-16 sm:pb-24">
      <div ref={ref} className="container-x">
        <motion.div
          style={{ scale, borderRadius: radius }}
          className="relative grid min-h-[36rem] grid-cols-1 overflow-hidden border border-line bg-[linear-gradient(135deg,rgb(18_42_92/0.85),rgb(6_14_32/0.9)_55%,rgb(4_10_24))] lg:min-h-[40rem] lg:grid-cols-12"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_75%_40%,rgb(60_120_255/0.25),transparent_70%)]" aria-hidden="true" />

          <motion.div style={{ y: textY }} className="relative z-10 flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-16">
            <Reveal>
              <SectionLabel index="02">Selected work &amp; case studies</SectionLabel>
            </Reveal>
            <h2 className="mt-8 text-[3.4rem] leading-[0.98] font-light tracking-[-0.05em] sm:text-7xl lg:text-[5.6rem]">
              <RevealLines
                lines={["Built for", "the real world."]}
                lineClassName={(i) => (i === 0 ? "bg-gradient-to-b from-fg to-fg-muted bg-clip-text text-transparent" : "text-ice-gradient")}
              />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-6 text-sm leading-relaxed text-fg-muted">
                Client platforms and enterprise applications.
                <br />
                Real business workflows, engineered end to end.
              </p>
              <a
                href="#featured"
                className="group mt-10 inline-flex items-center gap-3 border-b border-line-strong pb-2 text-[0.82rem] text-fg transition-colors hover:border-ice"
              >
                See the work
                <ArrowDown className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-1" />
              </a>
            </Reveal>
          </motion.div>

          <div className="relative h-[24rem] lg:col-span-6 lg:h-auto">
            <RingsScene className="absolute inset-0" />
            <div className="pointer-events-none absolute bottom-[14%] left-1/2 h-10 w-56 -translate-x-1/2 rounded-[50%] bg-glow/40 blur-2xl" aria-hidden="true" />
            <p className="label absolute bottom-8 left-1/2 -translate-x-1/2 text-[0.58rem] whitespace-nowrap">
              Backend · Frontend · Data
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
