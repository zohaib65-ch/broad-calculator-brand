import { z } from "zod";

export const CONTACT_MESSAGE_MAX = 5000;

/** Shared by the client form (React Hook Form) and the server action. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your name (at least 2 characters)." })
    .max(100, { message: "Name must be 100 characters or fewer." }),
  email: z
    .email({ message: "Please enter a valid email address." })
    .trim()
    .max(254, { message: "Email must be 254 characters or fewer." }),
  subject: z
    .string()
    .trim()
    .min(3, { message: "Please enter a subject (at least 3 characters)." })
    .max(150, { message: "Subject must be 150 characters or fewer." }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Please enter a message (at least 10 characters)." })
    .max(CONTACT_MESSAGE_MAX, { message: "Message must be 5,000 characters or fewer." }),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** What the browser sends: the form fields plus spam-protection signals. */
export const contactSubmissionSchema = contactSchema.extend({
  /** Honeypot: hidden from people, often filled by bots. Must be empty. */
  website: z.string().max(500),
  /** Timestamp (ms) when the form was rendered, for the minimum time-to-submit check. */
  startedAt: z.number().int().nonnegative(),
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;

export const CONTACT_MIN_SUBMIT_MS = 3000;
