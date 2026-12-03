import type { Parsed } from "./validation";

export interface ClockTime {
  hours: number;
  minutes: number;
  seconds: number;
}

const pad = (value: number) => String(value).padStart(2, "0");

/** Splits a whole number of seconds into hours, minutes and seconds (hours may exceed 24). */
export function splitSeconds(totalSeconds: number): ClockTime {
  const whole = Math.round(Math.abs(totalSeconds));
  return { hours: Math.floor(whole / 3600), minutes: Math.floor((whole % 3600) / 60), seconds: whole % 60 };
}

/** "HH:MM:SS" for a duration in seconds, e.g. 3725 → "01:02:05", 90000 → "25:00:00". */
export function formatHMS(totalSeconds: number): string {
  const { hours, minutes, seconds } = splitSeconds(totalSeconds);
  const sign = totalSeconds < 0 && Math.round(Math.abs(totalSeconds)) > 0 ? "−" : "";
  return `${sign}${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

/** Readable duration, e.g. "2 hours, 5 minutes, 3 seconds". Zero parts are left out. */
export function describeHMS(totalSeconds: number): string {
  const { hours, minutes, seconds } = splitSeconds(totalSeconds);
  const parts = [
    hours ? `${hours} ${hours === 1 ? "hour" : "hours"}` : "",
    minutes ? `${minutes} ${minutes === 1 ? "minute" : "minutes"}` : "",
    seconds ? `${seconds} ${seconds === 1 ? "second" : "seconds"}` : "",
  ].filter(Boolean);
  return parts.length ? parts.join(", ") : "0 seconds";
}

export function toSeconds({ hours, minutes, seconds }: ClockTime): number {
  return hours * 3600 + minutes * 60 + seconds;
}

/** Rounds to at most `digits` decimal places and drops trailing zeros. */
export function roundTo(value: number, digits = 4): string {
  return String(Number(value.toFixed(digits)));
}

/** Parses a 24-hour clock time: "14:30", "9:05", "14:30:15". Hours 0–23. */
export function parse24Hour(raw: string): Parsed<ClockTime> {
  const match = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(raw.trim());
  if (!raw.trim()) return { ok: false, error: "Enter a time, e.g. 14:30." };
  if (!match) return { ok: false, error: "Use the format HH:MM or HH:MM:SS, e.g. 14:30." };
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = Number(match[3] ?? 0);
  if (hours > 23) return { ok: false, error: "Hours must be from 0 to 23." };
  if (minutes > 59 || seconds > 59) return { ok: false, error: "Minutes and seconds must be from 0 to 59." };
  return { ok: true, value: { hours, minutes, seconds } };
}

/** Formats a clock time as 12-hour AM/PM, e.g. 0:30 → "12:30 AM", 12:00 → "12:00 PM". */
export function to12Hour({ hours, minutes, seconds }: ClockTime, withSeconds = false): string {
  const period = hours < 12 ? "AM" : "PM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${pad(minutes)}${withSeconds ? `:${pad(seconds)}` : ""} ${period}`;
}

/** Parses a 12-hour time: "2:30 PM", "12:00 am", "7 pm", "11:45:10 PM". */
export function parse12Hour(raw: string): Parsed<ClockTime> {
  const match = /^(\d{1,2})(?::(\d{2}))?(?::(\d{2}))?\s*([ap])\.?\s*m\.?$/i.exec(raw.trim());
  if (!raw.trim()) return { ok: false, error: "Enter a time, e.g. 2:30 PM." };
  if (!match) return { ok: false, error: "Use the format H:MM AM or H:MM PM, e.g. 2:30 PM." };
  const hour12 = Number(match[1]);
  const minutes = Number(match[2] ?? 0);
  const seconds = Number(match[3] ?? 0);
  if (hour12 < 1 || hour12 > 12) return { ok: false, error: "Hours must be from 1 to 12." };
  if (minutes > 59 || seconds > 59) return { ok: false, error: "Minutes and seconds must be from 0 to 59." };
  const pm = match[4].toLowerCase() === "p";
  const hours = (hour12 % 12) + (pm ? 12 : 0);
  return { ok: true, value: { hours, minutes, seconds } };
}

/** Military time is four digits with no colon: 0:05 → "0005", 14:30 → "1430". */
export function toMilitary({ hours, minutes }: ClockTime): string {
  return `${pad(hours)}${pad(minutes)}`;
}

/** Parses military time: "1430", "0005", also accepts "14:30". 0000–2359. */
export function parseMilitary(raw: string): Parsed<ClockTime> {
  const value = raw.trim().replace(":", "");
  if (!value) return { ok: false, error: "Enter a military time, e.g. 1430." };
  if (!/^\d{4}$/.test(value)) return { ok: false, error: "Military time has four digits, e.g. 0730 or 1430." };
  const hours = Number(value.slice(0, 2));
  const minutes = Number(value.slice(2));
  if (hours > 23) return { ok: false, error: "Hours must be from 00 to 23 (midnight is 0000)." };
  if (minutes > 59) return { ok: false, error: "Minutes must be from 00 to 59." };
  return { ok: true, value: { hours, minutes, seconds: 0 } };
}

/** Parses a duration "H:MM:SS" or "H:MM" (hours may be any size), e.g. lap or race times. */
export function parseDuration(raw: string): Parsed<number> {
  const match = /^(\d{1,4}):(\d{2})(?::(\d{2}))?$/.exec(raw.trim());
  if (!raw.trim()) return { ok: false, error: "Enter a time, e.g. 1:25:30." };
  if (!match) return { ok: false, error: "Use H:MM:SS or H:MM, e.g. 1:25:30." };
  const minutes = Number(match[2]);
  const seconds = Number(match[3] ?? 0);
  if (minutes > 59 || seconds > 59) return { ok: false, error: "Minutes and seconds must be from 0 to 59." };
  return { ok: true, value: Number(match[1]) * 3600 + minutes * 60 + seconds };
}
