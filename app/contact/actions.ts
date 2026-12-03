"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { CONTACT_MIN_SUBMIT_MS, contactSubmissionSchema, type ContactInput } from "@/lib/contact-schema";
import { connectToDatabase } from "@/lib/db";
import { ContactSubmission } from "@/models/contact-submission";
import { createRateLimiter } from "@/lib/rate-limit";

export type ContactActionResult =
  | { status: "success"; message: string }
  | {
      status: "error";
      message: string;
      fieldErrors?: Partial<Record<keyof ContactInput, string[]>>;
    };

const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

const SUCCESS: ContactActionResult = {
  status: "success",
  message: "Thanks for getting in touch. Your message has been sent and we'll reply as soon as we can.",
};

async function getClientIp(): Promise<string> {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown";
}

export async function sendContactMessage(submission: unknown): Promise<ContactActionResult> {
  const parsed = contactSubmissionSchema.safeParse(submission);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please correct the highlighted fields and try again.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const { website, startedAt, ...message } = parsed.data;

  // Honeypot filled: almost certainly a bot. Pretend success so it learns nothing.
  if (website.length > 0) return SUCCESS;

  if (Date.now() - startedAt < CONTACT_MIN_SUBMIT_MS) {
    return {
      status: "error",
      message: "That was very quick. Please wait a few seconds and send your message again.",
    };
  }

  const { allowed } = limiter.check(await getClientIp());
  if (!allowed) {
    return {
      status: "error",
      message: "You've sent several messages in a short time. Please try again in a few minutes.",
    };
  }

  const connection = await connectToDatabase();
  if (!connection) {
    return {
      status: "error",
      message: "Sorry, the contact form isn't available right now. Please try again later.",
    };
  }

  try {
    await ContactSubmission.create(message);
  } catch (error) {
    console.error("Contact form: failed to save submission.", error instanceof Error ? error.message : error);
    return {
      status: "error",
      message: "Sorry, we couldn't send your message. Please try again in a few minutes.",
    };
  }

  return SUCCESS;
}
