"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { navItems, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { EASE } from "@/components/motion/Reveal";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const els = navItems.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [isHome]);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-ice/40 via-ice to-white"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-700",
          scrolled || open
            ? "border-line bg-night-950/70 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <nav aria-label="Primary" className="container-x flex h-[4.5rem] items-center justify-between">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="text-[1.15rem] font-medium tracking-[-0.03em] text-fg"
            aria-label={`${site.name} — home`}
          >
            {site.shortName}
            <span className="text-ice">.</span>
          </Link>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  className={cn(
                    "group relative py-2 text-[0.8rem] transition-colors duration-300",
                    isHome && active === item.id ? "text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-ice transition-transform duration-500 ease-out-expo",
                      isHome && active === item.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/#contact"
              className="group hidden h-11 items-center gap-4 rounded-full border border-line-strong pr-1.5 pl-5 text-[0.8rem] font-medium text-fg transition-colors duration-500 hover:border-ice/60 hover:bg-white/[0.04] sm:inline-flex"
            >
              Let&apos;s talk
              <span className="grid h-8 w-8 place-items-center rounded-full transition-colors duration-500 group-hover:bg-ice group-hover:text-night-950">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-line-strong md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span
                className={cn(
                  "absolute h-px w-4 bg-fg transition-transform duration-500 ease-out-expo",
                  open ? "rotate-45" : "-translate-y-[3px]",
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-4 bg-fg transition-transform duration-500 ease-out-expo",
                  open ? "-rotate-45" : "translate-y-[3px]",
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-night-950 md:hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(80%_50%_at_50%_0%,rgb(45_108_255/0.25),transparent)]" />
            <div className="container-x relative flex h-full flex-col justify-between pt-28 pb-10">
              <ul className="space-y-1">
                {[...navItems, { id: "contact", label: "Contact" }].map((item, i) => (
                  <li key={item.id} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.06 }}
                    >
                      <Link
                        href={`/#${item.id}`}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline gap-4 py-2 font-display text-[2.8rem] leading-tight text-fg"
                      >
                        <span className="font-sans text-xs text-fg-subtle">0{i + 1}</span>
                        {item.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="space-y-2 text-sm text-fg-muted"
              >
                <a href={`mailto:${site.email}`} className="block text-fg">
                  {site.email}
                </a>
                <p>{site.location}</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
