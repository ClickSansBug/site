"use client";

import { Fragment, useEffect, useRef } from "react";

import { QuoteLink } from "@/components/ui/QuoteLink";
import type { howItWorksContent } from "@/config/content/how-it-works";

import { startTrack } from "./track-engine";

type HowItWorksDesktopProps = {
  content: typeof howItWorksContent;
  arrow: string;
};

/** « Comment ça marche » on computer: the six steps on a line that moves sideways (scene CSS: track.css). */
export function HowItWorksDesktop({ content, arrow }: HowItWorksDesktopProps) {
  const trackRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!trackRef.current) return;
    return startTrack(trackRef.current, content.trackProgress.step);
  }, [content.trackProgress.step]);

  const { liveWindow } = content;
  return (
    <div className="hidden desk:block">
      <div className="px-page pt-16 pb-12">
        <h1 className="m-0 text-fs-page-title font-semibold">
          {content.howItWorksTitle.start}{" "}
          <em className="block font-semibold text-green-deep not-italic">
            {content.howItWorksTitle.end}
          </em>
        </h1>
        <p className="mt-5.5 max-w-examples-sub text-fs-examples-sub">
          {content.howItWorksIntro}
        </p>
      </div>
      <section ref={trackRef} className="pr-piste">
        <div className="pr-colle" data-surface="dark">
          <div className="pr-rail">
            {content.steps.map((step, index) => (
              <Fragment key={step.number}>
                <div className="pr-st" data-x={step.x}>
                  <i className="pt" />
                  <span className="nb-m">
                    <span className="nb" aria-hidden="true">
                      {step.number}
                    </span>
                  </span>
                  <div className="tx">
                    <h2>{step.title}</h2>
                    <p>{step.text}</p>
                    {index === content.steps.length - 1 && (
                      <div className="pr-fen" aria-hidden="true">
                        <div className="pr-fen-bar">
                          <i />
                          <i />
                          <i />
                          <span>
                            {liveWindow.prefix}
                            <b className="pr-mot">{liveWindow.word}</b>
                            {liveWindow.suffix}
                          </span>
                        </div>
                        <div className="pr-fen-c">
                          <i />
                          {liveWindow.live}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                {index === 2 &&
                  content.paths.map((path) => (
                    <p
                      key={path.label}
                      className="pr-op"
                      data-x={content.pathsX}
                    >
                      <small>{path.label}</small>
                      {path.text}
                    </p>
                  ))}
              </Fragment>
            ))}
          </div>
          <div className="pr-avance">
            <span className="pr-num">
              {content.trackProgress.step.replace("{n}", "1")}
            </span>
            <span className="barre">
              <i />
            </span>
            <span className="pr-suite">{content.trackProgress.scroll}</span>
            {/* Umami `clic-devis` (clarifications.md › Umami). */}
            <QuoteLink
              location="comment-ca-marche"
              className="pr-fin-lien"
              href={content.trackProgress.quote.href}
            >
              {content.trackProgress.quote.label}
              <span aria-hidden="true">{arrow}</span>
            </QuoteLink>
          </div>
        </div>
      </section>
    </div>
  );
}
