import Image from "next/image";
import type { Project } from "@/content/projects";
import { ProjectMockup } from "./ProjectMockup";
import { cn } from "@/lib/cn";

/** Real screenshot when one is provided, otherwise the illustrative mockup. */
export function ProjectVisual({
  project,
  className,
  index = 0,
  preload = false,
}: {
  project: Project;
  className?: string;
  index?: number;
  preload?: boolean;
}) {
  const img = project.images?.[index];
  if (img) {
    return (
      <div className={cn("relative aspect-[16/10] overflow-hidden rounded-2xl border border-line-strong bg-night-850", className)}>
        <Image src={img.src} alt={img.alt} fill preload={preload} sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
      </div>
    );
  }
  return <ProjectMockup project={project} className={className} />;
}
