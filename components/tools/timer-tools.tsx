"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CalculatorShell } from "@/components/calculator/calculator-shell";
import { CheckboxField } from "@/components/calculator/checkbox-field";
import { NumberField } from "@/components/calculator/number-field";
import { Button } from "@/components/ui/button";
import { formatHMS } from "@/lib/tools/time";
import {
  formatStopwatch,
  initialStopwatch,
  initialTimer,
  lapDurations,
  lapStopwatch,
  pauseStopwatch,
  pauseTimer,
  resetStopwatch,
  resumeTimer,
  startStopwatch,
  startTimer,
  stopwatchElapsed,
  tickTimer,
  timerRemaining,
  type StopwatchState,
  type TimerState,
} from "@/lib/tools/timer";
import { parseNumber } from "@/lib/tools/validation";
import { firstError, shownError } from "./field-error";
import { ToolResults } from "./tool-results";
import { useFormValues } from "./use-form-values";
import { useNow } from "./use-now";

/* ------------------------------- Sound ------------------------------- */

/** Three short beeps using Web Audio. The context is created from a click, as browsers require. */
function playBeeps(context: AudioContext) {
  const start = context.currentTime;
  for (let index = 0; index < 3; index++) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.2, start + index * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.001, start + index * 0.35 + 0.25);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start + index * 0.35);
    oscillator.stop(start + index * 0.35 + 0.26);
  }
}

/* ------------------------------- Timer ------------------------------- */

const timerDefaults = { hours: "0", minutes: "5", seconds: "0" };

/** Countdown timer with Start, Pause, Resume, Reset and an optional alert sound. */
export function CountdownTimer({ title }: { title: string }) {
  const id = useId();
  const { values, set, reset: resetValues } = useFormValues(timerDefaults);
  const [state, setState] = useState<TimerState>(initialTimer());
  const [sound, setSound] = useState(true);
  const audioRef = useRef<AudioContext | null>(null);
  const soundRef = useRef(sound);
  const now = useNow(250);

  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  // Finish exactly at the end timestamp (also correct after the tab was in the background).
  useEffect(() => {
    if (state.status !== "running" || state.endsAt === null) return;
    const endsAt = state.endsAt;
    const timeout = setTimeout(() => {
      setState((current) => (current.status === "running" ? tickTimer(current, endsAt) : current));
      if (soundRef.current && audioRef.current) playBeeps(audioRef.current);
    }, Math.max(0, endsAt - Date.now()));
    return () => clearTimeout(timeout);
  }, [state]);

  const hours = parseNumber(values.hours, { min: 0, max: 99, integer: true });
  const minutes = parseNumber(values.minutes, { min: 0, max: 59, integer: true });
  const seconds = parseNumber(values.seconds, { min: 0, max: 59, integer: true });
  const error = firstError(shownError(values.hours, hours), shownError(values.minutes, minutes), shownError(values.seconds, seconds));
  const durationMs =
    hours.ok && minutes.ok && seconds.ok ? (hours.value * 3600 + minutes.value * 60 + seconds.value) * 1000 : null;

  const remainingMs = state.status === "idle" ? (durationMs ?? 0) : timerRemaining(state, now ?? state.endsAt ?? 0);
  const display = formatHMS(Math.ceil(remainingMs / 1000));
  const editing = state.status === "idle" || state.status === "finished";

  const start = () => {
    if (!durationMs) return;
    if (sound && !audioRef.current && typeof window !== "undefined" && "AudioContext" in window) {
      audioRef.current = new AudioContext();
    }
    void audioRef.current?.resume();
    setState(startTimer(durationMs, Date.now()));
  };

  let message: { tone: "error" | "info"; text: string } | undefined;
  if (error) message = { tone: "error", text: error };
  else if (editing && durationMs === 0) message = { tone: "info", text: "Set a time above zero to start." };
  else if (state.status === "finished") message = { tone: "info", text: "Time's up." };
  else if (state.status === "paused") message = { tone: "info", text: "Paused." };

  return (
    <CalculatorShell
      id={id}
      title={title}
      description="Keeps accurate time even if you switch tabs."
      inputs={
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <NumberField id={`${id}-h`} label="Hours" min={0} max={99} value={values.hours} onChange={set("hours")} error={shownError(values.hours, hours)} />
            <NumberField id={`${id}-m`} label="Minutes" min={0} max={59} value={values.minutes} onChange={set("minutes")} error={shownError(values.minutes, minutes)} />
            <NumberField id={`${id}-s`} label="Seconds" min={0} max={59} value={values.seconds} onChange={set("seconds")} error={shownError(values.seconds, seconds)} />
          </div>
          <CheckboxField id={`${id}-sound`} label="Play a sound when the time is up" checked={sound} onCheckedChange={setSound} />
          {!editing ? <p className="text-sm text-muted-foreground">Changes apply the next time you start the timer.</p> : null}
        </div>
      }
      results={
        <ToolResults
          label="Time remaining"
          value={durationMs === null && editing ? null : display}
          message={message}
          live={false}
          onReset={() => {
            setState(initialTimer());
            resetValues();
          }}
          actions={
            state.status === "running" ? (
              <Button type="button" onClick={() => setState(pauseTimer(state, Date.now()))}>
                Pause
              </Button>
            ) : state.status === "paused" ? (
              <Button type="button" onClick={() => setState(resumeTimer(state, Date.now()))}>
                Resume
              </Button>
            ) : (
              <Button type="button" onClick={start} disabled={!durationMs}>
                Start
              </Button>
            )
          }
        />
      }
    />
  );
}

/* ----------------------------- Stopwatch ----------------------------- */

/** Stopwatch with Start, Pause, Resume, Lap and Reset, shown to hundredths of a second. */
export function Stopwatch() {
  const id = useId();
  const [state, setState] = useState<StopwatchState>(initialStopwatch);
  const now = useNow(31);
  const elapsed = stopwatchElapsed(state, now ?? 0);
  const laps = lapDurations(state.laps);

  return (
    <CalculatorShell
      id={id}
      title="Stopwatch"
      description="Press Lap to record split times while it runs."
      inputs={
        <div className="flex flex-wrap gap-3">
          {state.status === "running" ? (
            <>
              <Button type="button" onClick={() => setState(pauseStopwatch(state, Date.now()))}>
                Pause
              </Button>
              <Button type="button" variant="outline" onClick={() => setState(lapStopwatch(state, Date.now()))}>
                Lap
              </Button>
            </>
          ) : (
            <Button type="button" onClick={() => setState(startStopwatch(state, Date.now()))}>
              {state.status === "paused" ? "Resume" : "Start"}
            </Button>
          )}
        </div>
      }
      results={
        <ToolResults
          label="Elapsed time"
          value={formatStopwatch(elapsed)}
          message={state.status === "paused" ? { tone: "info", text: "Paused." } : undefined}
          live={false}
          onReset={() => setState(resetStopwatch())}
        >
          {laps.length > 0 ? (
            <table className="mt-6 w-full text-left text-sm">
              <caption className="sr-only">Laps</caption>
              <thead>
                <tr className="border-b text-foreground">
                  <th scope="col" className="py-2 font-semibold">Lap</th>
                  <th scope="col" className="py-2 text-right font-semibold">Lap time</th>
                  <th scope="col" className="py-2 text-right font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                {laps
                  .map((lap, index) => ({ lap, index, total: state.laps[index] }))
                  .reverse()
                  .map(({ lap, index, total }) => (
                    <tr key={index} className="border-b text-body tabular-nums">
                      <td className="py-2">{index + 1}</td>
                      <td className="py-2 text-right">{formatStopwatch(lap)}</td>
                      <td className="py-2 text-right">{formatStopwatch(total)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          ) : null}
        </ToolResults>
      }
    />
  );
}
