/* Average time, hours-and-minutes totals and download time. */

/** Average of several durations in seconds, rounded to the nearest second. */
export function averageSeconds(durations: readonly number[]): number | null {
  if (durations.length === 0) return null;
  return Math.round(durations.reduce((sum, value) => sum + value, 0) / durations.length);
}

export interface HoursMinutesEntry {
  sign: 1 | -1;
  hours: number;
  minutes: number;
}

/** Signed total of several hours-and-minutes entries, in minutes. */
export function sumHoursMinutes(entries: readonly HoursMinutesEntry[]): number {
  return entries.reduce((total, entry) => total + entry.sign * (entry.hours * 60 + entry.minutes), 0);
}

/** Splits signed minutes into hours and minutes, e.g. -90 → { negative: true, hours: 1, minutes: 30 }. */
export function splitMinutes(totalMinutes: number) {
  const absolute = Math.abs(totalMinutes);
  return { negative: totalMinutes < 0, hours: Math.floor(absolute / 60), minutes: absolute % 60 };
}

/* ----------------------------- Download time ---------------------------- */

/** Decimal (SI) units, as used by internet providers and most storage makers. */
export const SIZE_UNITS = { KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12 } as const;
export const SPEED_UNITS = { Kbps: 1e3, Mbps: 1e6, Gbps: 1e9 } as const;

export type SizeUnit = keyof typeof SIZE_UNITS;
export type SpeedUnit = keyof typeof SPEED_UNITS;

/** Seconds to transfer a file: (size in bytes × 8) ÷ speed in bits per second. */
export function downloadSeconds(size: number, sizeUnit: SizeUnit, speed: number, speedUnit: SpeedUnit): number {
  const bits = size * SIZE_UNITS[sizeUnit] * 8;
  return bits / (speed * SPEED_UNITS[speedUnit]);
}
