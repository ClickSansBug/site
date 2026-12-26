type TextWithLinkProps = {
  text: string;
  /** The part of `text` that becomes a link (e.g. the email address of a message). */
  link: { label: string; href: string };
  linkClassName?: string;
};

/** A sentence in which one part is a link, such as the email of the quote form's failure message. */
export function TextWithLink({ text, link, linkClassName }: TextWithLinkProps) {
  const at = text.indexOf(link.label);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <a href={link.href} className={linkClassName}>
        {link.label}
      </a>
      {text.slice(at + link.label.length)}
    </>
  );
}
