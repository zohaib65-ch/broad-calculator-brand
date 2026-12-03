/**
 * Pizza sizes with typical values. Real pizzerias vary, so these are only
 * starting points that the user can override.
 */
export const PIZZA_SIZES = [
  { value: "small", label: "Small", diameterIn: "10", diameterCm: "25", defaultSlices: 6 },
  { value: "medium", label: "Medium", diameterIn: "12", diameterCm: "30", defaultSlices: 8 },
  { value: "large", label: "Large", diameterIn: "14", diameterCm: "35", defaultSlices: 10 },
  { value: "extra-large", label: "Extra Large", diameterIn: "16–18", diameterCm: "40–45", defaultSlices: 12 },
] as const;

export type PizzaSize = (typeof PIZZA_SIZES)[number]["value"];

export const PIZZA_SIZE_VALUES = PIZZA_SIZES.map((size) => size.value) as [
  PizzaSize,
  ...PizzaSize[],
];

export function getPizzaSize(value: PizzaSize) {
  const size = PIZZA_SIZES.find((option) => option.value === value);
  if (!size) throw new Error(`Unknown pizza size: ${value}`);
  return size;
}

export const PIZZA_LIMITS = {
  people: { min: 0, max: 1000 },
  slicesPerPerson: { min: 0, max: 20 },
  slicesPerPizza: { min: 1, max: 24 },
} as const;

export const PIZZA_DEFAULTS = {
  adults: 10,
  children: 4,
  slicesPerAdult: 3,
  slicesPerChild: 2,
  size: "large",
  slicesPerPizza: getPizzaSize("large").defaultSlices,
} as const satisfies {
  adults: number;
  children: number;
  slicesPerAdult: number;
  slicesPerChild: number;
  size: PizzaSize;
  slicesPerPizza: number;
};
