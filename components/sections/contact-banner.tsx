import { Photo } from "@/components/ui/photo";
import { Action, SectionLabel } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

export function ContactBanner({ number }: { number?: string }) {
  return (
    <section className="contact-banner" aria-labelledby="contact-banner-title">
      <Reveal className="contact-banner-copy">
        <SectionLabel number={number}>Kontakt</SectionLabel>
        <h2 className="display" id="contact-banner-title">
          Zaprojektujmy
          <br />
          <em>coś wyjątkowego.</em>
        </h2>
        <Action href="/kontakt/" kind="light">
          Porozmawiajmy o projekcie
        </Action>
      </Reveal>
      <Photo photo="cta" sizes="(max-width: 760px) 100vw, 54vw" />
    </section>
  );
}
