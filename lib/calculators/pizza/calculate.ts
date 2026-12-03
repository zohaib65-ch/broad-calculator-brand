import { PIZZA_LIMITS } from "./config";

export interface PizzaCalculationInput {
  adults: number;
  children: number;
  slicesPerAdult: number;
  slicesPerChild: number;
  slicesPerPizza: number;
}

export type PizzaCalculationResult =
  | {
      status: "ok";
      totalGuests: number;
      requiredSlices: number;
      pizzas: number;
      availableSlices: number;
      leftoverSlices: number;
    }
  /** Nobody to feed. */
  | { status: "no-guests"; totalGuests: 0 }
  /** Guests exist, but every slices-per-person value is 0. */
  | { status: "no-slices"; totalGuests: number }
  /** Values outside the supported range (should be caught by the schema first). */
  | { status: "invalid" };

function isWholeNumberInRange(value: number, min: number, max: number): boolean {
  return Number.isInteger(value) && value >= min && value <= max;
}

function isValidInput(input: PizzaCalculationInput): boolean {
  const { people, slicesPerPerson, slicesPerPizza } = PIZZA_LIMITS;
  return (
    isWholeNumberInRange(input.adults, people.min, people.max) &&
    isWholeNumberInRange(input.children, people.min, people.max) &&
    isWholeNumberInRange(input.slicesPerAdult, slicesPerPerson.min, slicesPerPerson.max) &&
    isWholeNumberInRange(input.slicesPerChild, slicesPerPerson.min, slicesPerPerson.max) &&
    isWholeNumberInRange(input.slicesPerPizza, slicesPerPizza.min, slicesPerPizza.max)
  );
}

/**
 * Pure pizza calculation.
 *
 * Required slices = (adults × slices per adult) + (children × slices per child)
 * Pizzas          = ceil(required slices ÷ slices per pizza)
 * Available       = pizzas × slices per pizza
 * Leftover        = available − required
 */
export function calculatePizza(input: PizzaCalculationInput): PizzaCalculationResult {
  if (!isValidInput(input)) return { status: "invalid" };

  const totalGuests = input.adults + input.children;
  if (totalGuests === 0) return { status: "no-guests", totalGuests: 0 };

  const requiredSlices =
    input.adults * input.slicesPerAdult + input.children * input.slicesPerChild;
  if (requiredSlices === 0) return { status: "no-slices", totalGuests };

  const pizzas = Math.ceil(requiredSlices / input.slicesPerPizza);
  const availableSlices = pizzas * input.slicesPerPizza;

  return {
    status: "ok",
    totalGuests,
    requiredSlices,
    pizzas,
    availableSlices,
    leftoverSlices: availableSlices - requiredSlices,
  };
}

function plural(count: number, singular: string, pluralForm = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : pluralForm}`;
}

/** Plain-language summary, e.g. "For 14 guests, order 4 Large pizzas (40 slices)…". */
export function summarizePizzaResult(
  result: Extract<PizzaCalculationResult, { status: "ok" }>,
  sizeLabel: string,
): string {
  const order = `For ${plural(result.totalGuests, "guest")}, order ${result.pizzas} ${sizeLabel} ${
    result.pizzas === 1 ? "pizza" : "pizzas"
  } (${plural(result.availableSlices, "slice")}).`;
  const leftover =
    result.leftoverSlices === 0
      ? "That covers every slice exactly, with nothing left over."
      : `You'll have about ${plural(result.leftoverSlices, "slice")} left over.`;
  return `${order} ${leftover}`;
}
