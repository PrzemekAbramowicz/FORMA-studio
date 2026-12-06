import { ProjectCard } from "@/components/projects/project-card";
import { Action, SectionLabel } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section className="feature-section" aria-labelledby="featured-title">
      <div className="shell section-gap">
        <SectionLabel number="02">Portfolio</SectionLabel>
        <Reveal className="section-heading">
          <h2 className="display" id="featured-title">
            Wybrane <em>realizacje.</em>
          </h2>
          <Action href="/realizacje/" kind="outline">
            Wszystkie realizacje
          </Action>
        </Reveal>
        <div className="featured-grid">
          {projects.slice(0, 3).map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <ProjectCard
                project={project}
                sizes={
                  index === 0 ? "(max-width: 760px) 92vw, 54vw" : "(max-width: 760px) 92vw, 39vw"
                }
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
