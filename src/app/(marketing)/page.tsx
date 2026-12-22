import { Duo } from "@/components/layout/home/Duo";
import { ExamplesShowcase } from "@/components/layout/home/ExamplesShowcase";
import { HomeHero } from "@/components/layout/home/HomeHero";
import { Offers } from "@/components/layout/home/Offers";
import { ProcessTeaser } from "@/components/layout/home/ProcessTeaser";
import { ClosingPanel } from "@/components/layout/site/ClosingPanel";
import { SiteHeader } from "@/components/layout/site/SiteHeader";
import { StructuredData } from "@/components/ui/StructuredData";
import {
  heroScene,
  homeDuo,
  homeExamples,
  homeHero,
  homeMetadata,
  homeOffers,
  homeProcess,
  homeStructuredData,
} from "@/config/content/home";
import { exampleShots } from "@/config/content/media";
import { arrow, closingPanel, footerContent, mainId, rotatingWords, routes } from "@/config/content/site";

export const metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <SiteHeader current={routes.home} />
      <main id={mainId}>
        <HomeHero content={homeHero} words={rotatingWords} scene={heroScene} arrow={arrow} />
        <Offers content={homeOffers} arrow={arrow} />
        <ExamplesShowcase content={homeExamples} arrow={arrow} shots={exampleShots} />
        <Duo content={homeDuo} arrow={arrow} />
        <ProcessTeaser content={homeProcess} arrow={arrow} />
      </main>
      <ClosingPanel content={closingPanel} words={rotatingWords} footer={footerContent} arrow={arrow} variant="home" />
      <StructuredData data={homeStructuredData} />
    </>
  );
}
