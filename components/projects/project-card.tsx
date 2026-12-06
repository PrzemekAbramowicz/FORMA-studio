import Link from "@/components/ui/site-link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import type { Project } from "@/types/project";

export function ProjectCard({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <article className="project-card">
      <Link href={`/realizacje/${project.slug}/`}>
        <div className="project-photo">
          <Photo photo={project.cover} sizes={sizes} />
        </div>
        <div className="project-details">
          <p className="eyebrow">
            {project.location} <span>·</span> {project.property}
          </p>
          <h3>{project.name}</h3>
          <p className="project-summary">{project.intro}</p>
          <span className="project-arrow">
            <ArrowUpRight aria-hidden="true" size={21} strokeWidth={1.5} />
          </span>
        </div>
      </Link>
    </article>
  );
}
