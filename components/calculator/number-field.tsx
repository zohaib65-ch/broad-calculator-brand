import { Minus, Plus } from "lucide-react";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { describedBy, FieldMessage } from "./field-message";

interface NumberFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  min: number;
  max: number;
  error?: string;
  description?: string;
  ref?: React.Ref<HTMLInputElement>;
}

/** Steps a raw text value by ±1, clamped to [min, max]. Non-numeric text restarts from `min`. */
function step(value: string, delta: 1 | -1, min: number, max: number): string {
  const current = /^\s*\d+\s*$/.test(value) ? Number(value) : min - delta;
  return String(Math.min(max, Math.max(min, current + delta)));
}

const stepperClass =
  "flex size-11 shrink-0 items-center justify-center text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-35";

/** Labelled whole-number input with compact −/+ steppers and an inline error. */
export function NumberField({ id, label, value, onChange, min, max, error, description, ref }: NumberFieldProps) {
  const numeric = /^\s*\d+\s*$/.test(value) ? Number(value) : null;
  return (
    <Field data-invalid={Boolean(error)} className="gap-1.5">
      <FieldLabel htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </FieldLabel>
      <div
        className={cn(
          "flex h-11 items-stretch rounded-md border border-input bg-background transition-colors focus-within:border-tomato",
          error && "border-destructive focus-within:border-destructive",
        )}
      >
        <button
          type="button"
          className={stepperClass}
          onClick={() => onChange(step(value, -1, min, max))}
          disabled={numeric !== null && numeric <= min}
          aria-label={`Decrease ${label.toLowerCase()}`}
          aria-controls={id}
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <Input
          ref={ref}
          id={id}
          name={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(id, Boolean(description), Boolean(error))}
          className="h-full min-w-0 flex-1 rounded-none border-0 bg-transparent px-0 text-center text-base font-medium text-foreground tabular-nums focus-visible:ring-0 aria-invalid:ring-0"
        />
        <button
          type="button"
          className={stepperClass}
          onClick={() => onChange(step(value, 1, min, max))}
          disabled={numeric !== null && numeric >= max}
          aria-label={`Increase ${label.toLowerCase()}`}
          aria-controls={id}
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </div>
      <FieldMessage id={id} description={description} error={error} />
    </Field>
  );
}
