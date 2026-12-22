import { cn } from "@/utils/cn";

export type PhoneMenuContent = {
  open: string;
  close: string;
  label: string;
  links: { label: string; href: string }[];
  team: string;
  email: { label: string; href: string };
};

type PhoneMenuProps = {
  id: string;
  open: boolean;
  content: PhoneMenuContent;
  arrow: string;
  pathname: string;
  onNavigate: () => void;
};

const itemDelays = ["", "delay-40", "delay-80", "delay-120", "delay-160"];

/** Black panel of the phone menu (menu-tel-v1). Hidden from 1024 px (clarifications.md, FI Q4). */
export function PhoneMenu({ id, open, content, arrow, pathname, onNavigate }: PhoneMenuProps) {
  return (
    <nav
      id={id}
      aria-label={content.label}
      data-surface="dark"
      className={cn(
        "bg-paper fixed inset-x-0 top-(--menu-top) bottom-0 z-90 flex flex-col px-2.5 pt-4.5 pb-2.5 desk:hidden",
        open
          ? "visible opacity-100 transition-opacity duration-250 ease-standard"
          : "invisible opacity-0 transition-all duration-250 ease-standard",
      )}
    >
      <div
        className={cn(
          "bg-night text-cream rounded-menu flex flex-1 flex-col px-5.5 pt-6.5 pb-6 transition-transform duration-350 ease-out-snap",
          !open && "-translate-y-2.5",
        )}
      >
        <ul className="m-0 list-none p-0">
          {content.links.map((link, index) => (
            <li
              key={link.href}
              className={cn(
                "transition duration-350 ease-out-snap",
                open ? itemDelays[index] : "translate-y-2 opacity-0",
              )}
            >
              <a
                href={link.href}
                onClick={onNavigate}
                aria-current={pathname === link.href ? "page" : undefined}
                className="text-fs-menu-link text-cream current-page:text-green border-cream/14 flex items-baseline justify-between border-b py-3.25 font-bold no-underline"
              >
                {link.label}
                <span aria-hidden="true" className="text-fs-menu-arrow text-green">
                  {arrow}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="text-fs-menu-foot mt-auto pt-5.5">
          {content.team}
          <br />
          <a
            href={content.email.href}
            onClick={onNavigate}
            className="text-cream decoration-green underline decoration-2 underline-offset-5 font-semibold"
          >
            {content.email.label}
          </a>
        </p>
      </div>
    </nav>
  );
}
