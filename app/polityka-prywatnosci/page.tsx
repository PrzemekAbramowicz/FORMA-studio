import { PageIntro } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Polityka prywatności",
  "Informacja o prywatności w demonstracyjnej witrynie FORMA Studio.",
  "/polityka-prywatnosci/",
);

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        label="Informacje"
        title={
          <>
            Polityka <em>prywatności.</em>
          </>
        }
      />
      <div className="shell prose-content">
        <section>
          <h2>Charakter witryny</h2>
          <p>
            FORMA Studio jest fikcyjną pracownią stworzoną na potrzeby portfolio. Witryna prezentuje
            przykładowe projekty i formularz demonstracyjny.
          </p>
        </section>
        <section>
          <h2>Formularz zapytania</h2>
          <p>
            Wpisane dane są sprawdzane w przeglądarce. Serwis nie wysyła ich do żadnej usługi ani
            nie zapisuje ich w pamięci trwałej. Używaj w formularzu danych przykładowych.
          </p>
        </section>
        <section>
          <h2>Ciasteczka i serwer</h2>
          <p>
            Witryna nie ustawia ciasteczek i nie korzysta z narzędzi analitycznych. Dostawca
            hostingu może przetwarzać dane techniczne potrzebne do dostarczenia plików strony,
            zgodnie ze swoją polityką prywatności.
          </p>
        </section>
      </div>
    </>
  );
}
