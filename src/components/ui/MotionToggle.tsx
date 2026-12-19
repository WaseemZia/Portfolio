"use client";

import { Pause, Play } from "lucide-react";
import { useMotionPref } from "@/components/providers";
import { cn } from "@/lib/cn";

/** "Pause motion" control — stops 3D scenes, marquees and auto-play. */
export function MotionToggle({ className }: { className?: string }) {
  const { paused, reduced, toggle } = useMotionPref();
  if (reduced) return null;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={paused}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.7rem] text-fg-muted transition-colors hover:text-fg",
        className,
      )}
    >
      {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
