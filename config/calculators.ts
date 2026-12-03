import { Pizza, type LucideIcon } from "lucide-react";

export interface CalculatorEntry {
  slug: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

/**
 * Registry of live calculators. Add an entry here (plus a folder in
 * `lib/calculators/` and a route in `app/`) to publish a new calculator.
 */
export const calculators: readonly CalculatorEntry[] = [
  {
    slug: "pizza",
    title: "Pizza Calculator",
    description:
      "Work out how many pizzas to order for any group, based on adults, children, appetite and pizza size.",
    href: "/pizza-calculator",
    icon: Pizza,
  },
];

export function getCalculator(slug: string): CalculatorEntry {
  const calculator = calculators.find((entry) => entry.slug === slug);
  if (!calculator) throw new Error(`Unknown calculator: ${slug}`);
  return calculator;
}
