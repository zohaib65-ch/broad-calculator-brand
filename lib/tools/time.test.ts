import { describe, expect, it } from "vitest";
import {
  describeHMS,
  formatHMS,
  parse12Hour,
  parse24Hour,
  parseDuration,
  parseMilitary,
  roundTo,
  to12Hour,
  toMilitary,
  toSeconds,
} from "./time";

const value = <T,>(parsed: { ok: true; value: T } | { ok: false; error: string }) => {
  if (!parsed.ok) throw new Error(parsed.error);
  return parsed.value;
};

describe("24-hour ↔ 12-hour", () => {
  it.each([
    ["00:00", "12:00 AM"],
    ["00:30", "12:30 AM"],
    ["12:00", "12:00 PM"],
    ["12:30", "12:30 PM"],
    ["13:05", "1:05 PM"],
    ["23:59", "11:59 PM"],
    ["9:07", "9:07 AM"],
  ])("%s → %s", (input, expected) => {
    expect(to12Hour(value(parse24Hour(input)))).toBe(expected);
  });

  it.each([
    ["12:00 AM", 0, 0],
    ["12:30 am", 0, 30],
    ["12:00 PM", 12, 0],
    ["12:30 p.m.", 12, 30],
    ["7 pm", 19, 0],
    ["11:59 PM", 23, 59],
  ])("parses 12-hour %s", (input, hours, minutes) => {
    expect(value(parse12Hour(input))).toMatchObject({ hours, minutes });
  });

  it.each(["24:00", "12:60", "abc", "", "1230"])("rejects invalid 24-hour time %j", (input) => {
    expect(parse24Hour(input).ok).toBe(false);
  });

  it.each(["0:30 PM", "13:00 PM", "2:30", "12:61 AM"])("rejects invalid 12-hour time %j", (input) => {
    expect(parse12Hour(input).ok).toBe(false);
  });
});

describe("military time", () => {
  it.each([
    ["0000", "12:00 AM"],
    ["0005", "12:05 AM"],
    ["1200", "12:00 PM"],
    ["1430", "2:30 PM"],
    ["2359", "11:59 PM"],
  ])("%s → %s", (military, standard) => {
    expect(to12Hour(value(parseMilitary(military)))).toBe(standard);
  });

  it("converts standard to military", () => {
    expect(toMilitary(value(parse12Hour("12:05 AM")))).toBe("0005");
    expect(toMilitary(value(parse12Hour("2:30 PM")))).toBe("1430");
  });

  it.each(["2400", "1260", "930", "12345", "ab12"])("rejects %j", (input) => {
    expect(parseMilitary(input).ok).toBe(false);
  });
});

describe("durations", () => {
  it("formats seconds as HH:MM:SS, beyond 24 hours", () => {
    expect(formatHMS(0)).toBe("00:00:00");
    expect(formatHMS(3725)).toBe("01:02:05");
    expect(formatHMS(90000)).toBe("25:00:00");
  });

  it("rounds fractional seconds (decimal hours)", () => {
    expect(formatHMS(7.75 * 3600)).toBe("07:45:00");
    expect(formatHMS(1.2345 * 3600)).toBe("01:14:04");
  });

  it("describes a duration in words", () => {
    expect(describeHMS(3661)).toBe("1 hour, 1 minute, 1 second");
    expect(describeHMS(0)).toBe("0 seconds");
  });

  it("converts time to seconds and decimals", () => {
    const time = { hours: 2, minutes: 30, seconds: 45 };
    expect(toSeconds(time)).toBe(9045);
    expect(roundTo(toSeconds(time) / 3600)).toBe("2.5125");
  });

  it("parses H:MM:SS and H:MM durations", () => {
    expect(value(parseDuration("1:25:30"))).toBe(5130);
    expect(value(parseDuration("0:45"))).toBe(2700);
    expect(parseDuration("1:75:00").ok).toBe(false);
    expect(parseDuration("").ok).toBe(false);
  });
});
