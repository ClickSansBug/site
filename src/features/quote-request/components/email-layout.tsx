import type { ReactNode } from "react";
import { Body, Container, Head, Html, Preview, Text } from "react-email";

/** Colours and font of both emails (clarifications.md › Mise en forme). */
export const EMAIL_COLORS = {
  background: "#f4f3ee",
  text: "#141C17",
  accent: "#5F9C6A",
} as const;

const FONT = "Helvetica, Arial, sans-serif";

export const emailText = {
  color: EMAIL_COLORS.text,
  fontFamily: FONT,
  fontSize: "16px",
  lineHeight: "24px",
  margin: "0 0 16px",
} as const;

export const emailLink = { color: EMAIL_COLORS.accent } as const;

type EmailLayoutProps = { preview: string; children: ReactNode };

/** Plain layout: "CLICKSANSBUG" text logo, 600 px wide at most, no image. */
export function EmailLayout({ preview, children }: EmailLayoutProps) {
  return (
    <Html lang="fr">
      <Head />
      <Preview>{preview}</Preview>
      <Body
        style={{
          backgroundColor: EMAIL_COLORS.background,
          margin: 0,
          padding: "24px 0",
        }}
      >
        <Container style={{ maxWidth: "600px", padding: "0 24px" }}>
          <Text
            style={{
              ...emailText,
              fontSize: "18px",
              letterSpacing: "1px",
              margin: "0 0 24px",
            }}
          >
            CLICK<b>SANS</b>BUG
          </Text>
          {children}
        </Container>
      </Body>
    </Html>
  );
}
