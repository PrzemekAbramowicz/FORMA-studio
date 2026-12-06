import { ArrowDown } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { Action, SectionLabel } from "@/components/ui/primitives";
import { HeroMedia } from "./hero-motion";

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <SectionLabel>Pracownia architektury i wnętrz</SectionLabel>
        <h1 id="hero-title" className="display">
          Przestrzeń, która
          <br />
          <em>ma znaczenie.</em>
        </h1>
        <p className="hero-deck">
          Tworzymy wnętrza, w których estetyka spotyka się z codziennym życiem.
        </p>
        <div className="hero-actions">
          <Action href="/realizacje/">Zobacz realizacje</Action>
          <Action href="/o-studiu/" kind="text">
            Poznaj nasze studio
          </Action>
        </div>
      </div>
      <HeroMedia>
        <Photo photo="living-room" priority sizes="(max-width: 760px) 100vw, 55vw" />
      </HeroMedia>
      <div className="hero-foot">
        <a href="#studio">
          <ArrowDown aria-hidden="true" size={16} strokeWidth={1.6} /> Odkryj FORMA Studio
        </a>
        <span>Warszawa, Polska</span>
      </div>
      <div className="hero-caption">
        <span>01</span> Apartament Mokotów
      </div>
    </section>
  );
}
