import "server-only";

import type { ReactElement } from "react";

import { EMAIL_SENDER } from "@/config/email";
import { resend } from "@/lib/resend";
import { describeError, logError } from "@/services/logger";

export type EmailMessage = {
  to: string;
  replyTo: string;
  subject: string;
  react: ReactElement;
  text: string;
};

/**
 * Sends one email through Resend. Never throws: returns `false` and logs the
 * failure (error name and status code only, no address, no content).
 * `kind` names the email in the logs.
 */
export async function sendEmail(
  kind: string,
  message: EmailMessage,
): Promise<boolean> {
  try {
    const { error } = await resend.emails.send({
      from: EMAIL_SENDER,
      to: message.to,
      replyTo: message.replyTo,
      subject: message.subject,
      react: message.react,
      text: message.text,
    });
    if (error) {
      logError("email: send failed", {
        email: kind,
        reason: error.name,
        status: error.statusCode ?? undefined,
      });
      return false;
    }
    return true;
  } catch (error) {
    logError("email: send failed", {
      email: kind,
      reason: describeError(error),
    });
    return false;
  }
}
