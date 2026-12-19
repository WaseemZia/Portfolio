"use client";

import { motion } from "motion/react";
import type { ExpertiseTab } from "@/content/skills";
import { EASE } from "@/components/motion/Reveal";

/*
 * Floating glass panels layered over the globe in the expertise section.
 * Each tab gets its own small "interface" that hints at the work — all
 * illustrative, no real data.
 */

const panel = "glass absolute rounded-2xl p-3.5 text-[0.62rem] text-fg-muted";

const enter = (i: number) => ({
  initial: { opacity: 0, y: 24, scale: 0.94, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, y: -16, scale: 0.97, filter: "blur(6px)" },
  transition: { duration: 0.8, ease: EASE, delay: 0.08 + i * 0.1 },
});

function Dots() {
  return (
    <div className="mb-2.5 flex gap-1">
      <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
      <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
      <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
    </div>
  );
}

function ApiPanels() {
  const rows = [
    ["GET", "/api/dealers", "200"],
    ["POST", "/api/orders", "201"],
    ["PUT", "/api/workflows/42", "204"],
  ];
  return (
    <>
      <motion.div {...enter(0)} className={`${panel} top-[12%] left-[2%] w-[62%]`}>
        <Dots />
        {rows.map(([m, p, s]) => (
          <div key={p} className="flex items-center gap-3 border-t border-line py-1.5 font-mono">
            <span className="w-8 text-ice">{m}</span>
            <span className="flex-1 truncate text-fg">{p}</span>
            <span className="text-cyan">{s}</span>
          </div>
        ))}
      </motion.div>
      <motion.div {...enter(1)} className={`${panel} right-[4%] bottom-[18%] w-[44%]`}>
        <p className="label text-[0.55rem]">Authorization</p>
        <p className="mt-2 font-mono text-fg">Bearer · JWT</p>
        <div className="mt-2 flex gap-1.5">
          {["admin", "dealer", "ops"].map((r) => (
            <span key={r} className="rounded-full border border-line px-2 py-0.5">{r}</span>
          ))}
        </div>
      </motion.div>
    </>
  );
}

function DataPanels() {
  const bars = [72, 48, 90, 36, 64, 82];
  return (
    <>
      <motion.div {...enter(0)} className={`${panel} top-[10%] left-[4%] w-[52%]`}>
        <p className="label text-[0.55rem]">Query plan</p>
        <div className="mt-2.5 flex h-16 items-end gap-1.5">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-glow/40 to-ice/80"
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 1, ease: EASE, delay: 0.3 + i * 0.06 }}
            />
          ))}
        </div>
      </motion.div>
      <motion.div {...enter(1)} className={`${panel} right-[2%] bottom-[22%] w-[46%]`}>
        <div className="flex items-center justify-between">
          <span className="font-mono text-fg">redis</span>
          <span className="rounded-full bg-cyan/15 px-2 py-0.5 text-cyan">cache hit</span>
        </div>
        <div className="mt-2 space-y-1.5">
          {["SQL Server", "PostgreSQL", "MongoDB"].map((d) => (
            <div key={d} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-ice" />
              {d}
            </div>
          ))}
        </div>
      </motion.div>
    </>
  );
}

function AppPanels() {
  return (
    <>
      <motion.div {...enter(0)} className={`${panel} top-[10%] left-[2%] w-[64%]`}>
        <Dots />
        <div className="flex gap-2">
          <div className="w-1/4 space-y-1.5">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`block h-1.5 rounded-full ${i === 0 ? "bg-ice/70" : "bg-white/12"}`} />
            ))}
          </div>
          <div className="flex-1 space-y-2">
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-6 rounded-md border border-line bg-white/[0.04]" />
              ))}
            </div>
            <svg viewBox="0 0 120 30" className="h-8 w-full">
              <motion.path
                d="M0 24 L20 18 L40 21 L60 10 L80 14 L100 5 L120 8"
                fill="none"
                stroke="var(--ice)"
                strokeWidth={1.4}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
              />
            </svg>
          </div>
        </div>
      </motion.div>
      <motion.div {...enter(1)} className={`${panel} right-[4%] bottom-[18%] w-[42%]`}>
        <p className="label text-[0.55rem]">Architecture</p>
        <div className="mt-2 space-y-1">
          {["API", "Application", "Domain", "Infrastructure"].map((l, i) => (
            <div key={l} className="rounded-md border border-line bg-white/[0.03] px-2 py-1 text-fg" style={{ marginLeft: i * 6 }}>
              {l}
            </div>
          ))}
        </div>
      </motion.div>
    </>
  );
}

function CloudPanels() {
  const steps = ["Build", "Test", "Release", "Azure"];
  return (
    <>
      <motion.div {...enter(0)} className={`${panel} top-[14%] left-[3%] w-[66%]`}>
        <p className="label text-[0.55rem]">Pipeline</p>
        <div className="mt-3 flex items-center">
          {steps.map((s, i) => (
            <div key={s} className="flex flex-1 items-center">
              <motion.span
                className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ice/50 text-[0.5rem] text-ice"
                initial={{ backgroundColor: "rgba(169,202,255,0)" }}
                animate={{ backgroundColor: "rgba(169,202,255,0.18)" }}
                transition={{ delay: 0.4 + i * 0.25 }}
              >
                ✓
              </motion.span>
              {i < steps.length - 1 && <span className="mx-1 h-px flex-1 bg-line-strong" />}
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex justify-between">
          {steps.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </motion.div>
      <motion.div {...enter(1)} className={`${panel} right-[4%] bottom-[20%] w-[40%] font-mono`}>
        <p className="text-fg">$ git push</p>
        <p className="mt-1 text-cyan">✓ deployed</p>
        <p className="mt-1">production · healthy</p>
      </motion.div>
    </>
  );
}

export function ScenePanels({ scene }: { scene: ExpertiseTab["scene"] }) {
  switch (scene) {
    case "api":
      return <ApiPanels />;
    case "data":
      return <DataPanels />;
    case "app":
      return <AppPanels />;
    case "cloud":
      return <CloudPanels />;
  }
}
