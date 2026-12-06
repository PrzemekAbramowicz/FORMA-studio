export const navigation = [
  { href: "/o-studiu/", label: "O studiu" },
  { href: "/oferta/", label: "Oferta" },
  { href: "/realizacje/", label: "Realizacje" },
  { href: "/kontakt/", label: "Kontakt" },
] as const;

export const services = [
  {
    id: "wnetrza-mieszkalne",
    title: "Wnętrza mieszkalne",
    summary: "Domy i mieszkania dopasowane do codziennych rytuałów.",
    details:
      "Rozpisujemy scenariusze dnia: od porannej kawy po przyjmowanie gości. Na tej podstawie przygotowujemy układ pomieszczeń, plan oświetlenia i dobór materiałów.",
  },
  {
    id: "wnetrza-komercyjne",
    title: "Wnętrza komercyjne",
    summary: "Biura i lokale z czytelnym układem oraz własnym charakterem.",
    details:
      "Wyznaczamy strefy dla zespołu i gości, sprawdzamy drogi komunikacji i uwzględniamy akustykę. Dobieramy materiały z myślą o intensywnym użytkowaniu i łatwym utrzymaniu.",
  },
  {
    id: "projekty-domow",
    title: "Projekty domów",
    summary: "Architektura wpisana w ukształtowanie działki i jej otoczenie.",
    details:
      "Analizujemy nasłonecznienie, widoki i sąsiedztwo. Projektujemy bryłę, układ funkcjonalny oraz relację między wnętrzem, tarasem i ogrodem.",
  },
  {
    id: "konsultacje",
    title: "Konsultacje architektoniczne",
    summary: "Spotkanie poświęcone decyzjom, które warto podjąć na początku.",
    details:
      "Omawiamy rzut, kierunek zmian i kolejność prac. Po spotkaniu otrzymujesz podsumowanie uzgodnień oraz listę decyzji do podjęcia.",
  },
  {
    id: "nadzor-autorski",
    title: "Nadzór autorski",
    summary: "Wsparcie w przełożeniu projektu na decyzje na budowie.",
    details:
      "Podczas uzgodnionych wizyt omawiamy z wykonawcami zgodność prac z dokumentacją i weryfikujemy rozwiązania zamienne, gdy wymagają tego warunki na budowie.",
  },
  {
    id: "projekty-kompleksowe",
    title: "Kompleksowe projekty wnętrz",
    summary: "Spójny projekt od pierwszego rzutu do rysunków dla wykonawców.",
    details:
      "Przygotowujemy układ funkcjonalny, wizualizacje, dokumentację wykonawczą, zestawienie materiałów i rysunki mebli na wymiar.",
  },
] as const;

export const processSteps = [
  {
    title: "Rozmowa i analiza potrzeb",
    details:
      "Poznajemy Twoje przyzwyczajenia, oczekiwania i budżet. Ustalamy zakres oraz harmonogram.",
  },
  {
    title: "Koncepcja projektowa",
    details: "Rozrysowujemy układ pomieszczeń i wspólnie wybieramy kierunek materiałowy.",
  },
  {
    title: "Wizualizacje",
    details: "Pokazujemy, jak światło, kolor i proporcje zadziałają w konkretnym wnętrzu.",
  },
  {
    title: "Dokumentacja wykonawcza",
    details: "Przygotowujemy rysunki, zestawienia i wytyczne potrzebne ekipom na budowie.",
  },
  {
    title: "Realizacja i nadzór",
    details: "W uzgodnionym zakresie wspieramy wykonawców i konsultujemy decyzje na miejscu.",
  },
] as const;

export const numberLabel = (index: number) => String(index + 1).padStart(2, "0");
