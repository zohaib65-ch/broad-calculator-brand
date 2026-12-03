import { describe, expect, it } from "vitest";
import { calculatePizza, summarizePizzaResult, type PizzaCalculationInput } from "./calculate";
import { PIZZA_DEFAULTS } from "./config";

const base: PizzaCalculationInput = {
  adults: PIZZA_DEFAULTS.adults,
  children: PIZZA_DEFAULTS.children,
  slicesPerAdult: PIZZA_DEFAULTS.slicesPerAdult,
  slicesPerChild: PIZZA_DEFAULTS.slicesPerChild,
  slicesPerPizza: PIZZA_DEFAULTS.slicesPerPizza,
};

function ok(input: Partial<PizzaCalculationInput>) {
  const result = calculatePizza({ ...base, ...input });
  if (result.status !== "ok") throw new Error(`Expected ok, got ${result.status}`);
  return result;
}

describe("calculatePizza", () => {
  it("calculates the default scenario (10 adults, 4 children, large)", () => {
    expect(calculatePizza(base)).toEqual({
      status: "ok",
      totalGuests: 14,
      requiredSlices: 38,
      pizzas: 4,
      availableSlices: 40,
      leftoverSlices: 2,
    });
  });

  it.each([
    // adults, children, perAdult, perChild, perPizza, pizzas, leftover
    [12, 0, 3, 0, 8, 5, 4], // 36 slices / 8 = 4.5 → 5
    [20, 0, 3, 0, 10, 6, 0], // exact division, no leftovers
    [8, 0, 4, 0, 12, 3, 4], // 32 / 12 → 3
    [4, 12, 3, 2, 8, 5, 4], // kids' party example: 36 / 8 → 5
    [1, 0, 1, 0, 24, 1, 23], // tiny order still needs a whole pizza
    [0, 5, 0, 2, 6, 2, 2], // children only: 10 / 6 → 2
  ])(
    "adults=%i children=%i (%i/%i per person, %i per pizza) → %i pizzas, %i leftover",
    (adults, children, slicesPerAdult, slicesPerChild, slicesPerPizza, pizzas, leftover) => {
      const result = ok({ adults, children, slicesPerAdult, slicesPerChild, slicesPerPizza });
      expect(result.pizzas).toBe(pizzas);
      expect(result.leftoverSlices).toBe(leftover);
      expect(result.availableSlices).toBe(pizzas * slicesPerPizza);
      expect(result.availableSlices - result.requiredSlices).toBe(result.leftoverSlices);
    },
  );

  it("always rounds up with Math.ceil (never short of slices)", () => {
    const result = ok({ adults: 1, children: 0, slicesPerAdult: 11, slicesPerPizza: 10 });
    expect(result.pizzas).toBe(2);
    expect(result.availableSlices).toBeGreaterThanOrEqual(result.requiredSlices);
  });

  it("never returns negative leftovers", () => {
    for (let slicesPerPizza = 1; slicesPerPizza <= 24; slicesPerPizza++) {
      const result = ok({ slicesPerPizza });
      expect(result.leftoverSlices).toBeGreaterThanOrEqual(0);
      expect(result.leftoverSlices).toBeLessThan(slicesPerPizza);
    }
  });

  it("returns no-guests when there are 0 adults and 0 children", () => {
    expect(calculatePizza({ ...base, adults: 0, children: 0 })).toEqual({
      status: "no-guests",
      totalGuests: 0,
    });
  });

  it("returns no-slices when guests exist but nobody eats", () => {
    expect(calculatePizza({ ...base, slicesPerAdult: 0, slicesPerChild: 0 })).toEqual({
      status: "no-slices",
      totalGuests: 14,
    });
  });

  it("ignores the per-child value when there are no children", () => {
    expect(ok({ children: 0, slicesPerChild: 20 }).requiredSlices).toBe(30);
  });

  it.each<[string, Partial<PizzaCalculationInput>]>([
    ["zero slices per pizza", { slicesPerPizza: 0 }],
    ["negative adults", { adults: -1 }],
    ["decimal children", { children: 2.5 }],
    ["NaN slices per adult", { slicesPerAdult: Number.NaN }],
    ["Infinity slices per pizza", { slicesPerPizza: Number.POSITIVE_INFINITY }],
    ["too many people", { adults: 1001 }],
    ["too many slices per person", { slicesPerChild: 21 }],
    ["too many slices per pizza", { slicesPerPizza: 25 }],
  ])("returns invalid for %s", (_label, input) => {
    expect(calculatePizza({ ...base, ...input })).toEqual({ status: "invalid" });
  });

  it("handles the maximum supported values without overflow", () => {
    const result = ok({ adults: 1000, children: 1000, slicesPerAdult: 20, slicesPerChild: 20, slicesPerPizza: 1 });
    expect(result.requiredSlices).toBe(40000);
    expect(result.pizzas).toBe(40000);
    expect(result.leftoverSlices).toBe(0);
  });
});

describe("summarizePizzaResult", () => {
  it("describes the default result in plain language", () => {
    expect(summarizePizzaResult(ok({}), "Large")).toBe(
      "For 14 guests, order 4 Large pizzas (40 slices). You'll have about 2 slices left over.",
    );
  });

  it("uses singular forms", () => {
    expect(summarizePizzaResult(ok({ adults: 1, children: 0, slicesPerAdult: 5, slicesPerPizza: 6 }), "Small")).toBe(
      "For 1 guest, order 1 Small pizza (6 slices). You'll have about 1 slice left over.",
    );
  });

  it("mentions when there are no leftovers", () => {
    expect(summarizePizzaResult(ok({ adults: 20, children: 0 }), "Large")).toContain("nothing left over");
  });
});
