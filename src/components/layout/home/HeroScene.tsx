"use client";

import { useEffect, useRef } from "react";

import { REDUCED_MOTION_QUERY } from "@/hooks/use-media-query";

import { type HeroEngineContent, startHeroScene } from "./hero-engine";

/** The drawn computer in which a site builds itself (decorative, hidden from screen readers). */
export function HeroScene({ content }: { content: HeroEngineContent }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!host.current) return;
    return startHeroScene(host.current, content, window.matchMedia(REDUCED_MOTION_QUERY).matches);
  }, [content]);
  return <div ref={host} className="fenetre ordi" />;
}
