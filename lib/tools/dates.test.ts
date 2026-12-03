import { describe, expect, it } from "vitest";
import {
  addBusinessDays,
  ageBetween,
  calendarDaysFrom,
  countBusinessDays,
  countdownParts,
  dayDetails,
  daysBetween,
  nextBirthday,
  shiftDate,
  shiftDateTime,
} from "./dates";
import { parseDate } from "./validation";

const d = (y: number, m: number, day: number, h = 0, min = 0) => new Date(y, m - 1, day, h, min);
const weekend = { saturday: true, sunday: true };

describe("parseDate", () => {
  it("accepts real dates and rejects impossible ones", () => {
    expect(parseDate("2024-02-29").ok).toBe(true);
    expect(parseDate("2026-02-29").ok).toBe(false);
    expect(parseDate("2026-04-31").ok).toBe(false);
    expect(parseDate("").ok).toBe(false);
  });
});

describe("daysBetween", () => {
  it("counts calendar days, optionally including the end date", () => {
    expect(daysBetween(d(2026, 1, 1), d(2026, 12, 31))).toMatchObject({ days: 364, weeks: 52, remainderDays: 0 });
    expect(daysBetween(d(2026, 1, 1), d(2026, 12, 31), true).days).toBe(365);
  });

  it("handles leap years", () => {
    expect(daysBetween(d(2024, 2, 28), d(2024, 3, 1)).days).toBe(2);
    expect(daysBetween(d(2026, 2, 28), d(2026, 3, 1)).days).toBe(1);
  });

  it("is not affected by DST changes", () => {
    expect(daysBetween(d(2026, 3, 7), d(2026, 3, 9)).days).toBe(2);
    expect(daysBetween(d(2026, 10, 31), d(2026, 11, 2)).days).toBe(2);
  });

  it("flags reversed dates and returns zero for the same date", () => {
    expect(daysBetween(d(2026, 5, 10), d(2026, 5, 1))).toMatchObject({ days: 9, reversed: true });
    expect(daysBetween(d(2026, 5, 10), d(2026, 5, 10)).days).toBe(0);
  });
});

describe("shiftDate", () => {
  it("clamps month ends", () => {
    expect(shiftDate(d(2026, 1, 31), { months: 1 }, 1)).toEqual(d(2026, 2, 28));
    expect(shiftDate(d(2024, 1, 31), { months: 1 }, 1)).toEqual(d(2024, 2, 29));
    expect(shiftDate(d(2024, 2, 29), { years: 1 }, 1)).toEqual(d(2025, 2, 28));
  });

  it("subtracts mixed units", () => {
    expect(shiftDate(d(2026, 3, 15), { years: 1, months: 2, weeks: 1, days: 3 }, -1)).toEqual(d(2025, 1, 5));
  });
});

describe("shiftDateTime across DST", () => {
  it("adding 1 day keeps the clock time (23 real hours in spring)", () => {
    expect(shiftDateTime(d(2026, 3, 7, 12), { days: 1 }, 1)).toEqual(d(2026, 3, 8, 12));
  });

  it("adding 24 hours adds elapsed time, so the clock moves forward an hour", () => {
    expect(shiftDateTime(d(2026, 3, 7, 12), { hours: 24 }, 1)).toEqual(d(2026, 3, 8, 13));
  });

  it("subtracts minutes across midnight", () => {
    expect(shiftDateTime(d(2026, 1, 1, 0, 10), { minutes: 30 }, -1)).toEqual(d(2025, 12, 31, 23, 40));
  });
});

describe("ageBetween", () => {
  it("returns years, months and days plus totals", () => {
    expect(ageBetween(d(1990, 5, 15), d(2026, 12, 3))).toEqual({
      years: 36,
      months: 6,
      days: 18,
      totalMonths: 438,
      totalWeeks: 1907,
      totalDays: 13351,
    });
  });

  it("handles month ends and leap-day birthdays", () => {
    // Jan 31 → Feb 29 is one full month: Feb 29 is that month's last day.
    expect(ageBetween(d(2000, 1, 31), d(2000, 2, 29))).toMatchObject({ years: 0, months: 1, days: 0, totalDays: 29 });
    expect(ageBetween(d(2000, 2, 29), d(2001, 2, 28))).toMatchObject({ years: 1, months: 0, days: 0 });
  });

  it("returns zero on the same day and null for a future birth date", () => {
    expect(ageBetween(d(2026, 1, 1), d(2026, 1, 1))).toMatchObject({ years: 0, months: 0, days: 0, totalDays: 0 });
    expect(ageBetween(d(2027, 1, 1), d(2026, 1, 1))).toBeNull();
  });
});

describe("nextBirthday", () => {
  it("finds this year's birthday if it is still ahead", () => {
    expect(nextBirthday(d(1990, 12, 25), d(2026, 12, 3))).toEqual({ date: d(2026, 12, 25), turning: 36, isToday: false });
  });

  it("rolls over to next year once passed", () => {
    expect(nextBirthday(d(1990, 1, 10), d(2026, 12, 3))).toMatchObject({ date: d(2027, 1, 10), turning: 37 });
  });

  it("recognises today's birthday", () => {
    expect(nextBirthday(d(2000, 12, 3), d(2026, 12, 3, 15))).toMatchObject({ isToday: true, turning: 26 });
  });

  it("uses Feb 28 for leap-day birthdays in common years", () => {
    expect(nextBirthday(d(2000, 2, 29), d(2026, 1, 1))?.date).toEqual(d(2026, 2, 28));
    expect(nextBirthday(d(2000, 2, 29), d(2028, 1, 1))?.date).toEqual(d(2028, 2, 29));
  });

  it("returns null for a birth date in the future", () => {
    expect(nextBirthday(d(2030, 1, 1), d(2026, 1, 1))).toBeNull();
  });
});

describe("countdownParts", () => {
  it("splits the remaining time", () => {
    expect(countdownParts(d(2026, 12, 25), new Date(2026, 11, 3, 22, 58, 30))).toMatchObject({
      days: 21,
      hours: 1,
      minutes: 1,
      seconds: 30,
      past: false,
    });
  });

  it("reports past targets with zero parts", () => {
    expect(countdownParts(d(2026, 1, 1), d(2026, 1, 2))).toMatchObject({ past: true, days: 0, seconds: 0 });
  });
});

describe("business days", () => {
  it("counts weekdays inclusive of both dates", () => {
    // Mon Dec 7 to Fri Dec 18, 2026: two full working weeks.
    expect(countBusinessDays(d(2026, 12, 7), d(2026, 12, 18), weekend)).toBe(10);
    expect(countBusinessDays(d(2026, 12, 5), d(2026, 12, 6), weekend)).toBe(0);
  });

  it("can keep Saturdays as working days", () => {
    expect(countBusinessDays(d(2026, 12, 7), d(2026, 12, 13), { saturday: false, sunday: true })).toBe(6);
  });

  it("adds and subtracts business days, skipping weekends", () => {
    expect(addBusinessDays(d(2026, 12, 4), 1, 1, weekend)).toEqual(d(2026, 12, 7));
    expect(addBusinessDays(d(2026, 12, 7), 1, -1, weekend)).toEqual(d(2026, 12, 4));
    expect(addBusinessDays(d(2026, 12, 4), 0, 1, weekend)).toEqual(d(2026, 12, 4));
  });
});

describe("day details", () => {
  it("finds the weekday and day of year", () => {
    expect(dayDetails(d(2026, 12, 3))).toMatchObject({ weekday: "Thursday", dayOfYear: 337, daysInYear: 365 });
    expect(dayDetails(d(2024, 12, 31))).toMatchObject({ dayOfYear: 366, daysInYear: 366 });
  });

  it("counts days from today in both directions", () => {
    expect(calendarDaysFrom(d(2026, 12, 3), d(2026, 12, 25))).toBe(22);
    expect(calendarDaysFrom(d(2026, 12, 3), d(2026, 11, 3))).toBe(-30);
  });
});
