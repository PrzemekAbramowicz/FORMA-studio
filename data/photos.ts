export const photos = {
  about: {
    width: 3637,
    height: 5456,
    alt: "Osoba pracująca przy biurku z rysunkami i próbkami materiałów",
  },
  bathroom: {
    width: 6720,
    height: 4480,
    alt: "Łazienka z ciemnym kamieniem, drewnianym blatem i oknem dachowym",
  },
  bedroom: {
    width: 4000,
    height: 6000,
    alt: "Jasna sypialnia z lnianą pościelą i stolikiem przy łóżku",
  },
  cta: { width: 7360, height: 4912, alt: "Otwarta kuchnia z kamienną wyspą i parkietem w jodełkę" },
  hero: {
    width: 5342,
    height: 3561,
    alt: "Salon z jasnymi sofami, kamiennymi ścianami i drewnianym sufitem",
  },
  "house-02": {
    width: 7360,
    height: 4912,
    alt: "Współczesny dom z wysuniętym piętrem i drewnianą podbitką",
  },
  house: {
    width: 2944,
    height: 4416,
    alt: "Fragment elewacji domu z drewnianymi lamelami pod okapem",
  },
  "kitchen-02": {
    width: 7360,
    height: 4912,
    alt: "Jasna kuchnia z kamienną wyspą i kwiatami na blacie",
  },
  kitchen: {
    width: 6000,
    height: 4000,
    alt: "Otwarta kuchnia z drewnianą zabudową i stołkami przy wyspie",
  },
  "living-room": {
    width: 5999,
    height: 4000,
    alt: "Słoneczny salon z lnianą sofą, niskim drewnianym stolikiem i częścią jadalnianą",
  },
  loft: {
    width: 2448,
    height: 3696,
    alt: "Loft z surowym stropem, wysoką kotarą i czarnymi krzesłami",
  },
  materials: {
    width: 6720,
    height: 4480,
    alt: "Dłoń wybierająca próbkę na palecie naturalnych materiałów",
  },
  office: {
    width: 5568,
    height: 3712,
    alt: "Gabinet z długim drewnianym biurkiem i oknem z żaluzjami",
  },
} as const;

export type PhotoId = keyof typeof photos;
