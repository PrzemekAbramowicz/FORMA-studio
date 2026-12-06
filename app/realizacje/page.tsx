import { ProjectIndex } from "@/components/projects/project-index";
import { ContactBanner } from "@/components/sections/contact-banner";
import { PageIntro } from "@/components/ui/primitives";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Realizacje",
  "Sześć demonstracyjnych koncepcji architektonicznych FORMA Studio. Przejrzyj mieszkania, domy i wnętrza komercyjne.",
  "/realizacje/",
);

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        label="Portfolio"
        title={
          <>
            Przestrzenie <em>z charakterem.</em>
          </>
        }
      >
        Koncepcje demonstracyjne mieszkań, domów i przestrzeni komercyjnych. Każda pokazuje inny
        sposób pracy z układem, światłem i materiałem.
      </PageIntro>
      <ProjectIndex projects={projects} />
      <ContactBanner />
    </>
  );
}
