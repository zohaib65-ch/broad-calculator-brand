import { z } from "zod";

/** Result of parsing a raw text input: a value, or an error message for the user. */
export type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

const ok = <T>(value: T): Parsed<T> => ({ ok: true, value });
const fail = <T>(error: string): Parsed<T> => ({ ok: false, error });

function fromZod<T>(result: z.ZodSafeParseResult<T>): Parsed<T> {
  return result.success ? ok(result.data) : fail(result.error.issues[0]?.message ?? "Invalid value.");
}

/** A number typed by the user, with range and (optionally) whole-number checks. */
export function parseNumber(
  raw: string,
  { min, max, integer = false, label = "a number" }: { min: number; max: number; integer?: boolean; label?: string },
): Parsed<number> {
  const message = integer
    ? `Enter a whole number from ${min} to ${max}.`
    : `Enter ${label} from ${min} to ${max}.`;
  const pattern = integer ? /^\d+$/ : /^\d+(\.\d+)?$|^\.\d+$/;
  const schema = z
    .string()
    .trim()
    .min(1, { message: "This field is required." })
    .regex(pattern, { message })
    .transform(Number)
    .pipe(z.number().min(min, { message }).max(max, { message }));
  return fromZod(schema.safeParse(raw));
}

/** A calendar date from an <input type="date"> (YYYY-MM-DD), as local midnight. */
export function parseDate(raw: string): Parsed<Date> {
  const schema = z
    .string()
    .min(1, { message: "Choose a date." })
    .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Enter a valid date." })
    .transform((value) => {
      const [year, month, day] = value.split("-").map(Number);
      const date = new Date(year, month - 1, day);
      // Rejects impossible dates such as 2026-02-30 (which JS would roll over).
      return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? date : null;
    })
    .pipe(z.date({ message: "Enter a valid date." }));
  return fromZod(schema.safeParse(raw));
}

/** A clock time from an <input type="time"> (HH:MM or HH:MM:SS, 24-hour). */
export function parseTimeOfDay(raw: string): Parsed<{ hours: number; minutes: number; seconds: number }> {
  const match = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(raw.trim());
  if (!raw.trim()) return fail("Choose a time.");
  if (!match) return fail("Enter a valid time.");
  const [hours, minutes, seconds = 0] = [Number(match[1]), Number(match[2]), Number(match[3] ?? 0)];
  if (hours > 23 || minutes > 59 || seconds > 59) return fail("Enter a valid time.");
  return ok({ hours, minutes, seconds });
}

/** Combines a parsed date and an optional time of day into one local Date. */
export function combineDateTime(date: Date, time?: { hours: number; minutes: number; seconds: number }): Date {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    time?.hours ?? 0,
    time?.minutes ?? 0,
    time?.seconds ?? 0,
  );
}
