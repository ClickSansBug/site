"use client";

import { useEffect, useRef } from "react";

import type { homeProcess } from "@/config/content/home";
import { DESKTOP_QUERY, REDUCED_MOTION_QUERY } from "@/hooks/use-media-query";
import { cn } from "@/utils/cn";

import { startLayeredDesk, startLayeredPhone } from "./layered-engine";

type ProcessTeaserProps = { content: typeof homeProcess; arrow: string };

const corners = (
  <>
    <i className="ve-corner ve-corner-tl" />
    <i className="ve-corner ve-corner-tr" />
    <i className="ve-corner ve-corner-bl" />
    <i className="ve-corner ve-corner-br" />
  </>
);

/**
 * « Comment ça marche. » on the home page: three steps and a site drawn in
 * layers (scene CSS: styles/scenes/layered.css). Only the displayed layout runs.
 */
export function ProcessTeaser({ content, arrow }: ProcessTeaserProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const desktop = window.matchMedia(DESKTOP_QUERY);
    let stop: () => void = () => {};
    let mode: boolean | null = null;
    const start = () => {
      // Restart only when the layout really changes (computer / phone).
      if (desktop.matches === mode) return;
      mode = desktop.matches;
      stop();
      stop = desktop.matches
        ? startLayeredDesk(section, window.matchMedia(REDUCED_MOTION_QUERY).matches)
        : startLayeredPhone(section);
    };
    start();
    desktop.addEventListener("change", start);
    return () => {
      desktop.removeEventListener("change", start);
      stop();
    };
  }, []);

  const { scene } = content;
  return (
    <section ref={ref} className="ve-sec e1 fixe" aria-labelledby="ve-titre">
      <div className="ve-colle">
        <div className="ve-texte">
          <h2 className="ve-h2" id="ve-titre">
            {content.titleStart} <em>{content.titleEnd}</em>
          </h2>
          <ol className="ve-pas">
            {content.steps.map((step) => (
              <li key={step.link} className={cn(step.link === "vous" && "vous")} data-lien={step.link}>
                <span className="nb">{step.number}</span>
                <b>{step.title}</b>
                <span>
                  <i>{step.text}</i>
                </span>
              </li>
            ))}
          </ol>
          <a className="ve-lien" href={content.details.href}>
            {content.details.label} <span aria-hidden="true">{arrow}</span>
          </a>
        </div>
        <div className="ve-scene" aria-hidden="true">
          <div className="ve-pile">
            <div className="ve-c ve-c0">
              <i className="ancre" />
              <div className="ve-bar">
                <i />
                <i />
                <i />
                <span>{scene.address}</span>
              </div>
              <div className="ve-enligne">
                <i />
                {scene.live}
              </div>
              {corners}
            </div>
            <div className="ve-c ve-c1">
              <i className="ancre" />
              <div className="ve-code">
                {Array.from({ length: 10 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              {corners}
            </div>
            <div className="ve-c ve-c2">
              <i className="ancre" />
              {[1, 2, 3, 4, 5].map((n) => (
                <i key={n} className={`ve-zone ve-zone-${n}`} />
              ))}
              {corners}
            </div>
            <div className="ve-c ve-c3">
              <i className="ancre" />
              <i className="ve-fond" />
              <i className="ve-trait" />
              <i className="ve-btn" />
              <div className="ve-nuancier">
                <i />
                <i />
                <i />
                <i />
              </div>
              {corners}
            </div>
            <div className="ve-c ve-c4">
              <i className="ancre" />
              <i className="ve-titre ve-titre-1" />
              <i className="ve-titre ve-titre-2" />
              <i className="ve-ligne ve-ligne-1" />
              <i className="ve-ligne ve-ligne-2" />
              <i className="ve-ligne ve-ligne-3" />
              <div className="ve-photo">
                <svg viewBox="0 0 190 168" preserveAspectRatio="none">
                  <rect className="ve-sky" width="190" height="168" />
                  <circle className="ve-sun" cx="140" cy="46" r="16" />
                  <path className="ve-hill" d="M0 168 L64 82 L104 128 L132 100 L190 168Z" />
                  <path className="ve-shade" d="M0 168 L40 124 L74 168Z" />
                </svg>
              </div>
              <i className="ve-ligne ve-ligne-4" />
              <i className="ve-ligne ve-ligne-5" />
              {corners}
            </div>
          </div>
          <svg className="ve-rappels" />
          {scene.labels.map((label) => (
            <div key={label.what} className={cn("ve-etq", label.you && "vous")}>
              <small>{label.who}</small>
              {label.what}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
