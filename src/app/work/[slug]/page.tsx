import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink, Lock } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { GitHubIcon } from "@/components/icons";
import { CssFade, CssRevealText, SlashList, Tag } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ProjectVisual } from "@/components/mockups/ProjectVisual";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name} — Case Study`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.name} — Case Study`, description: p.summary, url: `/work/${p.slug}`, type: "article" },
  };
}

function Block({ label, index, children }: { label: string; index: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="grid grid-cols-1 gap-4 border-t border-line py-12 md:grid-cols-12 md:gap-10">
        <h2 className="label md:col-span-3">
          <span className="text-fg">{index}</span>
          <span className="mx-2 text-fg-subtle">/</span>
          {label}
        </h2>
        <div className="md:col-span-9">{children}</div>
      </section>
    </Reveal>
  );
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const sections: { label: string; body: React.ReactNode }[] = [
    { label: "Overview", body: <p className="text-xl leading-relaxed font-light text-fg sm:text-2xl">{p.summary}</p> },
    { label: "The problem", body: <p className="text-[1.02rem] leading-relaxed text-fg-muted">{p.problem}</p> },
    { label: "The solution", body: <p className="text-[1.02rem] leading-relaxed text-fg-muted">{p.solution}</p> },
    {
      label: "Technical highlights",
      body: (
        <Stagger className="grid gap-4 sm:grid-cols-3">
          {p.highlights.map((h) => (
            <StaggerItem key={h.title} className="glass rounded-2xl p-5">
              <h3 className="font-medium text-fg">{h.title}</h3>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-fg-muted">{h.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      ),
    },
    {
      label: "Key features",
      body: (
        <ul className="grid gap-3 sm:grid-cols-2">
          {p.features.map((f) => (
            <li key={f} className="flex gap-3 text-fg-muted">
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ice" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: "My role",
      body: (
        <ul className="space-y-3">
          {p.responsibilities.map((r) => (
            <li key={r} className="flex gap-3 text-fg-muted">
              <span className="mt-3 h-px w-4 shrink-0 bg-ice" aria-hidden="true" />
              {r}
            </li>
          ))}
        </ul>
      ),
    },
    ...(p.outcomes?.length
      ? [
          {
            label: "Outcomes",
            body: (
              <ul className="grid gap-4 sm:grid-cols-2">
                {p.outcomes.map((o) => (
                  <li key={o} className="rounded-2xl border border-ice/25 bg-ice/[0.05] p-5 text-fg">
                    {o}
                  </li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
    {
      label: "Technology",
      body: (
        <>
          <ul className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s}>
                <Tag className="px-3.5 py-1.5 text-xs">{s}</Tag>
              </li>
            ))}
          </ul>
          {p.confidential && (
            <p className="mt-6 inline-flex items-center gap-2 text-[0.82rem] text-fg-subtle">
              <Lock className="h-3.5 w-3.5" /> Source code and client details are confidential.
            </p>
          )}
        </>
      ),
    },
  ];

  return (
    <article className="relative pt-28 sm:pt-36">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[50rem] bg-[radial-gradient(50%_60%_at_70%_0%,rgb(60_120_255/0.25),transparent)]"
        aria-hidden="true"
      />
      <div className="container-x">
        <CssFade afterIntro={false}>
          <Link href="/#work" className="inline-flex items-center gap-2 text-[0.82rem] text-fg-muted transition hover:text-fg">
            <ArrowLeft className="h-4 w-4" /> All work
          </Link>
        </CssFade>

        <header className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <CssFade afterIntro={false} delay={0.05}>
              <p className="label">Case study · {p.category}</p>
            </CssFade>
            <h1 className="mt-5 text-[3.2rem] leading-[0.98] font-light tracking-[-0.05em] text-fg sm:text-7xl lg:text-[5.6rem]">
              <CssRevealText text={p.display[0]} afterIntro={false} delay={0.1} className="block" />
              <CssRevealText text={p.display[1]} afterIntro={false} delay={0.25} className="block" wordClassName="text-ice-gradient" />
            </h1>
          </div>
          <CssFade afterIntro={false} delay={0.35} className="lg:col-span-5 lg:pb-3">
            <p className="text-[1rem] leading-relaxed text-fg">{p.tagline}</p>
            <SlashList items={p.tags} className="mt-5" />
          </CssFade>
        </header>

        <CssFade afterIntro={false} delay={0.45}>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {[
              ["Context", p.context],
              ["Year", p.year],
              ["Type", p.category],
              ["Code", p.confidential ? "Private" : p.links.github ? "Open source" : "—"],
            ].map(([k, v]) => (
              <div key={k} className="bg-night-950 p-5">
                <dt className="label text-[0.58rem]">{k}</dt>
                <dd className="mt-2 text-[0.88rem] text-fg">{v}</dd>
              </div>
            ))}
          </dl>
        </CssFade>

        <CssFade afterIntro={false} delay={0.55} className="mt-10">
          <div className="relative rounded-[1.75rem] border border-line bg-[linear-gradient(135deg,rgb(18_42_92/0.6),rgb(5_13_28))] p-4 sm:p-12">
            <ProjectVisual project={p} preload className="mx-auto max-w-4xl shadow-[0_50px_120px_-40px_rgb(0_0_0/0.95)]" />
          </div>
          {!p.images?.length && (
            <p className="mt-3 text-[0.7rem] text-fg-subtle">
              Illustrative interface —{" "}
              {p.confidential ? "the production application is confidential." : "see the live demo for the real application."}
            </p>
          )}
        </CssFade>

        {(p.links.live || p.links.github) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {p.links.live && (
              <a
                href={p.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ice px-6 text-[0.85rem] font-medium text-night-950 transition hover:bg-ice-strong"
              >
                <ExternalLink className="h-4 w-4" /> Live demo
              </a>
            )}
            {p.links.github && (
              <a
                href={p.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-[0.85rem] text-fg transition hover:border-ice/50"
              >
                <GitHubIcon className="h-4 w-4" /> View source
              </a>
            )}
          </div>
        )}

        <div className="mt-20">
          {sections.map((s, i) => (
            <Block key={s.label} label={s.label} index={String(i + 1).padStart(2, "0")}>
              {s.body}
            </Block>
          ))}
        </div>

        <div className="mt-6 grid gap-4 pb-24 md:grid-cols-2">
          <Link href="/#contact" className="glass group rounded-[1.5rem] p-8 transition hover:border-ice/40">
            <p className="label text-[0.58rem]">Work with me</p>
            <p className="mt-4 text-3xl font-light tracking-[-0.04em] text-fg">
              Need something <span className="text-ice-gradient">similar?</span>
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-[0.82rem] text-fg-muted group-hover:text-fg">
              Start a conversation <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
          <Link
            href={`/work/${next.slug}`}
            className="group rounded-[1.5rem] border border-line p-8 transition hover:border-line-strong hover:bg-white/[0.02]"
          >
            <p className="label text-[0.58rem]">Next case study</p>
            <p className="mt-4 text-3xl font-light tracking-[-0.04em] text-fg">
              {next.display[0]} <span className="text-ice-gradient">{next.display[1]}</span>
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-[0.82rem] text-fg-muted group-hover:text-fg">
              Read it <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: p.name,
            description: p.summary,
            author: { "@type": "Person", name: site.name, url: site.url },
            keywords: p.stack.join(", "),
            url: `${site.url}/work/${p.slug}`,
          }).replace(/</g, "\\u003c"),
        }}
      />
    </article>
  );
}
