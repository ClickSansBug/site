import type { contactContent } from "@/config/content/contact";

type NoScriptNoticeProps = {
  content: (typeof contactContent)["noScript"];
  className?: string;
};

/** Shown instead of the send button without JavaScript (clarifications.md › Sans JavaScript). */
export function NoScriptNotice({ content, className }: NoScriptNoticeProps) {
  return (
    <noscript>
      <p className={className}>
        {content.start}
        <a href={content.email.href} className="text-cream underline">
          {content.email.label}
        </a>
        {content.end}
      </p>
    </noscript>
  );
}
