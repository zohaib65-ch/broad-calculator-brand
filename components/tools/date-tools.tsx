"use client";

import { useId, useState } from "react";
import { format } from "date-fns";
import { CalculatorShell } from "@/components/calculator/calculator-shell";
import { CheckboxField } from "@/components/calculator/checkbox-field";
import { InputField } from "@/components/calculator/input-field";
import { NumberField } from "@/components/calculator/number-field";
import { SelectField } from "@/components/calculator/select-field";
import {
  addBusinessDays,
  addDays,
  ageBetween,
  calendarDaysFrom,
  countBusinessDays,
  dayDetails,
  daysBetween,
  formatDateTime,
  formatLongDate,
  plural,
  shiftDate,
  shiftDateTime,
  startOfDay,
  type WeekendDays,
} from "@/lib/tools/dates";
import { combineDateTime, parseDate, parseNumber, parseTimeOfDay, type Parsed } from "@/lib/tools/validation";
import { firstError, shownError } from "./field-error";
import { ToolResults } from "./tool-results";
import { useFormValues } from "./use-form-values";
import { useNow } from "./use-now";

type Message = { tone: "error" | "info"; text: string } | undefined;

const operationOptions = [
  { value: "add", label: "Add" },
  { value: "subtract", label: "Subtract" },
] as const;

const signOf = (operation: string): 1 | -1 => (operation === "subtract" ? -1 : 1);

function messageFor(error: string | undefined, ready: boolean, prompt: string): Message {
  if (error) return { tone: "error", text: error };
  if (!ready) return { tone: "info", text: prompt };
  return undefined;
}

const shortDate = (date: Date) => format(date, "MMM d, yyyy");

/* ------------------------ Add days / hours / minutes / time ------------------------ */

type AddMode = "days" | "hours" | "minutes" | "time";

const addConfig: Record<AddMode, { title: string; units: readonly ("days" | "hours" | "minutes" | "seconds")[]; withTime: boolean }> = {
  days: { title: "Add Days to a Date", units: ["days"], withTime: false },
  hours: { title: "Add Hours to a Time", units: ["hours"], withTime: true },
  minutes: { title: "Add Minutes to a Time", units: ["minutes"], withTime: true },
  time: { title: "Add Time Calculator", units: ["days", "hours", "minutes", "seconds"], withTime: true },
};

const unitLimits = { days: 100000, hours: 1000000, minutes: 10000000, seconds: 10000000 } as const;
const unitLabels = { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" } as const;

export function AddTime({ mode }: { mode: AddMode }) {
  const id = useId();
  const config = addConfig[mode];
  const defaults = { date: "", time: "09:00", operation: "add", days: "0", hours: "0", minutes: "0", seconds: "0" };
  defaults[config.units[0]] = mode === "days" ? "30" : mode === "hours" ? "8" : mode === "minutes" ? "90" : "1";
  const { values, set, reset } = useFormValues(defaults);

  const date = parseDate(values.date);
  const time = config.withTime ? parseTimeOfDay(values.time) : null;
  const amounts = Object.fromEntries(
    config.units.map((unit) => [unit, parseNumber(values[unit], { min: 0, max: unitLimits[unit], integer: true })]),
  ) as Record<string, Parsed<number>>;

  const errors = {
    date: shownError(values.date, date),
    time: time ? shownError(values.time, time) : undefined,
    ...Object.fromEntries(config.units.map((unit) => [unit, shownError(values[unit], amounts[unit])])),
  } as Record<string, string | undefined>;

  const ready = date.ok && (!time || time.ok) && config.units.every((unit) => amounts[unit].ok);
  const amountOf = (unit: string) => (amounts[unit]?.ok ? (amounts[unit] as { value: number }).value : 0);
  const start = date.ok ? combineDateTime(date.value, time?.ok ? time.value : undefined) : null;
  const result =
    ready && start
      ? shiftDateTime(
          start,
          { days: amountOf("days"), hours: amountOf("hours"), minutes: amountOf("minutes"), seconds: amountOf("seconds") },
          signOf(values.operation),
        )
      : null;

  return (
    <CalculatorShell
      id={id}
      title={config.title}
      description="Uses your local time zone, including daylight saving changes."
      inputs={
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <InputField id={`${id}-date`} label="Start date" type="date" value={values.date} onChange={set("date")} error={errors.date} />
            {config.withTime ? (
              <InputField id={`${id}-time`} label="Start time" type="time" step={1} value={values.time} onChange={set("time")} error={errors.time} />
            ) : null}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField id={`${id}-op`} label="Operation" value={values.operation} options={operationOptions} onValueChange={set("operation")} />
            {config.units.map((unit) => (
              <NumberField
                key={unit}
                id={`${id}-${unit}`}
                label={unitLabels[unit]}
                min={0}
                max={unitLimits[unit]}
                value={values[unit]}
                onChange={set(unit)}
                error={errors[unit]}
              />
            ))}
          </div>
        </div>
      }
      results={
        <ToolResults
          label="Result"
          value={result ? shortDate(result) : null}
          summary={result ? (config.withTime ? formatDateTime(result) : formatLongDate(result)) : undefined}
          message={messageFor(firstError(...Object.values(errors)), ready, "Choose a start date to see the result.")}
          rows={
            result
              ? [
                  { label: "Weekday", value: format(result, "EEEE") },
                  ...(config.withTime ? [{ label: "Time", value: format(result, "h:mm:ss a") }] : []),
                ]
              : []
          }
          note={
            config.withTime
              ? "Days keep the same clock time; hours, minutes and seconds are elapsed time. Across a daylight saving change, adding 24 hours can land an hour earlier or later than adding 1 day."
              : undefined
          }
          onReset={reset}
        />
      }
    />
  );
}

/* --------------------------------- Date --------------------------------- */

export function DateCalculator() {
  const id = useId();
  const { values, set, reset } = useFormValues({ date: "", operation: "add", years: "0", months: "1", weeks: "0", days: "0" });
  const date = parseDate(values.date);
  const fields = [
    { key: "years", label: "Years", max: 1000 },
    { key: "months", label: "Months", max: 12000 },
    { key: "weeks", label: "Weeks", max: 52000 },
    { key: "days", label: "Days", max: 365000 },
  ] as const;
  const parsed = Object.fromEntries(fields.map((f) => [f.key, parseNumber(values[f.key], { min: 0, max: f.max, integer: true })]));
  const errors = Object.fromEntries(fields.map((f) => [f.key, shownError(values[f.key], parsed[f.key])]));
  const dateError = shownError(values.date, date);
  const ready = date.ok && fields.every((f) => parsed[f.key].ok);
  const num = (key: string) => (parsed[key].ok ? (parsed[key] as { value: number }).value : 0);
  const result = ready && date.ok
    ? shiftDate(date.value, { years: num("years"), months: num("months"), weeks: num("weeks"), days: num("days") }, signOf(values.operation))
    : null;

  return (
    <CalculatorShell
      id={id}
      title="Date Calculator"
      description="Month ends are handled for you: Jan 31 + 1 month = Feb 28 (or 29)."
      inputs={
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <InputField id={`${id}-date`} label="Start date" type="date" value={values.date} onChange={set("date")} error={dateError} />
            <SelectField id={`${id}-op`} label="Operation" value={values.operation} options={operationOptions} onValueChange={set("operation")} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <NumberField key={f.key} id={`${id}-${f.key}`} label={f.label} min={0} max={f.max} value={values[f.key]} onChange={set(f.key)} error={errors[f.key]} />
            ))}
          </div>
        </div>
      }
      results={
        <ToolResults
          label="Result"
          value={result ? shortDate(result) : null}
          summary={result ? formatLongDate(result) : undefined}
          message={messageFor(firstError(dateError, ...Object.values(errors)), ready, "Choose a start date to see the result.")}
          rows={result && date.ok ? [{ label: "Days from start date", value: Math.abs(calendarDaysFrom(date.value, result)).toLocaleString("en-US") }] : []}
          onReset={reset}
        />
      }
    />
  );
}

/* ---------------------------------- Age ---------------------------------- */

export function AgeCalculator() {
  const id = useId();
  const { values, set, reset } = useFormValues({ birth: "", asOf: "" });
  const now = useNow(60000);
  const today = now !== null ? new Date(now) : undefined;
  const birth = parseDate(values.birth);
  const asOfParsed = parseDate(values.asOf);
  const errors = { birth: shownError(values.birth, birth), asOf: shownError(values.asOf, asOfParsed) };
  const asOf = values.asOf ? (asOfParsed.ok ? asOfParsed.value : null) : now !== null ? new Date(now) : null;
  const age = birth.ok && asOf ? ageBetween(birth.value, asOf) : null;

  let message = messageFor(firstError(errors.birth, errors.asOf), birth.ok, "Enter a date of birth to see the age.");
  if (!message && birth.ok && asOf && !age) message = { tone: "error", text: "The date of birth must be on or before the “as of” date." };

  return (
    <CalculatorShell
      id={id}
      title="Age Calculator"
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField id={`${id}-birth`} label="Date of birth" type="date" value={values.birth} onChange={set("birth")} error={errors.birth} maxDate={today} />
          <InputField
            id={`${id}-asof`}
            label="Age as of (optional)"
            type="date"
            value={values.asOf}
            onChange={set("asOf")}
            error={errors.asOf}
            description="Leave empty to use today."
          />
        </div>
      }
      results={
        <ToolResults
          label="Age"
          value={age ? String(age.years) : null}
          unit={age?.years === 1 ? "year" : "years"}
          summary={age ? `${plural(age.years, "year")}, ${plural(age.months, "month")} and ${plural(age.days, "day")}.` : undefined}
          message={message}
          rows={
            age
              ? [
                  { label: "Total months", value: age.totalMonths.toLocaleString("en-US") },
                  { label: "Total weeks", value: age.totalWeeks.toLocaleString("en-US") },
                  { label: "Total days", value: age.totalDays.toLocaleString("en-US") },
                ]
              : []
          }
          onReset={reset}
        />
      }
    />
  );
}

export function AgeDifference() {
  const id = useId();
  const { values, set, reset } = useFormValues({ first: "", second: "" });
  const now = useNow(60000);
  const today = now !== null ? new Date(now) : undefined;
  const first = parseDate(values.first);
  const second = parseDate(values.second);
  const errors = { first: shownError(values.first, first), second: shownError(values.second, second) };
  const ready = first.ok && second.ok;
  const [older, younger] = ready ? (first.value <= second.value ? [first.value, second.value] : [second.value, first.value]) : [null, null];
  const diff = older && younger ? ageBetween(older, younger) : null;
  const olderLabel = ready ? (first.value.getTime() === second.value.getTime() ? null : first.value < second.value ? "Person 1" : "Person 2") : null;

  return (
    <CalculatorShell
      id={id}
      title="Age Difference Calculator"
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField id={`${id}-first`} label="Person 1 date of birth" type="date" value={values.first} onChange={set("first")} error={errors.first} maxDate={today} />
          <InputField id={`${id}-second`} label="Person 2 date of birth" type="date" value={values.second} onChange={set("second")} error={errors.second} maxDate={today} />
        </div>
      }
      results={
        <ToolResults
          label="Age difference"
          value={diff ? String(diff.years) : null}
          unit={diff?.years === 1 ? "year" : "years"}
          summary={
            diff
              ? olderLabel
                ? `${olderLabel} is older by ${plural(diff.years, "year")}, ${plural(diff.months, "month")} and ${plural(diff.days, "day")}.`
                : "Both people were born on the same day."
              : undefined
          }
          message={messageFor(firstError(errors.first, errors.second), ready, "Enter both dates of birth.")}
          rows={
            diff
              ? [
                  { label: "Total months", value: diff.totalMonths.toLocaleString("en-US") },
                  { label: "Total weeks", value: diff.totalWeeks.toLocaleString("en-US") },
                  { label: "Total days", value: diff.totalDays.toLocaleString("en-US") },
                ]
              : []
          }
          onReset={reset}
        />
      }
    />
  );
}

/* ------------------------------ Business days ----------------------------- */

const defaultWeekend: WeekendDays = { saturday: true, sunday: true };

export function BusinessDay() {
  const id = useId();
  const { values, set, reset } = useFormValues({ mode: "count", start: "", end: "", operation: "add", days: "10" });
  const [weekend, setWeekend] = useState<WeekendDays>(defaultWeekend);
  const start = parseDate(values.start);
  const end = parseDate(values.end);
  const days = parseNumber(values.days, { min: 0, max: 10000, integer: true });
  const counting = values.mode === "count";
  const errors = {
    start: shownError(values.start, start),
    end: counting ? shownError(values.end, end) : undefined,
    days: counting ? undefined : shownError(values.days, days),
  };

  let value: string | null = null;
  let unit: string | undefined;
  let summary: string | undefined;
  let rows: { label: string; value: string | number }[] = [];
  const ready = counting ? start.ok && end.ok : start.ok && days.ok;

  if (counting && start.ok && end.ok) {
    const count = countBusinessDays(start.value, end.value, weekend);
    const total = daysBetween(start.value, end.value, true).days;
    value = count.toLocaleString("en-US");
    unit = count === 1 ? "business day" : "business days";
    summary = `Counting both ${formatLongDate(start.value)} and ${formatLongDate(end.value)}.`;
    rows = [
      { label: "Calendar days", value: total.toLocaleString("en-US") },
      { label: "Days excluded", value: (total - count).toLocaleString("en-US") },
    ];
  } else if (!counting && start.ok && days.ok) {
    const result = addBusinessDays(start.value, days.value, signOf(values.operation), weekend);
    value = shortDate(result);
    summary = formatLongDate(result);
    rows = [{ label: "Calendar days", value: Math.abs(calendarDaysFrom(start.value, result)).toLocaleString("en-US") }];
  }

  const message = messageFor(
    firstError(errors.start, errors.end, errors.days),
    ready,
    counting ? "Choose a start and end date." : "Choose a start date.",
  );

  return (
    <CalculatorShell
      id={id}
      title="Business Day Calculator"
      description="Public holidays are not excluded."
      inputs={
        <div className="space-y-6">
          <SelectField
            id={`${id}-mode`}
            label="Calculation"
            value={values.mode}
            options={[
              { value: "count", label: "Count business days between dates" },
              { value: "add", label: "Add or subtract business days" },
            ]}
            onValueChange={set("mode")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <InputField id={`${id}-start`} label="Start date" type="date" value={values.start} onChange={set("start")} error={errors.start} />
            {counting ? (
              <InputField id={`${id}-end`} label="End date" type="date" value={values.end} onChange={set("end")} error={errors.end} />
            ) : (
              <>
                <SelectField id={`${id}-op`} label="Operation" value={values.operation} options={operationOptions} onValueChange={set("operation")} />
                <NumberField id={`${id}-days`} label="Business days" min={0} max={10000} value={values.days} onChange={set("days")} error={errors.days} />
              </>
            )}
          </div>
          <fieldset>
            <legend className="text-sm font-medium text-foreground">Non-working days</legend>
            <CheckboxField id={`${id}-sat`} label="Exclude Saturdays" checked={weekend.saturday} onCheckedChange={(saturday) => setWeekend((w) => ({ ...w, saturday }))} />
            <CheckboxField id={`${id}-sun`} label="Exclude Sundays" checked={weekend.sunday} onCheckedChange={(sunday) => setWeekend((w) => ({ ...w, sunday }))} />
          </fieldset>
        </div>
      }
      results={
        <ToolResults
          label={counting ? "Business days" : "Result"}
          value={value}
          unit={unit}
          summary={summary}
          message={message}
          rows={rows}
          note="Holidays differ by country and employer, so they are not removed automatically. Subtract them yourself if needed."
          onReset={() => {
            reset();
            setWeekend(defaultWeekend);
          }}
        />
      }
    />
  );
}

/* --------------------------- Days between dates --------------------------- */

export function DaysBetween({ title }: { title: string }) {
  const id = useId();
  const { values, set, reset } = useFormValues({ start: "", end: "" });
  const [includeEnd, setIncludeEnd] = useState(false);
  const start = parseDate(values.start);
  const end = parseDate(values.end);
  const errors = { start: shownError(values.start, start), end: shownError(values.end, end) };
  const result = start.ok && end.ok ? daysBetween(start.value, end.value, includeEnd) : null;

  return (
    <CalculatorShell
      id={id}
      title={title}
      inputs={
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <InputField id={`${id}-start`} label="Start date" type="date" value={values.start} onChange={set("start")} error={errors.start} />
            <InputField id={`${id}-end`} label="End date" type="date" value={values.end} onChange={set("end")} error={errors.end} />
          </div>
          <CheckboxField id={`${id}-include`} label="Include the end date (add 1 day)" checked={includeEnd} onCheckedChange={setIncludeEnd} />
        </div>
      }
      results={
        <ToolResults
          label="Days"
          value={result ? result.days.toLocaleString("en-US") : null}
          unit={result?.days === 1 ? "day" : "days"}
          summary={
            result
              ? result.reversed
                ? "The end date is before the start date, so the difference is counted backwards."
                : `${plural(result.weeks, "week")} and ${plural(result.remainderDays, "day")}.`
              : undefined
          }
          message={messageFor(firstError(errors.start, errors.end), Boolean(result), "Choose a start and end date.")}
          rows={
            result
              ? [
                  { label: "Weeks and days", value: `${result.weeks} w ${result.remainderDays} d` },
                  { label: "Hours (24 per day)", value: (result.days * 24).toLocaleString("en-US") },
                ]
              : []
          }
          onReset={() => {
            reset();
            setIncludeEnd(false);
          }}
        />
      }
    />
  );
}

/* ---------------------------- Day of the week ---------------------------- */

export function DayOfWeek() {
  const id = useId();
  const { values, set, reset } = useFormValues({ date: "" });
  const date = parseDate(values.date);
  const error = shownError(values.date, date);
  const details = date.ok ? dayDetails(date.value) : null;

  return (
    <CalculatorShell
      id={id}
      title="Day of the Week"
      inputs={
        <div className="max-w-sm">
          <InputField id={`${id}-date`} label="Date" type="date" value={values.date} onChange={set("date")} error={error} />
        </div>
      }
      results={
        <ToolResults
          label="Day of the week"
          value={details?.weekday ?? null}
          summary={date.ok ? formatLongDate(date.value) : undefined}
          message={messageFor(error, date.ok, "Choose a date.")}
          rows={
            details
              ? [
                  { label: "Day of the year", value: `${details.dayOfYear} of ${details.daysInYear}` },
                  { label: "ISO week number", value: details.isoWeek },
                  { label: "Leap year", value: details.daysInYear === 366 ? "Yes" : "No" },
                ]
              : []
          }
          onReset={reset}
        />
      }
    />
  );
}

/* --------------------------- Days from today / since --------------------------- */

export function DaysFromToday() {
  const id = useId();
  const { values, set, reset } = useFormValues({ days: "100", direction: "after" });
  const now = useNow(60000);
  const days = parseNumber(values.days, { min: 0, max: 100000, integer: true });
  const error = shownError(values.days, days);
  const today = now !== null ? startOfDay(new Date(now)) : null;
  const result = days.ok && today ? addDays(today, values.direction === "before" ? -days.value : days.value) : null;

  return (
    <CalculatorShell
      id={id}
      title="Days From Today"
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField id={`${id}-days`} label="Number of days" min={0} max={100000} value={values.days} onChange={set("days")} error={error} />
          <SelectField
            id={`${id}-dir`}
            label="Direction"
            value={values.direction}
            options={[
              { value: "after", label: "After today" },
              { value: "before", label: "Before today" },
            ]}
            onValueChange={set("direction")}
          />
        </div>
      }
      results={
        <ToolResults
          label="Date"
          value={result ? shortDate(result) : null}
          summary={result ? formatLongDate(result) : undefined}
          message={messageFor(error, Boolean(result) || !days.ok || today === null, "Enter a number of days.")}
          rows={result && today ? [{ label: "Today", value: formatLongDate(today) }] : []}
          onReset={reset}
        />
      }
    />
  );
}

export function DaysSinceDate() {
  const id = useId();
  const { values, set, reset } = useFormValues({ date: "" });
  const now = useNow(60000);
  const date = parseDate(values.date);
  const error = shownError(values.date, date);
  const today = now !== null ? startOfDay(new Date(now)) : null;
  const diff = date.ok && today ? calendarDaysFrom(date.value, today) : null;
  const absolute = diff === null ? null : Math.abs(diff);

  return (
    <CalculatorShell
      id={id}
      title="Days Since Date"
      inputs={
        <div className="max-w-sm">
          <InputField id={`${id}-date`} label="Date" type="date" value={values.date} onChange={set("date")} error={error} />
        </div>
      }
      results={
        <ToolResults
          label={diff !== null && diff < 0 ? "Days until" : "Days since"}
          value={absolute !== null ? absolute.toLocaleString("en-US") : null}
          unit={absolute === 1 ? "day" : "days"}
          summary={
            diff === null || !date.ok
              ? undefined
              : diff === 0
                ? "That's today."
                : diff > 0
                  ? `${formatLongDate(date.value)} was ${plural(diff, "day")} ago.`
                  : `${formatLongDate(date.value)} is ${plural(-diff, "day")} from now.`
          }
          message={messageFor(error, date.ok, "Choose a date.")}
          rows={
            absolute !== null
              ? [
                  { label: "Weeks and days", value: `${Math.floor(absolute / 7)} w ${absolute % 7} d` },
                  { label: "Approximate months", value: (absolute / 30.437).toFixed(1) },
                ]
              : []
          }
          onReset={reset}
        />
      }
    />
  );
}
