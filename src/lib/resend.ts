import "server-only";

import { Resend } from "resend";

import { env } from "@/config/env";

/** Single Resend client for the whole site. */
export const resend = new Resend(env.RESEND_API_KEY);
