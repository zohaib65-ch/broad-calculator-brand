import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { DatePickerField } from "./date-picker-field";
import { describedBy, FieldMessage } from "./field-message";

interface InputFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** "date" renders the shadcn calendar picker; "time" uses the native time input. */
  type?: "text" | "date" | "time";
  inputMode?: "text" | "numeric" | "decimal";
  placeholder?: string;
  /** For type="time": 1 shows seconds. */
  step?: number;
  error?: string;
  description?: string;
  ref?: React.Ref<HTMLInputElement>;
  /** type="date" only: latest selectable day. */
  maxDate?: Date;
  /** type="date" only: earliest selectable day. */
  minDate?: Date;
}

/** Labelled single-line input with description and inline error (text + icon). */
export function InputField({
  id,
  label,
  value,
  onChange,
  type = "text",
  inputMode,
  placeholder,
  step,
  error,
  description,
  ref,
  maxDate,
  minDate,
}: InputFieldProps) {
  if (type === "date") {
    return (
      <DatePickerField
        id={id}
        label={label}
        value={value}
        onChange={onChange}
        error={error}
        description={description}
        maxDate={maxDate}
        minDate={minDate}
      />
    );
  }
  return (
    <Field data-invalid={Boolean(error)} className="gap-1.5">
      <FieldLabel htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </FieldLabel>
      <Input
        ref={ref}
        id={id}
        name={id}
        type={type}
        inputMode={inputMode}
        placeholder={placeholder}
        step={step}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, Boolean(description), Boolean(error))}
        className="text-base tabular-nums"
      />
      <FieldMessage id={id} description={description} error={error} />
    </Field>
  );
}
