import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/utils/cn";

type Link = { label: string; href: string };

export type SiteFooterContent = {
  logoParts: readonly [string, string, string];
  nav: Link[];
  team: string;
  email: Link;
  instagram: Link & { ariaLabel: string };
  legal: Link;
};

type SiteFooterProps = {
  content: SiteFooterContent;
  /**
   * Phone footer: "home" (team, Instagram, legal notice), "inner" (team,
   * email, Instagram, legal notice) or "annex" (Instagram icon and legal notice
   * on one line: legal notice and 404 page), as in the phone pages of the design.
   */
  phoneVariant: "home" | "inner" | "annex";
  className?: string;
};

/**
 * Footer stored at the bottom of the black panel (i7-pied). On computer, the one
 * of the home page on every page (clarifications.md, FI 2nd session Q3).
 */
export function SiteFooter({ content, phoneVariant, className }: SiteFooterProps) {
  const external = { target: "_blank", rel: "noopener" } as const;
  return (
    <div
      className={cn(
        "border-cream/16 mt-10 border-t pt-6.5 desk:col-span-full desk:mt-20 desk:flex desk:items-center desk:gap-12",
        className,
      )}
    >
      <Logo parts={content.logoParts} variant="footer" />
      <nav
        className={cn(
          "mt-4.5 flex flex-wrap gap-x-5.5 desk:mt-0 desk:mr-auto desk:gap-7",
          phoneVariant === "annex" ? "gap-y-2" : "gap-y-3",
        )}
      >
        {content.nav.map((link) => (
          <a key={link.href} href={link.href} className="text-fs-footer-nav text-cream block font-semibold no-underline">
            {link.label}
          </a>
        ))}
      </nav>
      {/* Phone */}
      {phoneVariant === "annex" ? (
        <p className="text-fs-footer-small mt-5.5 flex items-center gap-4.5 desk:hidden">
          <a href={content.instagram.href} {...external} aria-label={content.instagram.ariaLabel} className="text-cream inline-flex underline">
            <InstagramIcon className="size-5.5" />
          </a>
          <a href={content.legal.href} className="text-cream underline">
            {content.legal.label}
          </a>
        </p>
      ) : (
      <p className="text-fs-footer-small mt-5.5 desk:hidden">
        {content.team}
        <br />
        {phoneVariant === "inner" && (
          <>
            <a href={content.email.href} className="text-cream underline">
              {content.email.label}
            </a>
            <br />
          </>
        )}
        <a href={content.instagram.href} {...external} className="text-cream inline-flex items-center gap-2 underline">
          <InstagramIcon className="size-4.5" />
          {content.instagram.label}
        </a>
        <br />
        <a href={content.legal.href} className="text-cream underline">
          {content.legal.label}
        </a>
      </p>
      )}
      {/* Computer */}
      <p className="text-fs-footer-small m-0 hidden items-center gap-5.5 text-right desk:flex">
        <a
          href={content.instagram.href}
          {...external}
          aria-label={content.instagram.ariaLabel}
          className="text-cream hover:text-green flex underline"
        >
          <InstagramIcon className="size-5.5" />
        </a>
        <a href={content.legal.href} className="text-cream block underline">
          {content.legal.label}
        </a>
      </p>
    </div>
  );
}
