import {
  addDays,
  addMilliseconds,
  addMonths,
  addWeeks,
  addYears,
  differenceInCalendarDays,
  differenceInMonths,
  format,
  getDayOfYear,
  getISOWeek,
  isLeapYear,
  startOfDay,
} from "date-fns";

/** All calculations use the user's local timezone (the browser's). */

export function formatLongDate(date: Date): string {
  return format(date, "EEEE, MMMM d, yyyy");
}

export function formatDateTime(date: Date): string {
  return format(date, "EEEE, MMMM d, yyyy 'at' h:mm:ss a");
}

const plural = (count: number, word: string) => `${count} ${Math.abs(count) === 1 ? word : `${word}s`}`;
export { plural };

/* ----------------------------- Days between ----------------------------- */

export interface DaysBetweenResult {
  days: number;
  weeks: number;
  remainderDays: number;
  /** True when the end date is before the start date (the result is still positive). */
  reversed: boolean;
}

/**
 * Calendar days between two dates (DST-safe: counts dates, not 24-hour blocks).
 * With `includeEnd`, both the start and end dates are counted.
 */
export function daysBetween(start: Date, end: Date, includeEnd = false): DaysBetweenResult {
  const raw = differenceInCalendarDays(end, start);
  const reversed = raw < 0;
  const days = Math.abs(raw) + (includeEnd ? 1 : 0);
  return { days, weeks: Math.floor(days / 7), remainderDays: days % 7, reversed };
}

/* ------------------------------ Date maths ------------------------------ */

export interface DateAmount {
  years?: number;
  months?: number;
  weeks?: number;
  days?: number;
}

/**
 * Adds (sign 1) or subtracts (sign -1) calendar units. Months clamp to the
 * month end, e.g. Jan 31 + 1 month = Feb 28 (or Feb 29 in a leap year).
 */
export function shiftDate(date: Date, amount: DateAmount, sign: 1 | -1): Date {
  let result = addYears(date, sign * (amount.years ?? 0));
  result = addMonths(result, sign * (amount.months ?? 0));
  result = addWeeks(result, sign * (amount.weeks ?? 0));
  return addDays(result, sign * (amount.days ?? 0));
}

export interface TimeAmount {
  days?: number;
  hours?: number;
  minutes?: number;
  seconds?: number;
}

/**
 * Adds or subtracts days (calendar days: the clock time stays the same across
 * DST changes) and then hours, minutes and seconds (elapsed time).
 */
export function shiftDateTime(start: Date, amount: TimeAmount, sign: 1 | -1): Date {
  const afterDays = addDays(start, sign * (amount.days ?? 0));
  const ms = ((amount.hours ?? 0) * 3600 + (amount.minutes ?? 0) * 60 + (amount.seconds ?? 0)) * 1000;
  return addMilliseconds(afterDays, sign * ms);
}

/* --------------------------------- Age ---------------------------------- */

export interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  totalDays: number;
}

/** Exact age from `from` to `to` (to must not be earlier). Feb 29 birthdays age on Feb 28 in common years. */
export function ageBetween(from: Date, to: Date): AgeResult | null {
  const start = startOfDay(from);
  const end = startOfDay(to);
  if (end < start) return null;
  // Whole months first (month ends count as complete, so Feb 29 → Feb 28 next year is 12 months).
  const totalMonths = differenceInMonths(end, start);
  const afterMonths = addMonths(start, totalMonths);
  const totalDays = differenceInCalendarDays(end, start);
  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    days: differenceInCalendarDays(end, afterMonths),
    totalMonths,
    totalWeeks: Math.floor(totalDays / 7),
    totalDays,
  };
}

/* ------------------------------- Birthday ------------------------------- */

function birthdayInYear(birth: Date, year: number): Date {
  const isLeapDay = birth.getMonth() === 1 && birth.getDate() === 29;
  if (isLeapDay && !isLeapYear(new Date(year, 0, 1))) return new Date(year, 1, 28);
  return new Date(year, birth.getMonth(), birth.getDate());
}

/** The next birthday on or after today, and the age the person turns on it. */
export function nextBirthday(birth: Date, now: Date): { date: Date; turning: number; isToday: boolean } | null {
  const today = startOfDay(now);
  if (startOfDay(birth) > today) return null;
  let date = birthdayInYear(birth, today.getFullYear());
  if (date < today) date = birthdayInYear(birth, today.getFullYear() + 1);
  return {
    date,
    turning: date.getFullYear() - birth.getFullYear(),
    isToday: differenceInCalendarDays(date, today) === 0,
  };
}

/* ------------------------------- Countdown ------------------------------ */

export interface CountdownParts {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** True when the target is now or in the past. */
  past: boolean;
}

/** Splits the time remaining until `target` into days, hours, minutes and seconds. */
export function countdownParts(target: Date, now: Date): CountdownParts {
  const totalMs = target.getTime() - now.getTime();
  const remaining = Math.max(0, Math.floor(totalMs / 1000));
  return {
    totalMs,
    days: Math.floor(remaining / 86400),
    hours: Math.floor((remaining % 86400) / 3600),
    minutes: Math.floor((remaining % 3600) / 60),
    seconds: remaining % 60,
    past: totalMs <= 0,
  };
}

/* ----------------------------- Business days ---------------------------- */

export interface WeekendDays {
  saturday: boolean;
  sunday: boolean;
}

function isExcluded(date: Date, weekend: WeekendDays): boolean {
  const day = date.getDay();
  return (day === 6 && weekend.saturday) || (day === 0 && weekend.sunday);
}

/** Working days from start to end, counting both dates. Excludes the chosen weekend days. */
export function countBusinessDays(start: Date, end: Date, weekend: WeekendDays): number {
  const [from, to] = start <= end ? [startOfDay(start), startOfDay(end)] : [startOfDay(end), startOfDay(start)];
  const total = differenceInCalendarDays(to, from) + 1;
  let count = 0;
  for (let offset = 0; offset < total; offset++) {
    if (!isExcluded(addDays(from, offset), weekend)) count++;
  }
  return count;
}

/** Moves `days` working days forwards (sign 1) or backwards (sign -1), skipping excluded days. */
export function addBusinessDays(start: Date, days: number, sign: 1 | -1, weekend: WeekendDays): Date {
  let date = startOfDay(start);
  let remaining = days;
  while (remaining > 0) {
    date = addDays(date, sign);
    if (!isExcluded(date, weekend)) remaining--;
  }
  return date;
}

/* ------------------------------ Day details ----------------------------- */

export function dayDetails(date: Date) {
  return {
    weekday: format(date, "EEEE"),
    dayOfYear: getDayOfYear(date),
    isoWeek: getISOWeek(date),
    daysInYear: isLeapYear(date) ? 366 : 365,
  };
}

/** Days from `from` to `to` in calendar days; positive when `to` is later. */
export function calendarDaysFrom(from: Date, to: Date): number {
  return differenceInCalendarDays(to, from);
}

export { addDays, startOfDay };
