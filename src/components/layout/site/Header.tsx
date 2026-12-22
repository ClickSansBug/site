"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Logo } from "@/components/ui/Logo";
import { DESKTOP_QUERY } from "@/hooks/use-media-query";
import { useScrollEffect } from "@/hooks/use-scroll-effect";
import { cn } from "@/utils/cn";

import { PhoneMenu, type PhoneMenuContent } from "./PhoneMenu";

type Link = { label: string; href: string };

export type HeaderProps = {
  logo: { parts: readonly [string, string, string]; href: string };
  nav: Link[];
  quote: Link;
  quoteShort: Link;
  arrow: string;
  skipLink: string;
  menu: PhoneMenuContent;
  /** "Devis" link of the phone header (absent on the legal notice and the 404 page). */
  showQuoteShort?: boolean;
  /** Inner pages: opaque header on computer (pages-ordi.css). */
  solidOnDesktop?: boolean;
  /** Id of the main content, target of the skip link. */
  mainId: string;
  /** Public URL of the current page. */
  current?: string;
};

export function Header({
  logo,
  nav,
  quote,
  quoteShort,
  arrow,
  skipLink,
  menu,
  showQuoteShort = true,
  solidOnDesktop = false,
  mainId,
  current,
}: HeaderProps) {
  const pathname = current ?? "";
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [stuck, setStuck] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Shadow as soon as the page scrolls; the quote button fades out when the
  // closing panel (#contact) reaches 60 % of the screen (accueil-telephone-v2.js).
  const updateScroll = useCallback(() => {
    setStuck(window.scrollY > 4);
    const contact = document.getElementById("contact");
    setAtContact(contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.6 : false);
  }, []);
  useScrollEffect(updateScroll);

  const toggleMenu = useCallback((open: boolean) => {
    const bottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
    // The panel starts under the header (--menu-haut of menu-tel-v1.js).
    document.documentElement.style.setProperty("--menu-top", `${bottom}px`);
    setMenuOpen(open);
  }, []);

  // Escape closes, 1024 px and wider closes, the page is locked while open (menu-tel-v1.js).
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") toggleMenu(false);
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onWidth = () => {
      if (desktop.matches) toggleMenu(false);
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWidth);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWidth);
    };
  }, [toggleMenu]);

  const wasOpen = useRef(false);
  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", menuOpen);
    // Focus goes back to the Menu button when the menu closes (clarifications.md › Accessibilité).
    if (wasOpen.current && !menuOpen) menuButtonRef.current?.focus();
    wasOpen.current = menuOpen;
  }, [menuOpen]);

  return (
    <>
      <a
        href={`#${mainId}`}
        className="text-fs-header-cta bg-night text-cream rounded-button fixed top-3 left-3 z-100 -translate-y-24 px-4 py-2.75 font-semibold no-underline focus-visible:translate-y-0"
      >
        {skipLink}
      </a>
      <header
        ref={headerRef}
        className={cn(
          "border-ink/10 bg-paper/94 backdrop-blur-header sticky top-0 z-50 flex h-16 items-center gap-4.5 border-b px-4.5 transition-shadow duration-300 ease-standard desk:h-18 desk:gap-0 desk:px-page",
          solidOnDesktop && "desk:bg-paper desk:z-20",
          menuOpen && "z-91",
          stuck && "shadow-header-stuck",
        )}
      >
        <Logo parts={logo.parts} href={logo.href} className="mr-auto" />
        <nav className="mr-8.5 hidden gap-7.5 desk:flex">
          {nav.map((link) => {
            const isCurrent = pathname === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isCurrent ? "page" : undefined}
                className="text-fs-nav text-ink relative block font-medium no-underline after:absolute after:inset-x-0 after:-bottom-1.25 after:h-0.5 after:origin-left after:scale-x-0 after:bg-green after:transition-transform after:duration-350 after:ease-in-out-sharp hover:after:scale-x-100 current-page:after:scale-x-100"
              >
                {link.label}
              </a>
            );
          })}
        </nav>
        {showQuoteShort && (
          <a
            href={quoteShort.href}
            className={cn(
              "text-fs-header-phone border-brand block border-b-(length:--spacing-line) pb-0.5 font-semibold no-underline transition-opacity duration-300 ease-standard desk:hidden",
              atContact && "pointer-events-none opacity-0",
            )}
          >
            {quoteShort.label}
            <span aria-hidden="true" className="text-brand ml-1">
              {arrow}
            </span>
          </a>
        )}
        <a
          href={quote.href}
          className={cn(
            "group text-fs-header-cta bg-night text-cream rounded-button hover:bg-green hover:text-night hidden gap-2.5 px-4 py-2.75 font-semibold no-underline transition duration-300 ease-standard desk:inline-flex",
            atContact && "pointer-events-none opacity-0",
          )}
        >
          {quote.label}{" "}
          <span
            aria-hidden="true"
            className="text-green group-hover:text-night block transition duration-300 ease-spring group-hover:translate-x-1"
          >
            {arrow}
          </span>
        </a>
        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu-telephone"
          onClick={() => toggleMenu(!menuOpen)}
          className={cn(
            "text-fs-header-phone flex cursor-pointer items-center gap-1.75 border-0 bg-transparent p-0 font-medium desk:hidden",
            !showQuoteShort && "ml-auto",
          )}
        >
          {menuOpen ? menu.close : menu.open}{" "}
          <i
            aria-hidden="true"
            className={cn(
              "grid gap-1 not-italic before:block before:h-line before:w-4 before:bg-current before:transition-all before:duration-300 before:ease-standard after:ml-auto after:block after:h-line after:w-2.5 after:bg-current after:transition-all after:duration-300 after:ease-standard",
              menuOpen && "before:translate-y-(--spacing-burger) before:rotate-45 after:w-4 after:-translate-y-(--spacing-burger) after:-rotate-45",
            )}
          />
        </button>
      </header>
      <PhoneMenu id="menu-telephone" open={menuOpen} content={menu} arrow={arrow} pathname={pathname} onNavigate={() => toggleMenu(false)} />
    </>
  );
}
