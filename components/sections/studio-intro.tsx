import { Photo } from "@/components/ui/photo";
import { Action, SectionLabel } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

export function StudioIntro() {
  return (
    <section id="studio" className="shell section-gap studio-intro" aria-labelledby="studio-title">
      <Reveal className="studio-photo" image>
        <Photo photo="about" sizes="(max-width: 760px) 92vw, 43vw" />
      </Reveal>
      <Reveal className="studio-copy" delay={0.06}>
        <SectionLabel number="01">O studiu</SectionLabel>
        <h2 className="display" id="studio-title">
          W centrum
          <br />
          jest <em>codzienność.</em>
        </h2>
        <p>
          W FORMA Studio zaczynamy od rozmowy o tym, jak korzystasz z przestrzeni. Przyglądamy się
          porom dnia, drobnym rytuałom i miejscom, w których potrzebujesz chwili dla siebie.
        </p>
        <p>
          Z tych rozmów wynikają konkretne decyzje o układzie, świetle i materiałach. Wybieramy je
          razem, sprawdzając, jak będą wyglądać i służyć przez kolejne lata.
        </p>
        <Action href="/o-studiu/" kind="text">
          Więcej o pracowni
        </Action>
      </Reveal>
    </section>
  );
}
