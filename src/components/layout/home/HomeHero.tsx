import { QuoteLink } from "@/components/ui/QuoteLink";
import { RotatingWord } from "@/components/ui/RotatingWord";
import type { homeHero } from "@/config/content/home";

import type { RotatingWordsContent } from "../site/ClosingPanel";
import type { HeroEngineContent } from "./hero-engine";
import { HeroScene } from "./HeroScene";
import { PriceCounter } from "./PriceCounter";

type HomeHeroProps = {
  content: typeof homeHero;
  words: RotatingWordsContent;
  scene: HeroEngineContent;
  arrow: string;
};

/** Top of the home page: title with the rotating trade, promise, quote link, drawn computer. */
export function HomeHero({ content, words, scene, arrow }: HomeHeroProps) {
  const { promise } = content;
  return (
    <section
      className="px-4.5 pt-7.5 pb-9 desk:grid desk:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] desk:grid-rows-[1fr_auto_auto_auto_1fr] desk:gap-x-(--spacing-hero-gap) desk:pt-0 desk:pr-6 desk:pb-6 desk:pl-page" // integration-allow: hero grid of the design (1.6fr / 1fr, rows 1fr auto auto auto 1fr)
    >
      <h1 className="rise m-0 text-fs-hero-title-phone font-bold desk:relative desk:top-(--spacing-hero-shift) desk:col-start-1 desk:row-start-2 desk:self-end desk:text-fs-hero-title">
        {content.titleStart}{" "}
        <span className="block desk:whitespace-nowrap">
          {content.titleLine2Start}{" "}
          <RotatingWord
            words={words.words}
            screenReaderWord={words.screenReaderWord}
            intervalMs={words.intervalMs}
            swapDelayMs={words.swapDelayMs}
            className="word-highlight"
          />
          {content.titleEnd}
        </span>
      </h1>
      <p className="rise rise-1 mt-3 text-fs-hero-sub-phone text-ink desk:relative desk:top-(--spacing-hero-shift) desk:col-start-1 desk:row-start-3 desk:mt-8.5 desk:max-w-hero-sub desk:text-fs-hero-sub">
        <strong className="font-semibold desk:mb-2 desk:block desk:text-fs-hero-promise desk:font-bold">
          {promise.fromStart}
          <PriceCounter
            value={promise.price}
            to={content.priceCount.to}
            durationMs={content.priceCount.durationMs}
            delayMs={content.priceCount.delayMs}
            className="text-green-deep not-italic tabular-nums"
          />
          {promise.fromEnd}
          {promise.separator}
          {promise.delayStart}
          <i className="text-green-deep not-italic tabular-nums">
            {promise.delay}
          </i>
          {promise.delayEnd}
          {promise.end}
        </strong>
        {content.rest}
      </p>
      {/* Umami `clic-devis`, emplacement hero (clarifications.md › Umami). */}
      <QuoteLink
        location="hero"
        href={content.cta.href}
        className="rise rise-2 group mt-5 inline-flex items-baseline gap-2.5 border-b-2 border-brand pb-1 text-fs-hero-cta-phone font-semibold text-ink no-underline desk:relative desk:top-(--spacing-hero-shift) desk:col-start-1 desk:row-start-4 desk:mt-9.5 desk:flex desk:self-start desk:justify-self-start desk:text-fs-hero-cta"
      >
        {content.cta.label}{" "}
        <span
          aria-hidden="true"
          className="block text-brand transition-transform duration-300 ease-spring group-active:translate-x-1.5 desk:group-hover:translate-x-1.5"
        >
          {arrow}
        </span>
      </QuoteLink>
      <div
        aria-hidden="true"
        className="hero-scene o-scene o-epais rise rise-3 mt-6.5 desk:col-start-2 desk:row-span-5 desk:row-start-1 desk:mt-6 desk:grid desk:place-items-center desk:rounded-panel"
      >
        <HeroScene content={scene} />
      </div>
    </section>
  );
}
