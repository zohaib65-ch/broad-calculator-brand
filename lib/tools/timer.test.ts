import { describe, expect, it } from "vitest";
import {
  formatStopwatch,
  initialStopwatch,
  lapDurations,
  lapStopwatch,
  pauseStopwatch,
  pauseTimer,
  resetStopwatch,
  resetTimer,
  resumeTimer,
  startStopwatch,
  startTimer,
  stopwatchElapsed,
  tickTimer,
  timerRemaining,
} from "./timer";

describe("timer", () => {
  it("counts down from timestamps", () => {
    const timer = startTimer(60_000, 1_000);
    expect(timerRemaining(timer, 31_000)).toBe(30_000);
  });

  it("stays accurate across a long gap (background tab)", () => {
    const timer = startTimer(60_000, 0);
    expect(timerRemaining(timer, 45_000)).toBe(15_000);
  });

  it("pauses and resumes without losing time", () => {
    let timer = startTimer(60_000, 0);
    timer = pauseTimer(timer, 20_000);
    expect(timer.status).toBe("paused");
    expect(timerRemaining(timer, 500_000)).toBe(40_000);
    timer = resumeTimer(timer, 500_000);
    expect(timerRemaining(timer, 510_000)).toBe(30_000);
  });

  it("finishes at zero and resets to the original duration", () => {
    let timer = tickTimer(startTimer(5_000, 0), 6_000);
    expect(timer.status).toBe("finished");
    expect(timerRemaining(timer, 7_000)).toBe(0);
    timer = resetTimer(timer);
    expect(timer).toMatchObject({ status: "idle", remainingMs: 5_000 });
  });

  it("does not start with a zero duration", () => {
    expect(startTimer(0, 0).status).toBe("idle");
  });
});

describe("stopwatch", () => {
  it("measures elapsed time and pauses", () => {
    let watch = startStopwatch(initialStopwatch, 1_000);
    expect(stopwatchElapsed(watch, 2_234)).toBe(1_234);
    watch = pauseStopwatch(watch, 3_000);
    expect(stopwatchElapsed(watch, 9_999)).toBe(2_000);
    watch = startStopwatch(watch, 10_000);
    expect(stopwatchElapsed(watch, 10_500)).toBe(2_500);
  });

  it("records laps and computes lap durations", () => {
    let watch = startStopwatch(initialStopwatch, 0);
    watch = lapStopwatch(watch, 10_000);
    watch = lapStopwatch(watch, 25_000);
    expect(watch.laps).toEqual([10_000, 25_000]);
    expect(lapDurations(watch.laps)).toEqual([10_000, 15_000]);
    expect(lapStopwatch(pauseStopwatch(watch, 30_000), 31_000).laps).toHaveLength(2);
  });

  it("resets", () => {
    expect(resetStopwatch()).toEqual(initialStopwatch);
  });

  it("formats to hundredths", () => {
    expect(formatStopwatch(0)).toBe("00:00.00");
    expect(formatStopwatch(61_234)).toBe("01:01.23");
    expect(formatStopwatch(3_723_450)).toBe("1:02:03.45");
  });
});
