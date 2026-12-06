import { numberLabel, processSteps } from "@/data/studio";
import { Photo } from "@/components/ui/photo";
import { SectionLabel } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

export function Process({ numbered = false }: { numbered?: boolean }) {
  return (
    <section id="proces" className="process-section" aria-labelledby="process-title">
      <div className="shell section-gap process">
        <Reveal className="process-copy">
          <SectionLabel number={numbered ? "04" : undefined}>Proces współpracy</SectionLabel>
          <h2 className="display" id="process-title">
            Od rozmowy <em>do detalu.</em>
          </h2>
          <ol className="process-list">
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span className="index-label" aria-hidden="true">
                  {numberLabel(index)}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.details}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal className="process-photo" image delay={0.06}>
          <Photo photo="materials" sizes="(max-width: 760px) 92vw, 40vw" />
        </Reveal>
      </div>
    </section>
  );
}
