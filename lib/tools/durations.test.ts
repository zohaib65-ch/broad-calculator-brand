import { describe, expect, it } from "vitest";
import { averageSeconds, downloadSeconds, splitMinutes, sumHoursMinutes } from "./durations";
import { parseNumber } from "./validation";

describe("averageSeconds", () => {
  it("averages and rounds", () => {
    expect(averageSeconds([60, 90, 100])).toBe(83);
    expect(averageSeconds([])).toBeNull();
  });
});

describe("hours and minutes", () => {
  it("adds and subtracts entries", () => {
    const total = sumHoursMinutes([
      { sign: 1, hours: 2, minutes: 45 },
      { sign: 1, hours: 1, minutes: 30 },
      { sign: -1, hours: 0, minutes: 50 },
    ]);
    expect(total).toBe(205);
    expect(splitMinutes(total)).toEqual({ negative: false, hours: 3, minutes: 25 });
    expect(splitMinutes(-90)).toEqual({ negative: true, hours: 1, minutes: 30 });
    expect(sumHoursMinutes([])).toBe(0);
  });
});

describe("downloadSeconds", () => {
  it("uses size × 8 ÷ speed", () => {
    expect(downloadSeconds(1, "GB", 100, "Mbps")).toBe(80);
    expect(downloadSeconds(500, "MB", 1, "Gbps")).toBe(4);
    expect(downloadSeconds(1, "TB", 50, "Mbps")).toBe(160_000);
  });
});

describe("parseNumber", () => {
  it("validates ranges, decimals and whole numbers", () => {
    expect(parseNumber("7.75", { min: 0, max: 1000 })).toEqual({ ok: true, value: 7.75 });
    expect(parseNumber("2.5", { min: 0, max: 10, integer: true }).ok).toBe(false);
    expect(parseNumber("-1", { min: 0, max: 10 }).ok).toBe(false);
    expect(parseNumber("", { min: 0, max: 10 }).ok).toBe(false);
    expect(parseNumber("11", { min: 0, max: 10 }).ok).toBe(false);
  });
});
