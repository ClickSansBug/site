import "server-only";

import { createElement } from "react";

import { TEAM_INBOX } from "@/config/email";
import { logError } from "@/services/logger";
import { sendEmail } from "@/services/mailer";

import { QuoteAcknowledgementEmail } from "../components/quote-acknowledgement-email";
import { QuoteNotificationEmail } from "../components/quote-notification-email";
import {
  ACKNOWLEDGEMENT_SUBJECT,
  NOTIFICATION_SUBJECT_PREFIX,
} from "../constants";
import type { QuoteRequestData } from "../schemas/quote-request";
import {
  acknowledgementText,
  buildNotificationContent,
  notificationText,
  oneLine,
} from "./email-content";

/**
 * Sends the internal notification, then the acknowledgement to the visitor.
 * Returns false only when the notification failed. A failed acknowledgement
 * is logged (no personal data) and the request still counts as sent.
 */
export async function sendQuoteRequestEmails(
  data: QuoteRequestData,
  receivedAt: Date,
): Promise<boolean> {
  const content = buildNotificationContent(data, receivedAt);
  const notified = await sendEmail("quote-notification", {
    to: TEAM_INBOX,
    replyTo: data.email,
    subject: `${NOTIFICATION_SUBJECT_PREFIX}${oneLine(data.nom)}`,
    react: createElement(QuoteNotificationEmail, { content }),
    text: notificationText(content),
  });
  if (!notified) return false;

  const acknowledged = await sendEmail("quote-acknowledgement", {
    to: data.email,
    replyTo: TEAM_INBOX,
    subject: ACKNOWLEDGEMENT_SUBJECT,
    react: createElement(QuoteAcknowledgementEmail),
    text: acknowledgementText(),
  });
  if (!acknowledged) logError("quote-request: acknowledgement not sent");
  return true;
}
