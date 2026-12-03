"use client";

import { useId } from "react";
import { CalculatorShell } from "@/components/calculator/calculator-shell";
import { InputField } from "@/components/calculator/input-field";
import { NumberField } from "@/components/calculator/number-field";
import { SelectField } from "@/components/calculator/select-field";
import {
  describeHMS,
  formatHMS,
  parse12Hour,
  parse24Hour,
  parseMilitary,
  roundTo,
  splitSeconds,
  to12Hour,
  toMilitary,
  toSeconds,
  type ClockTime,
} from "@/lib/tools/time";
import { parseNumber, type Parsed } from "@/lib/tools/validation";
import { firstError, shownError } from "./field-error";
import { ToolResults, type ResultLine } from "./tool-results";
import { useFormValues } from "./use-form-values";

/* --------------------------- Generic converter --------------------------- */

type FieldSpec =
  | { key: string; kind: "text"; label: string; placeholder?: string; inputMode?: "decimal"; description?: string }
  | { key: string; kind: "stepper"; label: string; min: number; max: number };

interface ConversionOutput {
  value: string;
  unit?: string;
  summary?: string;
  rows: ResultLine[];
  formula: string[];
}

interface ConverterProps {
  title: string;
  fields: readonly FieldSpec[];
  defaults: Record<string, string>;
  /** Parses one raw field value. */
  parse: (key: string, raw: string) => Parsed<unknown>;
  convert: (parsed: Record<string, unknown>) => ConversionOutput;
  resultLabel: string;
}

/** Instant converter: validates every field and shows the result as the user types. */
function Converter({ title, fields, defaults, parse, convert, resultLabel }: ConverterProps) {
  const id = useId();
  const { values, set, reset } = useFormValues(defaults);

  const parsed = Object.fromEntries(fields.map((field) => [field.key, parse(field.key, values[field.key] ?? "")]));
  const errors = Object.fromEntries(fields.map((field) => [field.key, shownError(values[field.key] ?? "", parsed[field.key])]));
  const valid = fields.every((field) => parsed[field.key].ok);
  const output = valid
    ? convert(Object.fromEntries(fields.map((field) => [field.key, (parsed[field.key] as { value: unknown }).value])))
    : null;
  const error = firstError(...Object.values(errors));

  return (
    <CalculatorShell
      id={id}
      title={title}
      description="Results update as you type."
      inputs={
        <div className={fields.length > 1 ? "grid gap-4 sm:grid-cols-3" : "max-w-sm"}>
          {fields.map((field) =>
            field.kind === "stepper" ? (
              <NumberField
                key={field.key}
                id={`${id}-${field.key}`}
                label={field.label}
                min={field.min}
                max={field.max}
                value={values[field.key] ?? ""}
                onChange={set(field.key)}
                error={errors[field.key]}
              />
            ) : (
              <InputField
                key={field.key}
                id={`${id}-${field.key}`}
                label={field.label}
                placeholder={field.placeholder}
                inputMode={field.inputMode}
                description={field.description}
                value={values[field.key] ?? ""}
                onChange={set(field.key)}
                error={errors[field.key]}
              />
            ),
          )}
        </div>
      }
      results={
        <ToolResults
          label={resultLabel}
          value={output?.value ?? null}
          unit={output?.unit}
          summary={output?.summary}
          message={error ? { tone: "error", text: error } : !output ? { tone: "info", text: "Fill in the fields to see the result." } : undefined}
          rows={output?.rows ?? []}
          formula={output?.formula}
          onReset={reset}
        />
      }
    />
  );
}

/* ------------------------------ Shared parts ----------------------------- */

const hmsFields: readonly FieldSpec[] = [
  { key: "hours", kind: "stepper", label: "Hours", min: 0, max: 100000 },
  { key: "minutes", kind: "stepper", label: "Minutes", min: 0, max: 59 },
  { key: "seconds", kind: "stepper", label: "Seconds", min: 0, max: 59 },
];

const parseHms = (key: string, raw: string) =>
  parseNumber(raw, { min: 0, max: key === "hours" ? 100000 : 59, integer: true });

const hmsDefaults = { hours: "2", minutes: "30", seconds: "45" };

const asTime = (values: Record<string, unknown>): ClockTime => ({
  hours: values.hours as number,
  minutes: values.minutes as number,
  seconds: values.seconds as number,
});

function hmsRows(totalSeconds: number): ResultLine[] {
  const { hours, minutes, seconds } = splitSeconds(totalSeconds);
  return [
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];
}

/* ------------------------------- Converters ------------------------------ */

export function TwentyFourToTwelve() {
  return (
    <Converter
      title="24-Hour to 12-Hour"
      resultLabel="12-hour time"
      fields={[{ key: "time", kind: "text", label: "24-hour time", placeholder: "14:30", description: "HH:MM or HH:MM:SS, from 00:00 to 23:59." }]}
      defaults={{ time: "14:30" }}
      parse={(_, raw) => parse24Hour(raw)}
      convert={(values) => {
        const time = values.time as ClockTime;
        const withSeconds = time.seconds > 0;
        return {
          value: to12Hour(time, withSeconds),
          rows: [
            { label: "Military time", value: toMilitary(time) },
            { label: "Period", value: time.hours < 12 ? "AM (midnight to noon)" : "PM (noon to midnight)" },
          ],
          formula: [
            "00:MM → 12:MM AM (midnight hour)",
            "01:MM–11:MM → same hour, AM",
            "12:MM → 12:MM PM (noon hour)",
            "13:MM–23:MM → hour − 12, PM",
          ],
        };
      }}
    />
  );
}

export function DecimalHoursToHms() {
  return (
    <Converter
      title="Decimal Hours to HH:MM:SS"
      resultLabel="Time"
      fields={[{ key: "hours", kind: "text", label: "Decimal hours", placeholder: "7.75", inputMode: "decimal" }]}
      defaults={{ hours: "7.75" }}
      parse={(_, raw) => parseNumber(raw, { min: 0, max: 100000, label: "a number of hours" })}
      convert={(values) => {
        const seconds = (values.hours as number) * 3600;
        return {
          value: formatHMS(seconds),
          summary: describeHMS(seconds),
          rows: hmsRows(seconds),
          formula: ["Hours = whole part", "Minutes = decimal part × 60", "Seconds = remaining decimal × 60 (rounded)"],
        };
      }}
    />
  );
}

function unitToHms(unit: "minutes" | "seconds") {
  const factor = unit === "minutes" ? 60 : 1;
  return function UnitConverter() {
    return (
      <Converter
        title={`${unit === "minutes" ? "Minutes" : "Seconds"} to HH:MM:SS`}
        resultLabel="Time"
        fields={[{ key: "amount", kind: "text", label: unit === "minutes" ? "Minutes" : "Seconds", placeholder: unit === "minutes" ? "135" : "4000", inputMode: "decimal" }]}
        defaults={{ amount: unit === "minutes" ? "135" : "4000" }}
        parse={(_, raw) => parseNumber(raw, { min: 0, max: 1e9, label: `a number of ${unit}` })}
        convert={(values) => {
          const seconds = (values.amount as number) * factor;
          return {
            value: formatHMS(seconds),
            summary: describeHMS(seconds),
            rows: [...hmsRows(seconds), { label: "Decimal hours", value: roundTo(seconds / 3600) }],
            formula:
              unit === "minutes"
                ? ["Hours = minutes ÷ 60 (whole part)", "Minutes = remainder", "Seconds = decimal minutes × 60"]
                : ["Hours = seconds ÷ 3,600 (whole part)", "Minutes = remainder ÷ 60 (whole part)", "Seconds = what is left"],
          };
        }}
      />
    );
  };
}

export const MinutesToHms = unitToHms("minutes");
export const SecondsToHms = unitToHms("seconds");

type TimeTarget = "decimal" | "hours" | "minutes" | "seconds";

const targets: Record<TimeTarget, { title: string; label: string; unit: string; formula: string[]; value: (s: number) => string }> = {
  decimal: {
    title: "Time to Decimal",
    label: "Decimal hours",
    unit: "hours",
    formula: ["Decimal hours = hours + minutes ÷ 60 + seconds ÷ 3,600"],
    value: (s) => roundTo(s / 3600, 6),
  },
  hours: {
    title: "Time to Hours",
    label: "Total hours",
    unit: "hours",
    formula: ["Hours = hours + minutes ÷ 60 + seconds ÷ 3,600"],
    value: (s) => roundTo(s / 3600, 6),
  },
  minutes: {
    title: "Time to Minutes",
    label: "Total minutes",
    unit: "minutes",
    formula: ["Minutes = hours × 60 + minutes + seconds ÷ 60"],
    value: (s) => roundTo(s / 60, 4),
  },
  seconds: {
    title: "Time to Seconds",
    label: "Total seconds",
    unit: "seconds",
    formula: ["Seconds = hours × 3,600 + minutes × 60 + seconds"],
    value: (s) => s.toLocaleString("en-US"),
  },
};

function timeTo(target: TimeTarget) {
  const config = targets[target];
  return function TimeConverter() {
    return (
      <Converter
        title={config.title}
        resultLabel={config.label}
        fields={hmsFields}
        defaults={hmsDefaults}
        parse={parseHms}
        convert={(values) => {
          const seconds = toSeconds(asTime(values));
          // The other units, leaving out the one already shown as the main result.
          const rows: (ResultLine & { unit: string })[] = [
            { unit: "hours", label: "Decimal hours", value: roundTo(seconds / 3600, 6) },
            { unit: "minutes", label: "Minutes", value: roundTo(seconds / 60, 4) },
            { unit: "seconds", label: "Seconds", value: seconds.toLocaleString("en-US") },
          ];
          if (target === "decimal") rows.push({ unit: "days", label: "Decimal days", value: roundTo(seconds / 86400, 6) });
          return {
            value: config.value(seconds),
            unit: config.unit,
            summary: `${formatHMS(seconds)} is ${config.value(seconds)} ${config.unit}.`,
            rows: rows.filter((row) => row.unit !== config.unit),
            formula: config.formula,
          };
        }}
      />
    );
  };
}

export const TimeToDecimal = timeTo("decimal");
export const TimeToHours = timeTo("hours");
export const TimeToMinutes = timeTo("minutes");
export const TimeToSeconds = timeTo("seconds");

/* ------------------------------ Military time ----------------------------- */

type MilitaryMode = "to-standard" | "to-military";

export function MilitaryTime() {
  const id = useId();
  const { values, set, reset, setValues } = useFormValues({ mode: "to-standard", time: "1430" });
  const mode = values.mode as MilitaryMode;
  const parsed = mode === "to-standard" ? parseMilitary(values.time) : parse12Hour(values.time);
  const error = shownError(values.time, parsed);
  const time = parsed.ok ? parsed.value : null;

  return (
    <CalculatorShell
      id={id}
      title="Military Time Converter"
      description="Results update as you type."
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            id={`${id}-mode`}
            label="Convert"
            value={mode}
            options={[
              { value: "to-standard", label: "Military → standard" },
              { value: "to-military", label: "Standard → military" },
            ]}
            onValueChange={(next) => setValues({ mode: next, time: next === "to-standard" ? "1430" : "2:30 PM" })}
          />
          <InputField
            id={`${id}-time`}
            label={mode === "to-standard" ? "Military time" : "Standard time"}
            placeholder={mode === "to-standard" ? "1430" : "2:30 PM"}
            inputMode={mode === "to-standard" ? "numeric" : undefined}
            value={values.time}
            onChange={set("time")}
            error={error}
            description={mode === "to-standard" ? "Four digits, 0000 to 2359." : "For example 7:15 AM or 11:30 PM."}
          />
        </div>
      }
      results={
        <ToolResults
          label={mode === "to-standard" ? "Standard time" : "Military time"}
          value={time ? (mode === "to-standard" ? to12Hour(time) : toMilitary(time)) : null}
          summary={time ? `Said as "${toMilitary(time)} hours".` : undefined}
          message={error ? { tone: "error", text: error } : !time ? { tone: "info", text: "Enter a time to convert." } : undefined}
          rows={time ? [{ label: "24-hour clock", value: `${String(time.hours).padStart(2, "0")}:${String(time.minutes).padStart(2, "0")}` }] : []}
          formula={[
            "0000–0059 → 12:00–12:59 AM",
            "0100–1159 → 1:00–11:59 AM",
            "1200–1259 → 12:00–12:59 PM",
            "1300–2359 → subtract 1200, PM",
          ]}
          onReset={reset}
        />
      }
    />
  );
}
