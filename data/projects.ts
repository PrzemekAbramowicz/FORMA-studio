import type { Project } from "@/types/project";

export const projects = [
  {
    slug: "apartament-mokotow",
    name: "Apartament Mokotów",
    location: "Warszawa, Mokotów",
    category: "Mieszkania",
    property: "Apartament",
    area: 112,
    style: "Współczesny minimalizm",
    intro: "Jasne wnętrze, w którym codzienność skupia się wokół wspólnego stołu.",
    concept:
      "Otwarta strefa dzienna łączy odpoczynek, gotowanie i posiłki. Niskie meble zostawiają swobodny widok na całe pomieszczenie, a zabudowa porządkuje przejście między przedpokojem i kuchnią. Wieczorem światło można dostosować osobno w każdej części wnętrza.",
    materials:
      "Matowy dąb, len i mineralny tynk budują spokojne tło. W kuchni kamień w jasnym odcieniu biegnie od blatu do ściany, dzięki czemu duże powierzchnie zachowują jednolity rysunek.",
    cover: "living-room",
    gallery: [
      { photo: "living-room", caption: "Strefa dzienna otwarta na jadalnię" },
      { photo: "kitchen-02", caption: "Kamień i gładkie fronty w zabudowie kuchennej" },
      { photo: "bedroom", caption: "Naturalne tkaniny w strefie odpoczynku" },
      { photo: "materials", caption: "Próbki do palety materiałowej" },
    ],
  },
  {
    slug: "dom-pod-warszawa",
    name: "Dom pod Warszawą",
    location: "Konstancin-Jeziorna",
    category: "Domy",
    property: "Dom jednorodzinny",
    area: 218,
    style: "Naturalne materiały",
    intro: "Dom otwarty na ogród, z głębokim okapem i ciepłym drewnem.",
    concept:
      "Strefę dzienną skierowaliśmy ku ogrodowi. Głęboki okap osłania taras przed letnim słońcem, a szerokie przejście między kuchnią i częścią wypoczynkową ułatwia życie domowe także wtedy, gdy taras jest zamknięty.",
    materials:
      "Jasne płyty elewacyjne zestawiliśmy z drewnem w partiach osłoniętych od deszczu. We wnętrzu drewniana zabudowa i kamienne powierzchnie powtarzają rytm elewacji.",
    cover: "house-02",
    gallery: [
      { photo: "house-02", caption: "Bryła z wysuniętym piętrem" },
      { photo: "house", caption: "Inspiracja detalem drewnianych przesłon" },
      { photo: "kitchen", caption: "Referencja dla otwartej kuchni z dębem" },
      { photo: "materials", caption: "Dobór wykończeń o ciepłej tonacji" },
    ],
  },
  {
    slug: "apartament-powisle",
    name: "Apartament Powiśle",
    location: "Warszawa, Powiśle",
    category: "Mieszkania",
    property: "Apartament",
    area: 94,
    style: "Modern classic",
    intro: "Parkiet w jodełkę i szlachetny kamień w mieszkaniu o miejskim charakterze.",
    concept:
      "Projekt opiera się na osi prowadzącej od wejścia ku oknom. Wyspa rozdziela kuchnię i jadalnię, zachowując szerokie przejście i widok przez całą strefę dzienną.",
    materials:
      "Kamień o wyraźnym użyleniu, parkiet w jodełkę i matowe powierzchnie zabudowy nadają wnętrzu rytm. Detale metalowe powtarzają się punktowo w oświetleniu i uchwytach.",
    cover: "cta",
    gallery: [
      { photo: "cta", caption: "Kamienna wyspa i parkiet w jodełkę" },
      { photo: "kitchen-02", caption: "Inspiracja zestawieniem kamienia i gładkiej zabudowy" },
      { photo: "bathroom", caption: "Ciemniejsza paleta w strefie kąpielowej" },
      { photo: "bedroom", caption: "Miękkie tkaniny i rozproszone światło" },
    ],
  },
  {
    slug: "japandi-residence",
    name: "Japandi Residence",
    location: "Warszawa, Żoliborz",
    category: "Mieszkania",
    property: "Mieszkanie",
    area: 76,
    style: "Japandi",
    intro: "Proste formy i miękkie światło w mieszkaniu zaprojektowanym do odpoczynku.",
    concept:
      "W sypialni światło boczne wydobywa fakturę ściany, a łagodne oświetlenie przy łóżku pozwala wieczorem wyciszyć przestrzeń. W części dziennej ograniczyliśmy liczbę wolnostojących mebli, pozostawiając czytelne przejścia.",
    materials:
      "Olejowane drewno, bawełna, len i ceramika tworzą paletę bliskich sobie tonów. Próbki zestawialiśmy w naturalnym świetle, aby zachować ich spójność w ciągu dnia.",
    cover: "bedroom",
    gallery: [
      { photo: "bedroom", caption: "Sypialnia ze światłem bocznym" },
      { photo: "living-room", caption: "Referencja dla niskich mebli i jasnych tkanin" },
      { photo: "materials", caption: "Paleta drewna, kamienia i ceramiki" },
      { photo: "kitchen", caption: "Ciepła tonacja drewna w zabudowie" },
    ],
  },
  {
    slug: "contemporary-office",
    name: "Contemporary Office",
    location: "Warszawa, Wola",
    category: "Komercyjne",
    property: "Biuro",
    area: 156,
    style: "Współczesna przestrzeń pracy",
    intro: "Biuro skupione na komforcie pracy, z miejscem na rozmowę i pracę w ciszy.",
    concept:
      "Stanowiska wymagające skupienia znajdują się przy świetle dziennym. Kuchnia i stół do rozmów przejmują ruch w centralnej części biura, a cichsze pomieszczenia odsuwają się od głównego przejścia.",
    materials:
      "Drewniane blaty ocieplają przestrzeń, a miękkie osłony okienne pozwalają kontrolować odblaski. Tkaniny i panele o matowych wykończeniach ograniczają pogłos w strefach spotkań.",
    cover: "office",
    gallery: [
      { photo: "office", caption: "Stanowiska pracy przy świetle dziennym" },
      { photo: "loft", caption: "Inspiracja dla wspólnego stołu i osłon akustycznych" },
      { photo: "cta", caption: "Referencja dla kuchni w części wspólnej" },
      { photo: "materials", caption: "Próbki wykończeń strefy spotkań" },
    ],
  },
  {
    slug: "urban-loft",
    name: "Urban Loft",
    location: "Warszawa, Praga-Północ",
    category: "Mieszkania",
    property: "Loft",
    area: 103,
    style: "Industrialny minimalizm",
    intro: "Surowy strop, stal i tkaniny w otwartym wnętrzu o przemysłowych proporcjach.",
    concept:
      "Wysokość pomieszczeń pozwoliła zachować otwarty plan. Kotara wydziela bardziej prywatną część bez stawiania stałej przegrody. Miejscowe oświetlenie podkreśla stół i strefę odpoczynku po zmroku.",
    materials:
      "Beton i stal pozostają widoczne w górnych partiach wnętrza. Przy podłodze kontrastują z drewnem i ciężkimi tkaninami, które poprawiają również akustykę.",
    cover: "loft",
    gallery: [
      { photo: "loft", caption: "Wysoki strop i długa kotara przy stole" },
      { photo: "bathroom", caption: "Ciemny kamień i widoczny rysunek drewna" },
      { photo: "cta", caption: "Referencja dla czarnych opraw i otwartego układu" },
      { photo: "hero", caption: "Inspiracja zestawieniem drewna i kamienia" },
    ],
  },
] as const satisfies readonly Project[];
