import { Action, PageIntro } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <>
      <PageIntro
        label="Błąd 404"
        title={
          <>
            Nie znaleźliśmy <em>tej strony.</em>
          </>
        }
      >
        Adres mógł się zmienić. Zobacz, co przygotowaliśmy na stronie głównej.
      </PageIntro>
      <div className="shell not-found-actions">
        <Action href="/">Wróć na stronę główną</Action>
      </div>
    </>
  );
}
