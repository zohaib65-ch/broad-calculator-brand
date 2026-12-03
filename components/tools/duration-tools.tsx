"use client";

import { useId, useState } from "react";
import { X } from "lucide-react";
import { CalculatorShell } from "@/components/calculator/calculator-shell";
import { InputField } from "@/components/calculator/input-field";
import { NumberField } from "@/components/calculator/number-field";
import { SelectField } from "@/components/calculator/select-field";
import { Button } from "@/components/ui/button";
import {
  averageSeconds,
  downloadSeconds,
  SIZE_UNITS,
  SPEED_UNITS,
  splitMinutes,
  sumHoursMinutes,
  type SizeUnit,
  type SpeedUnit,
} from "@/lib/tools/durations";
import { describeHMS, formatHMS, parseDuration, roundTo } from "@/lib/tools/time";
import { parseNumber } from "@/lib/tools/validation";
import { firstError, shownError } from "./field-error";
import { ToolResults } from "./tool-results";
import { useFormValues } from "./use-form-values";

const MAX_ROWS = 30;

/** Ids for rows added in the browser (default rows use fixed ids so server and client HTML match). */
let nextRowId = 0;
const rowId = () => `row-${++nextRowId}`;

function RemoveButton({ label, onClick, disabled }: { label: string; onClick: () => void; disabled: boolean }) {
  return (
    <Button type="button" variant="ghost" size="icon" onClick={onClick} disabled={disabled} aria-label={label} className="mt-[26px] text-muted-foreground">
      <X className="size-4" aria-hidden="true" />
    </Button>
  );
}

/* ------------------------------- Average time ------------------------------ */

const averageDefaults = () => ["0:42:15", "0:44:03", "0:41:50"].map((value, index) => ({ id: `default-${index}`, value }));

export function AverageTime() {
  const id = useId();
  const [rows, setRows] = useState(averageDefaults);
  const parsed = rows.map((row) => parseDuration(row.value));
  const errors = rows.map((row, index) => shownError(row.value, parsed[index]));
  const valid = parsed.flatMap((item) => (item.ok ? [item.value] : []));
  const allValid = valid.length === rows.length && rows.length > 0;
  const average = allValid ? averageSeconds(valid) : null;
  const total = valid.reduce((sum, value) => sum + value, 0);

  const update = (rowIdValue: string, value: string) =>
    setRows((current) => current.map((row) => (row.id === rowIdValue ? { ...row, value } : row)));

  return (
    <CalculatorShell
      id={id}
      title="Average Time Calculator"
      description="Enter each time as H:MM:SS or H:MM."
      inputs={
        <div className="space-y-3">
          {rows.map((row, index) => (
            <div key={row.id} className="flex items-start gap-2">
              <div className="flex-1">
                <InputField
                  id={`${id}-${row.id}`}
                  label={`Time ${index + 1}`}
                  placeholder="0:42:15"
                  value={row.value}
                  onChange={(value) => update(row.id, value)}
                  error={errors[index]}
                />
              </div>
              <RemoveButton
                label={`Remove time ${index + 1}`}
                disabled={rows.length <= 1}
                onClick={() => setRows((current) => current.filter((item) => item.id !== row.id))}
              />
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            disabled={rows.length >= MAX_ROWS}
            onClick={() => setRows((current) => [...current, { id: rowId(), value: "" }])}
          >
            Add a time
          </Button>
        </div>
      }
      results={
        <ToolResults
          label="Average time"
          value={average !== null ? formatHMS(average) : null}
          summary={average !== null ? describeHMS(average) : undefined}
          message={
            firstError(...errors)
              ? { tone: "error", text: firstError(...errors) as string }
              : !allValid
                ? { tone: "info", text: "Fill in every time, or remove empty rows." }
                : undefined
          }
          rows={allValid ? [{ label: "Number of times", value: rows.length }, { label: "Total", value: formatHMS(total) }] : []}
          formula={["Average = total of all times ÷ number of times (rounded to the nearest second)"]}
          onReset={() => setRows(averageDefaults())}
        />
      }
    />
  );
}

/* ---------------------------- Hours and minutes ---------------------------- */

interface Entry {
  id: string;
  operation: string;
  hours: string;
  minutes: string;
}

const entryDefaults = (): Entry[] => [
  { id: "default-0", operation: "add", hours: "2", minutes: "45" },
  { id: "default-1", operation: "add", hours: "1", minutes: "30" },
];

export function HoursAndMinutes() {
  const id = useId();
  const [entries, setEntries] = useState(entryDefaults);
  const parsed = entries.map((entry) => ({
    hours: parseNumber(entry.hours, { min: 0, max: 100000, integer: true }),
    minutes: parseNumber(entry.minutes, { min: 0, max: 59, integer: true }),
  }));
  const errors = entries.map((entry, index) => ({
    hours: shownError(entry.hours, parsed[index].hours),
    minutes: shownError(entry.minutes, parsed[index].minutes),
  }));
  const allValid = parsed.every((item) => item.hours.ok && item.minutes.ok);
  const total = allValid
    ? sumHoursMinutes(
        entries.map((entry, index) => ({
          sign: entry.operation === "subtract" ? -1 : 1,
          hours: (parsed[index].hours as { value: number }).value,
          minutes: (parsed[index].minutes as { value: number }).value,
        })),
      )
    : null;
  const split = total !== null ? splitMinutes(total) : null;
  const update = (entryId: string, field: keyof Entry) => (value: string) =>
    setEntries((current) => current.map((entry) => (entry.id === entryId ? { ...entry, [field]: value } : entry)));
  const error = firstError(...errors.flatMap((item) => [item.hours, item.minutes]));

  return (
    <CalculatorShell
      id={id}
      title="Hours and Minutes Calculator"
      inputs={
        <div className="space-y-5">
          {entries.map((entry, index) => (
            <fieldset key={entry.id} className="border-b pb-5">
              <legend className="mb-3 text-sm font-semibold text-foreground">Entry {index + 1}</legend>
              <div className="flex items-start gap-2">
                <div className="grid flex-1 gap-3 sm:grid-cols-3">
                  <SelectField
                    id={`${id}-${entry.id}-op`}
                    label="Operation"
                    value={entry.operation}
                    options={[
                      { value: "add", label: index === 0 ? "Start with" : "Add" },
                      { value: "subtract", label: "Subtract" },
                    ]}
                    onValueChange={update(entry.id, "operation")}
                  />
                  <NumberField id={`${id}-${entry.id}-h`} label="Hours" min={0} max={100000} value={entry.hours} onChange={update(entry.id, "hours")} error={errors[index].hours} />
                  <NumberField id={`${id}-${entry.id}-m`} label="Minutes" min={0} max={59} value={entry.minutes} onChange={update(entry.id, "minutes")} error={errors[index].minutes} />
                </div>
                <RemoveButton
                  label={`Remove entry ${index + 1}`}
                  disabled={entries.length <= 1}
                  onClick={() => setEntries((current) => current.filter((item) => item.id !== entry.id))}
                />
              </div>
            </fieldset>
          ))}
          <Button
            type="button"
            variant="outline"
            disabled={entries.length >= MAX_ROWS}
            onClick={() => setEntries((current) => [...current, { id: rowId(), operation: "add", hours: "0", minutes: "0" }])}
          >
            Add an entry
          </Button>
        </div>
      }
      results={
        <ToolResults
          label="Total"
          value={split ? `${split.negative ? "−" : ""}${split.hours} h ${split.minutes} min` : null}
          message={error ? { tone: "error", text: error } : undefined}
          rows={
            total !== null
              ? [
                  { label: "Decimal hours", value: roundTo(total / 60, 4) },
                  { label: "Total minutes", value: total.toLocaleString("en-US") },
                ]
              : []
          }
          formula={["Total minutes = Σ (± (hours × 60 + minutes))", "Hours = total ÷ 60 (whole part), minutes = remainder"]}
          onReset={() => setEntries(entryDefaults())}
        />
      }
    />
  );
}

/* ------------------------------ Download time ------------------------------ */

const sizeOptions = (Object.keys(SIZE_UNITS) as SizeUnit[]).map((unit) => ({ value: unit, label: unit }));
const speedOptions = (Object.keys(SPEED_UNITS) as SpeedUnit[]).map((unit) => ({ value: unit, label: unit }));

export function DownloadTime() {
  const id = useId();
  const { values, set, reset } = useFormValues({ size: "5", sizeUnit: "GB", speed: "100", speedUnit: "Mbps" });
  const size = parseNumber(values.size, { min: 0.001, max: 1e6, label: "a file size" });
  const speed = parseNumber(values.speed, { min: 0.001, max: 1e6, label: "a speed" });
  const errors = { size: shownError(values.size, size), speed: shownError(values.speed, speed) };
  const seconds =
    size.ok && speed.ok ? downloadSeconds(size.value, values.sizeUnit as SizeUnit, speed.value, values.speedUnit as SpeedUnit) : null;

  return (
    <CalculatorShell
      id={id}
      title="Download Time Calculator"
      inputs={
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
            <InputField id={`${id}-size`} label="File size" inputMode="decimal" value={values.size} onChange={set("size")} error={errors.size} />
            <SelectField id={`${id}-size-unit`} label="Size unit" value={values.sizeUnit} options={sizeOptions} onValueChange={set("sizeUnit")} />
          </div>
          <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
            <InputField id={`${id}-speed`} label="Download speed" inputMode="decimal" value={values.speed} onChange={set("speed")} error={errors.speed} />
            <SelectField id={`${id}-speed-unit`} label="Speed unit" value={values.speedUnit} options={speedOptions} onValueChange={set("speedUnit")} />
          </div>
        </div>
      }
      results={
        <ToolResults
          label="Estimated download time"
          value={seconds !== null ? formatHMS(Math.max(seconds, seconds > 0 ? 1 : 0)) : null}
          summary={seconds !== null ? (seconds < 1 ? "Less than a second." : describeHMS(seconds)) : undefined}
          message={firstError(errors.size, errors.speed) ? { tone: "error", text: firstError(errors.size, errors.speed) as string } : undefined}
          rows={seconds !== null ? [{ label: "Total seconds", value: roundTo(seconds, 2) }] : []}
          formula={["Time (s) = file size in bytes × 8 ÷ speed in bits per second", "1 KB = 1,000 bytes; 1 Mbps = 1,000,000 bits per second"]}
          note="Real downloads are usually slower than the advertised speed because of network overhead, Wi-Fi quality and server limits."
          onReset={reset}
        />
      }
    />
  );
}
