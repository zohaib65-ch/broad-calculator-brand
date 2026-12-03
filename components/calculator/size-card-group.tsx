import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export interface SizeOption<T extends string> {
  value: T;
  label: string;
  detail: string;
  /** Number of slices drawn on the mini pizza. */
  slices: number;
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

/** Flat mini pizza: crust, cheese, a few pepperoni and the real number of cut lines. */
function MiniPizza({ size, slices }: { size: number; slices: number }) {
  const cuts = Array.from({ length: slices / 2 }, (_, index) => {
    const angle = (index * Math.PI) / (slices / 2);
    return { x: 14 * Math.cos(angle), y: 14 * Math.sin(angle) };
  });
  return (
    <svg width={size} height={size} viewBox="-20 -20 40 40" aria-hidden="true">
      <circle r="19" fill="#E9B872" />
      <circle r="15.5" fill="#F6D58E" />
      {cuts.map(({ x, y }) => (
        <line key={`${x}-${y}`} x1={-x} y1={-y} x2={x} y2={y} stroke="#E2AE68" strokeWidth="1" />
      ))}
      <circle cx="-6" cy="-5" r="2.6" fill="#C2410C" />
      <circle cx="6.5" cy="-2" r="2.2" fill="#C2410C" />
      <circle cx="-1.5" cy="7" r="2.4" fill="#C2410C" />
    </svg>
  );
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
        const pizza = 32 + option.scale * 20;
        return (
          <label
            key={option.value}
            htmlFor={itemId}
            className="flex cursor-pointer flex-col items-start gap-2 rounded-md border border-input px-3 pt-2 pb-3 text-muted-foreground transition-colors hover:border-foreground/30 has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-ring has-[button:focus-visible]:ring-offset-2 has-data-[state=checked]:text-foreground has-data-[state=checked]:border-tomato has-data-[state=checked]:shadow-[inset_0_0_0_0.5px_var(--color-tomato)]"
          >
            <RadioGroupItem id={itemId} value={option.value} className="sr-only" />
            <span className="flex h-[52px] items-end">
              <MiniPizza size={pizza} slices={option.slices} />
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
