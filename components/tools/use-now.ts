"use client";

import { useState, useSyncExternalStore } from "react";

/**
 * A shared ticking clock. Returns null on the server and during hydration, so
 * no current time is ever prerendered (no hydration mismatch), then the
 * current timestamp, updated every `intervalMs` while subscribed.
 */
function createClock(intervalMs: number) {
  let current: number | null = null;
  const listeners = new Set<() => void>();
  let timer: ReturnType<typeof setInterval> | null = null;

  const tick = () => {
    current = Date.now();
    listeners.forEach((listener) => listener());
  };

  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      if (!timer) {
        tick();
        timer = setInterval(tick, intervalMs);
      }
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0 && timer) {
          clearInterval(timer);
          timer = null;
        }
      };
    },
    getSnapshot: () => current,
    getServerSnapshot: () => null,
  };
}

const clocks = new Map<number, ReturnType<typeof createClock>>();

function getClock(intervalMs: number) {
  let clock = clocks.get(intervalMs);
  if (!clock) {
    clock = createClock(intervalMs);
    clocks.set(intervalMs, clock);
  }
  return clock;
}

export function useNow(intervalMs = 1000): number | null {
  const [clock] = useState(() => getClock(intervalMs));
  return useSyncExternalStore(clock.subscribe, clock.getSnapshot, clock.getServerSnapshot);
}
