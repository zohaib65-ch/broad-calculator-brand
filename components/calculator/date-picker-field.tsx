"use client";

import { format, isValid, parse } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldLabel } from "@/components/ui/field";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { describedBy, FieldMessage } from "./field-message";

const ISO = "yyyy-MM-dd";
const START = new Date(1900, 0);
const END = new Date(2100, 11);

function toDate(value: string): Date | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = parse(value, ISO, new Date());
  return isValid(date) ? date : undefined;
}

interface DatePickerFieldProps {
  id: string;
  label: string;
  /** YYYY-MM-DD, or "" when empty. */
  value: string;
  onChange: (value: string) => void;
  error?: string;
  description?: string;
  /** Days after this date can't be picked. */
  maxDate?: Date;
  /** Days before this date can't be picked. */
  minDate?: Date;
}

/** Labelled shadcn date picker (popover + calendar) that reads and writes YYYY-MM-DD strings. */
export function DatePickerField({ id, label, value, onChange, error, description, maxDate, minDate }: DatePickerFieldProps) {
  const [open, setOpen] = useState(false);
  const selected = toDate(value);
  // Limits are compared by calendar day so a ticking parent (e.g. a live countdown passing
  // `new Date(now)` every second) doesn't re-render the open month/year dropdowns and close them.
  const maxKey = maxDate ? format(maxDate, ISO) : "";
  const minKey = minDate ? format(minDate, ISO) : "";
  const { max, min, disabled } = useMemo(() => {
    const max = toDate(maxKey);
    const min = toDate(minKey);
    return {
      max,
      min,
      disabled: [...(max ? [{ after: max }] : []), ...(min ? [{ before: min }] : [])],
    };
  }, [maxKey, minKey]);
  const [month, setMonth] = useState<Date | undefined>(undefined);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  // shadcn's Calendar declares its slot components inline, so every re-render remounts the
  // month/year <select>s and closes an open native menu. Only re-render it when its own inputs change.
  const calendar = useMemo(() => {
    const selectedDate = toDate(value);
    return (
      <Calendar
        mode="single"
        selected={selectedDate}
        month={month}
        onMonthChange={setMonth}
        captionLayout="dropdown"
        startMonth={min ?? START}
        endMonth={max ?? END}
        disabled={disabled}
        onSelect={(date) => {
          if (!date) return;
          onChangeRef.current(format(date, ISO));
          setOpen(false);
        }}
      />
    );
  }, [value, month, min, max, disabled]);

  return (
    <Field data-invalid={Boolean(error)} className="gap-1.5">
      <FieldLabel htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </FieldLabel>
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (next) setMonth(selected ?? max);
        }}
      >
        <PopoverTrigger asChild>
          <Button
            id={id}
            type="button"
            variant="outline"
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy(id, Boolean(description), Boolean(error))}
            className={cn(
              "h-11 w-full justify-between px-3 text-base font-normal tabular-nums",
              !selected && "text-muted-foreground",
            )}
          >
            {selected ? format(selected, "d MMMM yyyy") : "Pick a date"}
            <CalendarIcon aria-hidden="true" className="size-4 text-muted-foreground" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto p-0"
          align="start"
          // The native month/year <select> menus can move focus outside the popover; only a
          // click outside or Escape should close it.
          onFocusOutside={(event) => event.preventDefault()}
        >
          {calendar}
        </PopoverContent>
      </Popover>
      <FieldMessage id={id} description={description} error={error} />
    </Field>
  );
}
