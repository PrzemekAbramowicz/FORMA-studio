import { ContactBanner } from "@/components/sections/contact-banner";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { HomeHero } from "@/components/sections/home-hero";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { StudioIntro } from "@/components/sections/studio-intro";
import { pageMetadata } from "@/lib/site";

export const metadata = {
  ...pageMetadata(
    "FORMA Studio",
    "Warszawska pracownia architektury i wnętrz. Poznaj koncepcje mieszkań, domów i przestrzeni komercyjnych.",
    "/",
  ),
  title: { absolute: "FORMA Studio – Architektura i wnętrza" },
};

export default function Home() {
  return (
    <>
      <HomeHero />
      <StudioIntro />
      <FeaturedProjects />
      <Services />
      <Process numbered />
      <ContactBanner number="05" />
    </>
  );
}
