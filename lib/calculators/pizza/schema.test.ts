import { describe, expect, it } from "vitest";
import { PIZZA_DEFAULT_FORM_VALUES, pizzaInputSchema, type PizzaFormValues } from "./schema";

function parse(overrides: Partial<PizzaFormValues>) {
  return pizzaInputSchema.safeParse({ ...PIZZA_DEFAULT_FORM_VALUES, ...overrides });
}

describe("pizzaInputSchema", () => {
  it("parses the default form values into numbers", () => {
    const result = pizzaInputSchema.parse(PIZZA_DEFAULT_FORM_VALUES);
    expect(result).toEqual({
      adults: 10,
      children: 4,
      slicesPerAdult: 3,
      slicesPerChild: 2,
      size: "large",
      slicesPerPizza: 10,
    });
  });

  it("trims whitespace", () => {
    expect(parse({ adults: " 12 " }).data?.adults).toBe(12);
  });

  it.each([
    ["adults", ""],
    ["adults", "-1"],
    ["adults", "2.5"],
    ["adults", "abc"],
    ["adults", "1e3"],
    ["adults", "1001"],
    ["children", "-3"],
    ["slicesPerAdult", "21"],
    ["slicesPerChild", "1.5"],
    ["slicesPerPizza", "0"],
    ["slicesPerPizza", "25"],
  ] as const)("rejects %s = %j", (field, value) => {
    const result = parse({ [field]: value });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual([field]);
  });

  it("accepts boundary values", () => {
    expect(
      parse({ adults: "0", children: "1000", slicesPerAdult: "0", slicesPerChild: "20", slicesPerPizza: "1" }).success,
    ).toBe(true);
    expect(parse({ slicesPerPizza: "24" }).success).toBe(true);
  });

  it("explains the allowed range in the error message", () => {
    expect(parse({ slicesPerPizza: "0" }).error?.issues[0]?.message).toBe("Enter a whole number from 1 to 24.");
    expect(parse({ adults: "" }).error?.issues[0]?.message).toBe("This field is required.");
  });

  it("rejects unknown pizza sizes", () => {
    const result = pizzaInputSchema.safeParse({ ...PIZZA_DEFAULT_FORM_VALUES, size: "giant" });
    expect(result.success).toBe(false);
  });
});
