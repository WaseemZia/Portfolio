import type { MockupKind, Project } from "@/content/projects";
import { cn } from "@/lib/cn";

const accentVar: Record<Project["accent"], string> = {
  ice: "var(--ice)",
  cyan: "var(--cyan)",
  violet: "var(--violet)",
};

const mix = (c: string, pct: number) => `color-mix(in srgb, ${c} ${pct}%, transparent)`;

function L({ w, className }: { w: string; className?: string }) {
  return <span className={cn("block h-1.5 rounded-full bg-white/10", className)} style={{ width: w }} />;
}

function Dashboard({ accent }: { accent: string }) {
  const bars = [38, 62, 48, 80, 56, 92, 70, 84, 60, 96, 74, 88];
  return (
    <div className="flex h-full">
      <aside className="hidden w-[22%] flex-col gap-2.5 border-r border-white/5 p-4 sm:flex">
        <span className="mb-2 h-3 w-14 rounded bg-white/15" />
        {["Overview", "Dealers", "Workflows", "Activities", "Settings"].map((n, i) => (
          <span key={n} className={cn("rounded-md px-2 py-1.5 text-[0.55rem]", i === 0 ? "bg-white/[0.07] text-fg" : "text-fg-subtle")}>
            {n}
          </span>
        ))}
      </aside>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <L w="30%" className="h-2 bg-white/20" />
          <span className="h-5 w-16 rounded-full" style={{ background: accent }} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-white/5 bg-white/[0.03] p-2.5">
              <L w="50%" />
              <span className="mt-2 block h-3 w-2/3 rounded bg-white/20" />
            </div>
          ))}
        </div>
        <div className="flex min-h-0 flex-1 items-end gap-1.5 rounded-lg border border-white/5 bg-white/[0.02] p-3">
          {bars.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-sm"
              style={{ height: `${h}%`, background: i === 9 ? accent : "rgb(170 200 255 / 0.13)" }}
            />
          ))}
        </div>
        <div className="space-y-1.5">
          {[0, 1].map((i) => (
            <div key={i} className="flex items-center gap-3 rounded-md bg-white/[0.02] px-2 py-1.5">
              <span className="h-3 w-3 rounded-full bg-white/10" />
              <L w="28%" />
              <L w="18%" className="ml-auto" />
              <span className="h-2 w-8 rounded-full" style={{ background: mix(accent, 55) }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Consolidation({ accent }: { accent: string }) {
  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-4 p-5">
      <div className="grid w-full grid-cols-4 gap-2">
        {["Module A", "Module B", "Module C", "Module D"].map((m) => (
          <div key={m} className="rounded-lg border border-dashed border-white/15 bg-white/[0.02] p-2 text-center">
            <span className="text-[0.55rem] text-fg-subtle">{m}</span>
            <L w="70%" className="mx-auto mt-1.5" />
          </div>
        ))}
      </div>
      <svg viewBox="0 0 400 40" className="w-full" aria-hidden="true">
        {[50, 150, 250, 350].map((x) => (
          <path key={x} d={`M${x} 0 C ${x} 24, 200 16, 200 40`} fill="none" stroke={accent} strokeOpacity={0.55} strokeDasharray="3 4" />
        ))}
      </svg>
      <div className="w-[72%] rounded-xl border p-3" style={{ borderColor: mix(accent, 70), background: "rgb(255 255 255 / 0.03)" }}>
        <div className="flex items-center justify-between">
          <span className="text-[0.62rem] text-fg">Unified application</span>
          <span className="rounded-full px-2 py-0.5 text-[0.5rem] text-night-950" style={{ background: accent }}>
            1 release
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {["API", "Domain", "Config"].map((l) => (
            <span key={l} className="rounded bg-white/[0.05] py-1 text-center text-[0.5rem] text-fg-muted">
              {l}
            </span>
          ))}
        </div>
      </div>
      <div className="flex w-[72%] gap-2">
        {["Redis cache", "SQL · settings"].map((l) => (
          <span key={l} className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] py-1.5 text-center text-[0.5rem] text-fg-muted">
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

function Modernization({ accent }: { accent: string }) {
  return (
    <div className="flex h-full items-center gap-3 p-5">
      <div className="flex-1 space-y-1.5 rounded-xl border border-dashed border-white/15 p-3 opacity-70">
        <span className="text-[0.55rem] text-fg-subtle">Legacy · .NET Framework MVC</span>
        {[90, 70, 85, 60, 75].map((w, i) => (
          <L key={i} w={`${w}%`} />
        ))}
      </div>
      <svg viewBox="0 0 40 20" className="w-10 shrink-0" aria-hidden="true">
        <path d="M2 10 H34 M28 4 L36 10 L28 16" fill="none" stroke={accent} strokeWidth={1.5} />
      </svg>
      <div className="flex-1 space-y-1.5">
        {["Controllers", "Services", "Repositories", "Stored procedures"].map((l, i) => (
          <div
            key={l}
            className="rounded-lg border px-2.5 py-1.5 text-[0.55rem] text-fg"
            style={{ borderColor: mix(accent, 40 + i * 10), background: mix(accent, 6) }}
          >
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}

function Commerce({ accent }: { accent: string }) {
  return (
    <div className="flex h-full">
      <div className="flex-1 p-4">
        <div className="flex items-center gap-2">
          <span className="h-3 w-12 rounded bg-white/15" />
          <span className="ml-auto h-5 w-[40%] rounded-full border border-white/10 bg-white/[0.03]" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-lg border border-white/5 bg-white/[0.03] p-1.5">
              <div
                className="aspect-square rounded-md"
                style={{
                  background:
                    i % 3 === 0
                      ? `linear-gradient(135deg, ${mix(accent, 30)}, transparent)`
                      : "linear-gradient(135deg, rgb(255 255 255 / 0.07), transparent)",
                }}
              />
              <L w="80%" className="mt-1.5" />
              <L w="40%" className="mt-1 bg-white/20" />
            </div>
          ))}
        </div>
      </div>
      <aside className="hidden w-[32%] flex-col gap-2 border-l border-white/5 p-3 sm:flex">
        <span className="text-[0.55rem] text-fg-muted">Basket</span>
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded-md bg-white/[0.03] p-1.5">
            <span className="h-5 w-5 rounded bg-white/10" />
            <div className="flex-1 space-y-1">
              <L w="80%" />
              <L w="40%" />
            </div>
          </div>
        ))}
        <span className="mt-auto h-6 rounded-full" style={{ background: accent }} />
      </aside>
    </div>
  );
}

const renderers: Record<MockupKind, (p: { accent: string }) => React.ReactElement> = {
  dashboard: Dashboard,
  consolidation: Consolidation,
  modernization: Modernization,
  commerce: Commerce,
};

export function ProjectMockup({ project, className }: { project: Project; className?: string }) {
  const accent = accentVar[project.accent];
  const Render = renderers[project.mockup];
  return (
    <div
      className={cn("relative overflow-hidden rounded-2xl border border-line-strong bg-night-850", className)}
      role="img"
      aria-label={`Illustrative interface for ${project.name}`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="mx-auto h-3.5 w-1/3 rounded-full bg-white/[0.04]" />
      </div>
      <div className="aspect-[16/10]">
        <Render accent={accent} />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(80% 60% at 100% 0%, ${mix(accent, 12)}, transparent 60%)` }}
      />
      <span className="absolute right-3 bottom-3 rounded-full border border-white/10 bg-night-950/60 px-2 py-0.5 text-[0.55rem] text-fg-subtle backdrop-blur">
        Illustrative
      </span>
    </div>
  );
}
