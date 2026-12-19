import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Database, LayoutDashboard, Server } from "lucide-react";
import { site } from "@/content/site";
import { ButtonLink, CssFade, CssRevealText, Eyebrow } from "@/components/ui/primitives";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { GlobeScene } from "@/components/three";

const chips = [
  { label: "Backend & APIs", icon: Server, pos: "top-[16%] right-[30%] lg:top-[18%] lg:right-[6%]", delay: 1.0 },
  { label: "Data & Performance", icon: Database, pos: "top-[40%] right-[2%] lg:top-[42%] lg:right-[-1%]", delay: 1.15 },
  { label: "Business Apps", icon: LayoutDashboard, pos: "top-[64%] right-[18%] lg:top-[66%] lg:right-[9%]", delay: 1.3 },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden pt-24 lg:pt-28">
      {/* ── Stage lighting ─────────────────────────────────────── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(45%_70%_at_68%_-5%,rgb(70_130_255/0.38),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(35%_40%_at_10%_60%,rgb(30_70_170/0.22),transparent_70%)]" />
        {/* light beams */}
        <div className="absolute top-0 left-[58%] h-[85%] w-[38%] -skew-x-12 bg-gradient-to-b from-[rgb(120_170_255/0.10)] to-transparent blur-2xl" />
        <div className="absolute top-0 left-[72%] h-[70%] w-[14%] skew-x-6 bg-gradient-to-b from-[rgb(150_190_255/0.08)] to-transparent blur-xl" />
        {/* reflective floor + horizon arc */}
        <div className="absolute bottom-[-30vh] left-1/2 h-[62vh] w-[170vw] -translate-x-1/2 rounded-[50%] border-t border-[rgb(169_202_255/0.35)] bg-gradient-to-b from-[rgb(60_110_230/0.20)] via-[rgb(20_45_110/0.12)] to-transparent shadow-[0_-30px_120px_-30px_rgb(80_140_255/0.55)] lg:bottom-[-34vh]" />
        <div className="animate-stage absolute bottom-[6vh] left-[30%] h-[18vh] w-[60%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(150_190_255/0.22),transparent)] blur-xl" />
      </div>

      <div className="container-x relative grid min-h-[calc(100svh-7rem)] grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* ── Copy ─────────────────────────────────────────────── */}
        <div className="relative z-10 min-w-0 pt-6 lg:col-span-6 lg:pt-0">
          <CssFade delay={0}>
            <Eyebrow>
              {site.title} · {site.tagline}
            </Eyebrow>
          </CssFade>

          <h1 className="mt-7 font-display text-[clamp(3.6rem,9.4vw,9rem)] leading-[0.9] font-normal tracking-[-0.035em] text-fg">
            <CssRevealText text="Engineered" delay={0.05} className="block" />
            <CssRevealText text="to scale." delay={0.22} className="block" wordClassName="text-ice-gradient" />
          </h1>

          <CssFade delay={0.55}>
            <p className="mt-8 max-w-md text-[1.05rem] leading-relaxed text-fg sm:text-lg">
              Robust APIs. Fast databases. Clean architecture.
              <br />
              <span className="text-fg-muted">Business software built to perform.</span>
            </p>
          </CssFade>

          <CssFade delay={0.7}>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href="/#contact">Start a project</ButtonLink>
              <ButtonLink href="/#work" variant="text">
                Explore my work
              </ButtonLink>
            </div>
          </CssFade>

          <CssFade delay={0.85}>
            <p className="label mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.62rem]">
              <span className="h-1 w-1 rounded-full bg-ice" aria-hidden="true" />
              {site.name}
              <span className="text-fg-subtle">/</span>
              {site.location}
              <span className="text-fg-subtle">/</span>
              {site.yearsLabel} years
            </p>
          </CssFade>
        </div>

        {/* ── Visual ───────────────────────────────────────────── */}
        <div className="relative h-[34rem] min-w-0 sm:h-[38rem] lg:col-span-6 lg:h-[min(80svh,46rem)]">
          {/* Portrait arch on the stage */}
          <CssFade delay={0.15} className="absolute bottom-[6%] left-1/2 z-[5] w-[min(62%,22rem)] -translate-x-[62%] lg:left-[36%] lg:w-[min(56%,23rem)] lg:-translate-x-1/2">
            <div className="relative">
              <div className="absolute -inset-10 rounded-t-full bg-[radial-gradient(closest-side,rgb(60_120_255/0.35),transparent)] blur-2xl" aria-hidden="true" />
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-[rgb(169_202_255/0.28)] bg-night-800 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(220_235_255/0.2)]">
                <Image
                  src={site.portrait}
                  alt={`Portrait of ${site.name}`}
                  fill
                  preload
                  sizes="(min-width: 1024px) 384px, 60vw"
                  className="object-cover object-[50%_18%] [filter:saturate(0.9)_contrast(1.05)]"
                />
                {/* blue stage grade */}
                <div className="absolute inset-0 bg-[#1b3f9a] opacity-40 mix-blend-soft-light" />
                <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/10 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,transparent_55%,rgb(3_8_18/0.55))]" />
                <div className="animate-shimmer absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
              </div>
              {/* floor reflection */}
              <div
                className="absolute top-full left-0 h-24 w-full scale-y-[-1] overflow-hidden rounded-t-full opacity-25 blur-[2px] [mask-image:linear-gradient(to_top,black,transparent_70%)]"
                aria-hidden="true"
              >
                <Image src={site.portrait} alt="" fill sizes="384px" className="object-cover object-[50%_18%]" />
              </div>
            </div>
          </CssFade>

          {/* Particle globe */}
          <GlobeScene
            className="absolute right-[-22%] bottom-[-4%] h-[72%] w-[95%] sm:right-[-14%] lg:right-[-24%] lg:bottom-[2%] lg:h-[72%] lg:w-[80%]"
            delay={0.8}
            radius={1.55}
            camZ={6.2}
          />

          {/* Orbiting service chips */}
          {chips.map(({ label, icon: Icon, pos, delay }, i) => (
            <CssFade key={label} delay={delay} className={`absolute z-10 ${pos}`}>
              <Link
                href="/#expertise"
                className="animate-float group flex flex-col items-center gap-2"
                style={{ animationDelay: `${-i * 1.7}s` }}
              >
                <span className="glass grid h-12 w-12 place-items-center rounded-full text-ice transition-transform duration-500 group-hover:scale-110 sm:h-14 sm:w-14">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.66rem] whitespace-nowrap text-fg">
                  {label}
                  <ArrowUpRight className="h-3 w-3 text-ice" />
                </span>
              </Link>
            </CssFade>
          ))}
        </div>
      </div>

      {/* ── Corner controls ────────────────────────────────────── */}
      <CssFade delay={1.1} className="absolute top-24 right-4 z-20 hidden sm:block md:right-8">
        <MotionToggle />
      </CssFade>
      <CssFade delay={1.2} className="absolute right-4 bottom-6 z-20 hidden sm:block md:right-8">
        <Link href="/#expertise" className="label flex items-center gap-3 text-[0.6rem] transition-colors hover:text-fg">
          <span className="relative flex h-6 w-4 justify-center rounded-full border border-fg-subtle pt-1" aria-hidden="true">
            <span className="animate-scroll-dot h-1 w-0.5 rounded-full bg-fg" />
          </span>
          Scroll to explore
          <ArrowDown className="h-3.5 w-3.5" />
        </Link>
      </CssFade>
    </section>
  );
}
