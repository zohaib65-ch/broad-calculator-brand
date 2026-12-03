/**
 * Timer and stopwatch state as pure functions of a timestamp (`now`, in ms).
 * Time is measured from timestamps, not by counting intervals, so the
 * display stays accurate when the browser throttles a background tab.
 */

/* -------------------------------- Timer --------------------------------- */

export type TimerStatus = "idle" | "running" | "paused" | "finished";

export interface TimerState {
  status: TimerStatus;
  durationMs: number;
  /** Timestamp when a running timer reaches zero. */
  endsAt: number | null;
  /** Remaining time while paused (or the full duration when idle). */
  remainingMs: number;
}

export const initialTimer = (durationMs = 0): TimerState => ({
  status: "idle",
  durationMs,
  endsAt: null,
  remainingMs: durationMs,
});

export function startTimer(durationMs: number, now: number): TimerState {
  if (durationMs <= 0) return initialTimer(0);
  return { status: "running", durationMs, endsAt: now + durationMs, remainingMs: durationMs };
}

export function timerRemaining(state: TimerState, now: number): number {
  if (state.status === "running" && state.endsAt !== null) return Math.max(0, state.endsAt - now);
  if (state.status === "finished") return 0;
  return state.remainingMs;
}

export function pauseTimer(state: TimerState, now: number): TimerState {
  if (state.status !== "running") return state;
  return { ...state, status: "paused", endsAt: null, remainingMs: timerRemaining(state, now) };
}

export function resumeTimer(state: TimerState, now: number): TimerState {
  if (state.status !== "paused") return state;
  return { ...state, status: "running", endsAt: now + state.remainingMs };
}

/** Marks a running timer as finished once its end time has passed. */
export function tickTimer(state: TimerState, now: number): TimerState {
  if (state.status === "running" && timerRemaining(state, now) === 0) {
    return { ...state, status: "finished", endsAt: null, remainingMs: 0 };
  }
  return state;
}

export function resetTimer(state: TimerState): TimerState {
  return initialTimer(state.durationMs);
}

/* ------------------------------- Stopwatch ------------------------------ */

export type StopwatchStatus = "idle" | "running" | "paused";

export interface StopwatchState {
  status: StopwatchStatus;
  /** Timestamp of the latest start or resume. */
  startedAt: number | null;
  /** Time accumulated before the latest start. */
  accumulatedMs: number;
  /** Total elapsed time at each lap, in order. */
  laps: number[];
}

export const initialStopwatch: StopwatchState = { status: "idle", startedAt: null, accumulatedMs: 0, laps: [] };

export function stopwatchElapsed(state: StopwatchState, now: number): number {
  return state.status === "running" && state.startedAt !== null
    ? state.accumulatedMs + (now - state.startedAt)
    : state.accumulatedMs;
}

/** Starts from idle or resumes from paused. */
export function startStopwatch(state: StopwatchState, now: number): StopwatchState {
  if (state.status === "running") return state;
  return { ...state, status: "running", startedAt: now };
}

export function pauseStopwatch(state: StopwatchState, now: number): StopwatchState {
  if (state.status !== "running") return state;
  return { ...state, status: "paused", startedAt: null, accumulatedMs: stopwatchElapsed(state, now) };
}

export function lapStopwatch(state: StopwatchState, now: number): StopwatchState {
  if (state.status !== "running") return state;
  return { ...state, laps: [...state.laps, stopwatchElapsed(state, now)] };
}

export function resetStopwatch(): StopwatchState {
  return initialStopwatch;
}

/** Lap durations (time since the previous lap) from cumulative lap times. */
export function lapDurations(laps: readonly number[]): number[] {
  return laps.map((total, index) => total - (laps[index - 1] ?? 0));
}

/** "MM:SS.hh", or "H:MM:SS.hh" from one hour, e.g. 61234 ms → "01:01.23". */
export function formatStopwatch(ms: number): string {
  const hundredths = Math.floor(ms / 10);
  const totalSeconds = Math.floor(hundredths / 100);
  const pad = (value: number) => String(value).padStart(2, "0");
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const base = `${pad(minutes)}:${pad(seconds)}.${pad(hundredths % 100)}`;
  return hours > 0 ? `${hours}:${base}` : base;
}
