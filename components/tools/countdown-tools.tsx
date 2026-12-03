"use client";

import { useId } from "react";
import { CalculatorShell } from "@/components/calculator/calculator-shell";
import { InputField } from "@/components/calculator/input-field";
import { countdownParts, formatDateTime, formatLongDate, nextBirthday, plural } from "@/lib/tools/dates";
import { combineDateTime, parseDate, parseTimeOfDay } from "@/lib/tools/validation";
import { firstError, shownError } from "./field-error";
import { ToolResults } from "./tool-results";
import { useFormValues } from "./use-form-values";
import { useNow } from "./use-now";

function countdownRows(parts: ReturnType<typeof countdownParts> | null) {
  return [
    { label: "Hours", value: parts ? parts.hours : null },
    { label: "Minutes", value: parts ? parts.minutes : null },
    { label: "Seconds", value: parts ? parts.seconds : null },
  ];
}

interface DateCountdownProps {
  title: string;
  dateLabel: string;
  /** "none": date only (counts to the start of that day); "optional"/"required": adds a time field. */
  time: "none" | "optional" | "required";
  /** Used in messages, e.g. "the wedding". */
  eventName: string;
}

/** Live countdown to a chosen date (and time), updating every second. */
export function DateCountdown({ title, dateLabel, time, eventName }: DateCountdownProps) {
  const id = useId();
  const { values, set, reset } = useFormValues({ date: "", time: "" });
  const now = useNow(1000);

  const date = parseDate(values.date);
  const timeParsed = parseTimeOfDay(values.time);
  const timeNeeded = time === "required" || (time === "optional" && values.time !== "");
  const dateError = shownError(values.date, date);
  const timeError = timeNeeded ? shownError(values.time, timeParsed) : undefined;

  const target =
    date.ok && (!timeNeeded || timeParsed.ok)
      ? combineDateTime(date.value, timeNeeded && timeParsed.ok ? timeParsed.value : undefined)
      : null;
  const parts = target && now !== null ? countdownParts(target, new Date(now)) : null;
  const error = firstError(dateError, timeError);

  let message: { tone: "error" | "info"; text: string } | undefined;
  if (error) message = { tone: "error", text: error };
  else if (!target) message = { tone: "info", text: `Choose ${time === "required" ? "a date and time" : "a date"} to start the countdown.` };
  else if (parts?.past) message = { tone: "info", text: `That ${timeNeeded ? "moment" : "date"} has already passed. Choose a future date to count down to ${eventName}.` };

  return (
    <CalculatorShell
      id={id}
      title={title}
      description="Counts down live, in your local time zone."
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField id={`${id}-date`} label={dateLabel} type="date" value={values.date} onChange={set("date")} error={dateError} />
          {time === "none" ? null : (
            <InputField
              id={`${id}-time`}
              label={time === "optional" ? "Time (optional)" : "Time"}
              type="time"
              value={values.time}
              onChange={set("time")}
              error={timeError}
              description={time === "optional" ? "Leave empty to count to the start of the day." : undefined}
            />
          )}
        </div>
      }
      results={
        <ToolResults
          label="Time left"
          value={parts && !parts.past ? String(parts.days) : null}
          unit={parts?.days === 1 ? "day" : "days"}
          message={message}
          summary={target ? `Until ${timeNeeded ? formatDateTime(target) : formatLongDate(target)}.` : undefined}
          rows={countdownRows(parts && !parts.past ? parts : null)}
          onReset={reset}
        />
      }
    />
  );
}

/** Countdown to the next birthday, with the age the person will turn. */
export function BirthdayCountdown() {
  const id = useId();
  const { values, set, reset } = useFormValues({ birth: "" });
  const now = useNow(1000);

  const birth = parseDate(values.birth);
  const birthError = shownError(values.birth, birth);
  const next = birth.ok && now !== null ? nextBirthday(birth.value, new Date(now)) : null;
  const parts = next && now !== null ? countdownParts(next.date, new Date(now)) : null;

  let message: { tone: "error" | "info"; text: string } | undefined;
  if (birthError) message = { tone: "error", text: birthError };
  else if (!birth.ok) message = { tone: "info", text: "Enter your date of birth to start the countdown." };
  else if (now !== null && !next) message = { tone: "error", text: "The date of birth can't be in the future." };

  const summary = next
    ? next.isToday
      ? `Happy birthday! You turn ${next.turning} today.`
      : `Your next birthday is ${formatLongDate(next.date)}. You will turn ${next.turning}.`
    : undefined;

  return (
    <CalculatorShell
      id={id}
      title="Birthday Countdown"
      description="Counts down live, in your local time zone."
      inputs={
        <InputField
          id={`${id}-birth`}
          label="Date of birth"
          type="date"
          value={values.birth}
          onChange={set("birth")}
          error={birthError}
          maxDate={now !== null ? new Date(now) : undefined}
          description="Born on February 29? We count to February 28 in years without a leap day."
        />
      }
      results={
        <ToolResults
          label="Next birthday in"
          value={next && parts ? (next.isToday ? "0" : String(parts.days)) : null}
          unit={parts?.days === 1 ? "day" : "days"}
          message={message}
          summary={summary}
          rows={[
            ...countdownRows(next && !next.isToday ? parts : null),
            { label: "Age you will turn", value: next ? plural(next.turning, "year") : null },
          ]}
          onReset={reset}
        />
      }
    />
  );
}
