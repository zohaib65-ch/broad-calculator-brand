import { ChevronDown } from "lucide-react";
import { Field, FieldLabel } from "@/components/ui/field";
import { describedBy, FieldMessage } from "./field-message";

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface SelectFieldProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: readonly SelectOption<T>[];
  onValueChange: (value: T) => void;
  description?: string;
}

/** Labelled native select (fully keyboard accessible, native picker on mobile). */
export function SelectField<T extends string>({ id, label, value, options, onValueChange, description }: SelectFieldProps<T>) {
  return (
    <Field className="gap-1.5">
      <FieldLabel htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </FieldLabel>
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          onChange={(event) => {
            const option = options.find((item) => item.value === event.target.value);
            if (option) onValueChange(option.value);
          }}
          aria-describedby={describedBy(id, Boolean(description), false)}
          className="h-11 w-full appearance-none rounded-md border border-input bg-background pr-9 pl-3 text-base text-foreground outline-none focus-visible:border-tomato focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
      <FieldMessage id={id} description={description} />
    </Field>
  );
}
