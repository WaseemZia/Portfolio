import { Asterisk } from "lucide-react";
import { ButtonLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/Reveal";

export function CtaBand() {
  return (
    <section className="relative pb-10">
      <div className="container-x">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[1.75rem] bg-[linear-gradient(120deg,rgb(30_70_150/0.35),rgb(10_25_60/0.4))] p-8 sm:p-12">
            <div className="pointer-events-none absolute -top-24 left-1/3 h-56 w-[60%] rounded-full bg-glow/20 blur-3xl" aria-hidden="true" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center">
              <Asterisk
                className="animate-rotate-slow h-12 w-12 shrink-0 text-fg"
                strokeWidth={1.2}
                aria-hidden="true"
              />
              <div className="flex-1">
                <p className="label text-[0.58rem]">Not limited to what you see</p>
                <h2 className="mt-4 text-[2.2rem] leading-[1.04] font-light tracking-[-0.045em] sm:text-5xl">
                  <span className="block text-fg">Your workflow.</span>
                  <span className="text-ice-gradient block pb-1">Engineered properly.</span>
                </h2>
                <p className="mt-4 max-w-xl text-[0.9rem] leading-relaxed text-fg-muted">
                  Bring the problem — a slow system, a manual process, an API to integrate or a product to build. We agree
                  on scope, then I build the solution around your goals.
                </p>
              </div>
              <ButtonLink href="/#contact" variant="outline" className="self-start lg:self-center">
                Plan my project
              </ButtonLink>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-[0.7rem] leading-relaxed text-fg-subtle">
            Client and enterprise projects are described without confidential details. Interface visuals are illustrative
            and are not production screenshots.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
