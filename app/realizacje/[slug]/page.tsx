import Link from "@/components/ui/site-link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ContactBanner } from "@/components/sections/contact-banner";
import { Photo } from "@/components/ui/photo";
import { SectionLabel } from "@/components/ui/primitives";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/site";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.name, project.intro, `/realizacje/${project.slug}/`, project.cover);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <header className="shell project-intro">
        <Link className="back-link" href="/realizacje/">
          <ArrowLeft size={17} aria-hidden="true" /> Wszystkie realizacje
        </Link>
        <SectionLabel>Koncepcja demonstracyjna</SectionLabel>
        <h1 className="display">{project.name}</h1>
        <p>{project.intro}</p>
      </header>
      <div className="shell">
        <div className="case-cover">
          <Photo photo={project.cover} priority sizes="(max-width: 1520px) 92vw, 1432px" />
        </div>
        <dl className="project-facts">
          <div>
            <dt>Lokalizacja</dt>
            <dd>{project.location}</dd>
          </div>
          <div>
            <dt>Powierzchnia</dt>
            <dd>{project.area} m²</dd>
          </div>
          <div>
            <dt>Typ nieruchomości</dt>
            <dd>{project.property}</dd>
          </div>
          <div>
            <dt>Styl</dt>
            <dd>{project.style}</dd>
          </div>
        </dl>
      </div>
      <section className="shell editorial-split case-story" aria-labelledby="case-story-title">
        <div>
          <SectionLabel number="01">Koncepcja</SectionLabel>
          <h2 className="display" id="case-story-title">
            Założenia <em>projektu.</em>
          </h2>
        </div>
        <div className="editorial-copy">
          <p>{project.concept}</p>
          <h3>Materiały i wykończenie</h3>
          <p>{project.materials}</p>
        </div>
      </section>
      <section className="shell case-gallery" aria-labelledby="case-gallery-title">
        <SectionLabel number="02">Galeria</SectionLabel>
        <h2 className="display" id="case-gallery-title">
          Kadry <em>i inspiracje.</em>
        </h2>
        <p>Zdjęcia referencyjne ilustrują charakter, założenia i materiały fikcyjnego projektu.</p>
        <ProjectGallery gallery={project.gallery} />
      </section>
      <nav className="shell project-pager" aria-label="Sąsiednie projekty">
        <Link href={`/realizacje/${previous.slug}/`}>
          <ArrowLeft aria-hidden="true" />
          <span>
            <small>Poprzedni projekt</small>
            {previous.name}
          </span>
        </Link>
        <Link href={`/realizacje/${next.slug}/`}>
          <span>
            <small>Następny projekt</small>
            {next.name}
          </span>
          <ArrowRight aria-hidden="true" />
        </Link>
      </nav>
      <ContactBanner />
    </>
  );
}
