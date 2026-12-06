import { ContactBanner } from "@/components/sections/contact-banner";
import { Process } from "@/components/sections/process";
import { Action, PageIntro } from "@/components/ui/primitives";
import { numberLabel, services } from "@/data/studio";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Oferta",
  "Projekty wnętrz i domów, konsultacje architektoniczne oraz nadzór autorski FORMA Studio.",
  "/oferta/",
);

export default function OfferPage() {
  return (
    <>
      <PageIntro
        label="Oferta"
        title={
          <>
            Projekt w Twoim <em>zakresie.</em>
          </>
        }
      >
        Możemy zacząć od jednej konsultacji albo poprowadzić projekt od pierwszego rzutu po nadzór
        na budowie.
      </PageIntro>
      <div className="shell offer-list">
        {services.map((service, index) => (
          <section id={service.id} key={service.id} className="offer-row">
            <span className="index-label" aria-hidden="true">
              {numberLabel(index)}
            </span>
            <h2>{service.title}</h2>
            <div>
              <p>{service.details}</p>
              <Action href="/kontakt/" kind="text">
                Zapytaj o usługę
              </Action>
            </div>
          </section>
        ))}
      </div>
      <Process />
      <ContactBanner />
    </>
  );
}
