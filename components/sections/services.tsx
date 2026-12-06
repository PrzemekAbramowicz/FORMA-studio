import Link from "@/components/ui/site-link";
import { ArrowUpRight } from "lucide-react";
import { numberLabel, services } from "@/data/studio";
import { SectionLabel } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

export function Services() {
  return (
    <section className="shell section-gap services" aria-labelledby="services-title">
      <Reveal>
        <SectionLabel number="03">Oferta</SectionLabel>
        <h2 className="display" id="services-title">
          Zakres <em>pracy.</em>
        </h2>
        <p>Od pierwszej konsultacji po detale, które rozstrzygamy na budowie.</p>
      </Reveal>
      <ol className="service-list">
        {services.map((service, index) => (
          <li key={service.id}>
            <Link href={`/oferta/#${service.id}`}>
              <span className="index-label" aria-hidden="true">
                {numberLabel(index)}
              </span>
              <span>
                <strong>{service.title}</strong>
                <span>{service.summary}</span>
              </span>
              <ArrowUpRight aria-hidden="true" size={20} strokeWidth={1.5} />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
