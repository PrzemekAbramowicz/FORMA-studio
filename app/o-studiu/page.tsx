import { ContactBanner } from "@/components/sections/contact-banner";
import { Photo } from "@/components/ui/photo";
import { PageIntro, SectionLabel } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "O studiu",
  "Poznaj podejście FORMA Studio do projektowania w oparciu o codzienne potrzeby, naturalne materiały i światło.",
  "/o-studiu/",
);

export default function StudioPage() {
  return (
    <>
      <PageIntro
        label="O studiu"
        title={
          <>
            Projektujemy
            <br />z myślą o <em>życiu.</em>
          </>
        }
      >
        FORMA Studio to warszawska pracownia architektury i wnętrz. Projektujemy mieszkania, domy i
        miejsca do pracy.
      </PageIntro>
      <section className="shell editorial-split editorial-split--studio">
        <Reveal className="portrait-photo">
          <Photo photo="about" priority sizes="(max-width: 760px) 92vw, 44vw" />
        </Reveal>
        <div className="editorial-copy">
          <SectionLabel number="01">Podejście</SectionLabel>
          <h2 className="display">
            Zaczynamy od <em>pytań.</em>
          </h2>
          <p>
            Jak światło zmienia się w Twoim mieszkaniu? Gdzie odkładasz rzeczy po powrocie do domu?
            Które czynności wymagają wspólnej przestrzeni, a które najlepiej wykonuje się w ciszy?
          </p>
          <p>
            Odpowiedzi pomagają ułożyć plan. Dopiero wtedy wspólnie wybieramy zestawienia kolorów,
            sposób oświetlenia i materiały, których będziesz dotykać każdego dnia.
          </p>
        </div>
      </section>
      <section className="feature-section">
        <div className="shell section-gap">
          <SectionLabel number="02">Zasady projektowania</SectionLabel>
          <h2 className="display">
            Funkcja, światło, <em>materiał.</em>
          </h2>
          <div className="principle-grid">
            <article>
              <h3>Funkcja</h3>
              <p>
                Sprawdzamy przejścia, zasięgi i miejsce na przechowywanie. Dobra organizacja pozwala
                korzystać z wnętrza intuicyjnie.
              </p>
            </article>
            <article>
              <h3>Światło</h3>
              <p>
                Obserwujemy światło dzienne i układamy scenariusze oświetlenia na wieczór, pracę i
                odpoczynek.
              </p>
            </article>
            <article>
              <h3>Materiał</h3>
              <p>
                Oglądamy próbki na miejscu. Bierzemy pod uwagę ich fakturę, sposób pielęgnacji i to,
                jak będą się starzeć.
              </p>
            </article>
          </div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
