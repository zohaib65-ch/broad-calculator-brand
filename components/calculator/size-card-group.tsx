import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export interface SizeOption<T extends string> {
  value: T;
  label: string;
  detail: string;
  /** Relative visual size, 0–1. */
  scale: number;
}

interface SizeCardGroupProps<T extends string> {
  id: string;
  /** Id of the element that labels the group. */
  labelledBy: string;
  value: T;
  options: readonly SizeOption<T>[];
  onValueChange: (value: T) => void;
}

/** Segmented size selector: a keyboard-accessible radio group (arrow keys move the selection). */
export function SizeCardGroup<T extends string>({ id, labelledBy, value, options, onValueChange }: SizeCardGroupProps<T>) {
  return (
    <RadioGroup
      value={value}
      onValueChange={(next) => {
        const option = options.find((item) => item.value === next);
        if (option) onValueChange(option.value);
      }}
      aria-labelledby={labelledBy}
      className="grid grid-cols-2 gap-2 sm:grid-cols-4"
    >
      {options.map((option) => {
        const itemId = `${id}-${option.value}`;
        const circle = 12 + option.scale * 12;
        return (
          <label
            key={option.value}
            htmlFor={itemId}
            className="flex cursor-pointer flex-col items-start gap-2 rounded-md border border-input p-3 text-muted-foreground transition-colors hover:border-foreground/30 has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-ring has-[button:focus-visible]:ring-offset-2 has-data-[state=checked]:text-foreground has-data-[state=checked]:border-tomato has-data-[state=checked]:shadow-[inset_0_0_0_0.5px_var(--color-tomato)]"
          >
            <RadioGroupItem id={itemId} value={option.value} className="sr-only" />
            <span className="flex h-6 items-center" aria-hidden="true">
              <span className="rounded-full border-[1.5px] border-saffron" style={{ width: circle, height: circle }} />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-sm font-medium">{option.label}</span>
              <span className="mt-0.5 block text-xs tabular-nums">{option.detail}</span>
            </span>
          </label>
        );
      })}
    </RadioGroup>
  );
}
