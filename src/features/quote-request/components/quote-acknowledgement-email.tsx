import { Link, Text } from "react-email";

import { ACKNOWLEDGEMENT as A } from "../services/email-content";
import { EmailLayout, emailLink, emailText } from "./email-layout";

export function QuoteAcknowledgementEmail() {
  return (
    <EmailLayout preview={A.body}>
      <Text style={emailText}>{A.greeting}</Text>
      <Text style={emailText}>{A.body}</Text>
      <Text style={emailText}>{A.reply}</Text>
      <Text style={emailText}>
        {A.signature[0]}
        <br />
        {A.signature[1]}
        <br />
        <Link href={A.siteUrl} style={emailLink}>
          {A.siteUrl}
        </Link>{" "}
        ·{" "}
        <Link href={`mailto:${A.inbox}`} style={emailLink}>
          {A.inbox}
        </Link>
      </Text>
    </EmailLayout>
  );
}
