import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navItems, site } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="container-x flex flex-col gap-10 pt-14 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-[1.15rem] font-medium tracking-[-0.03em] text-fg">
            {site.shortName}
            <span className="text-ice">.</span>
          </p>
          <p className="mt-2 text-[0.82rem] text-fg-muted">
            {site.title} · {site.location}
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-fg-muted transition hover:border-ice/50 hover:text-fg"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-fg-muted transition hover:border-ice/50 hover:text-fg"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-[0.82rem] text-fg-muted">
          {navItems.map((n) => (
            <Link key={n.id} href={`/#${n.id}`} className="transition hover:text-fg">
              {n.label}
            </Link>
          ))}
          <Link href="/#contact" className="transition hover:text-fg">
            Contact
          </Link>
          <a href={site.resume.href} download={site.resume.fileName} className="transition hover:text-fg">
            Résumé
          </a>
        </nav>
      </div>

      <p
        className="text-ice-gradient pointer-events-none mt-10 text-center font-display text-[19vw] leading-[0.8] tracking-[-0.05em] whitespace-nowrap opacity-80 select-none"
        aria-hidden="true"
      >
        Waseem Zia
      </p>

      <div className="container-x flex items-center justify-between border-t border-line py-6 text-[0.7rem] text-fg-subtle">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <Link href="/#top" className="inline-flex items-center gap-1.5 transition hover:text-fg">
          Back to top <ArrowUp className="h-3 w-3" />
        </Link>
      </div>
    </footer>
  );
}
