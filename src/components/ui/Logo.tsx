import { cn } from "@/utils/cn";

type LogoProps = {
  parts: readonly [string, string, string];
  href?: string;
  className?: string;
  /** "header": JetBrains Mono of the header; "footer": bold Schibsted of the closing panel. */
  variant?: "header" | "footer";
};

/** CLICK SANS BUG, the accent on SANS. A link in the header, plain text in the footer. */
export function Logo({ parts, href, className, variant = "header" }: LogoProps) {
  const [start, accent, end] = parts;
  const content = (
    <>
      {start}
      <b className={cn(variant === "header" ? "text-brand font-medium" : "text-green font-bold")}>{accent}</b>
      {end}
    </>
  );
  if (variant === "footer") {
    return <p className={cn("text-fs-footer-logo m-0 font-bold", className)}>{content}</p>;
  }
  return (
    <a href={href} className={cn("text-fs-logo block font-mono font-medium no-underline", className)}>
      {content}
    </a>
  );
}
