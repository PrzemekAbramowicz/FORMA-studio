import { InquiryForm } from "@/components/sections/inquiry-form";
import { Photo } from "@/components/ui/photo";
import { PageIntro, SectionLabel } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Kontakt",
  "Sprawdź demonstracyjny formularz zapytania o projekt architektoniczny FORMA Studio.",
  "/kontakt/",
);

export default function ContactPage() {
  return (
    <>
      <PageIntro
        label="Kontakt"
        title={
          <>
            Porozmawiajmy
            <br />o <em>projekcie.</em>
          </>
        }
      >
        Napisz, jakiej przestrzeni potrzebujesz. Metraż, lokalizacja i planowany termin pomogą
        określić zakres projektu.
      </PageIntro>
      <div className="shell contact-layout">
        <aside className="contact-aside">
          <Photo photo="about" sizes="(max-width: 760px) 92vw, 30vw" />
          <SectionLabel>FORMA Studio</SectionLabel>
          <p>
            Warszawa, Polska
            <br />
            kontakt@forma-studio.example
          </p>
          <p className="contact-demo">Dane kontaktowe i formularz mają charakter demonstracyjny.</p>
        </aside>
        <InquiryForm />
      </div>
    </>
  );
}
