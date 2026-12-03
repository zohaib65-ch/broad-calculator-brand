import { z } from "zod";
import { PIZZA_DEFAULTS, PIZZA_LIMITS, PIZZA_SIZE_VALUES } from "./config";

/**
 * Validates a raw text input as a whole number within [min, max].
 * Text inputs are used (not type="number") so that decimals, negatives and
 * non-numeric values can be detected and explained to the user.
 */
function wholeNumber({ min, max }: { min: number; max: number }) {
  const message = `Enter a whole number from ${min} to ${max}.`;
  return z
    .string()
    .trim()
    .min(1, { message: "This field is required." })
    .regex(/^\d+$/, { message })
    .transform(Number)
    .pipe(z.number().int().min(min, { message }).max(max, { message }));
}

export const pizzaInputSchema = z.object({
  adults: wholeNumber(PIZZA_LIMITS.people),
  children: wholeNumber(PIZZA_LIMITS.people),
  slicesPerAdult: wholeNumber(PIZZA_LIMITS.slicesPerPerson),
  slicesPerChild: wholeNumber(PIZZA_LIMITS.slicesPerPerson),
  size: z.enum(PIZZA_SIZE_VALUES),
  slicesPerPizza: wholeNumber(PIZZA_LIMITS.slicesPerPizza),
});

/** Raw form values (strings as typed by the user). */
export type PizzaFormValues = z.input<typeof pizzaInputSchema>;
/** Parsed, validated values used by the calculation. */
export type PizzaInput = z.output<typeof pizzaInputSchema>;
export type PizzaField = keyof PizzaFormValues;

export const PIZZA_DEFAULT_FORM_VALUES: PizzaFormValues = {
  adults: String(PIZZA_DEFAULTS.adults),
  children: String(PIZZA_DEFAULTS.children),
  slicesPerAdult: String(PIZZA_DEFAULTS.slicesPerAdult),
  slicesPerChild: String(PIZZA_DEFAULTS.slicesPerChild),
  size: PIZZA_DEFAULTS.size,
  slicesPerPizza: String(PIZZA_DEFAULTS.slicesPerPizza),
};
