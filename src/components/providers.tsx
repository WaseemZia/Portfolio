"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";

type MotionState = {
  /** True when the visitor paused motion or their OS asks for reduced motion. */
  paused: boolean;
  /** True only for the OS-level reduced-motion preference. */
  reduced: boolean;
  toggle: () => void;
};

const MotionCtx = createContext<MotionState>({ paused: false, reduced: false, toggle: () => {} });
export const useMotionPref = () => useContext(MotionCtx);

const STORAGE_KEY = "wz-motion-paused";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

/* OS reduced-motion preference as an external store. */
function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReduced = () => window.matchMedia(REDUCED_QUERY).matches;

/* Visitor's "Pause motion" choice, persisted in localStorage. */
const pauseListeners = new Set<() => void>();
function readPaused() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}
function writePaused(value: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
  } catch {}
  pauseListeners.forEach((l) => l());
}
function subscribePaused(cb: () => void) {
  pauseListeners.add(cb);
  return () => pauseListeners.delete(cb);
}

const serverFalse = () => false;

export function Providers({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, serverFalse);
  const userPaused = useSyncExternalStore(subscribePaused, readPaused, serverFalse);
  const paused = reduced || userPaused;

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "paused" : "running";
  }, [paused]);

  // Smooth inertial scrolling — skipped for reduced-motion users.
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -80 }, autoRaf: true });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [reduced]);

  const toggle = useCallback(() => writePaused(!readPaused()), []);

  const value = useMemo(() => ({ paused, reduced, toggle }), [paused, reduced, toggle]);

  return (
    <MotionCtx.Provider value={value}>
      <MotionConfig reducedMotion={reduced ? "always" : "never"}>{children}</MotionConfig>
    </MotionCtx.Provider>
  );
}
