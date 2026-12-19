import { Heading, Link, Section, Text } from "react-email";

import type { NotificationContent } from "../services/email-content";
import {
  EMAIL_COLORS,
  EmailLayout,
  emailLink,
  emailText,
} from "./email-layout";

const preserveLines = { ...emailText, whiteSpace: "pre-wrap" } as const;

export function QuoteNotificationEmail({
  content,
}: {
  content: NotificationContent;
}) {
  return (
    <EmailLayout preview={content.title}>
      <Heading
        as="h1"
        style={{ ...emailText, fontSize: "22px", fontWeight: 700 }}
      >
        {content.title}
      </Heading>
      <Text style={emailText}>{content.receivedAt}</Text>
      <Section>
        {content.rows.map((row) => (
          <Text key={row.label} style={preserveLines}>
            <b>{row.label}</b> :{" "}
            {row.isEmail ? (
              <Link href={`mailto:${row.value}`} style={emailLink}>
                {row.value}
              </Link>
            ) : (
              row.value
            )}
          </Text>
        ))}
      </Section>
      {content.estimate ? (
        <Section
          style={{
            borderTop: `1px solid ${EMAIL_COLORS.accent}`,
            paddingTop: "8px",
          }}
        >
          <Text style={{ ...emailText, fontWeight: 700 }}>
            {content.estimate.title}
          </Text>
          <Text style={preserveLines}>{content.estimate.lines.join("\n")}</Text>
        </Section>
      ) : null}
      <Text style={emailText}>{content.footer}</Text>
    </EmailLayout>
  );
}
