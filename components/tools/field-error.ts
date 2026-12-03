import type { Parsed } from "@/lib/tools/validation";

/** Shows a validation error only once the user has typed something. */
export function shownError(raw: string, parsed: Parsed<unknown>): string | undefined {
  return raw.trim() && !parsed.ok ? parsed.error : undefined;
}

/** The first visible error among several fields, for the results message. */
export function firstError(...errors: (string | undefined)[]): string | undefined {
  return errors.find(Boolean);
}
