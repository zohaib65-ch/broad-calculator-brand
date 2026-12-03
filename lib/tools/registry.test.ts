import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { calculatorCategories, calculators, getRelatedCalculators } from "@/config/calculators";
import { toolContent } from "./content";

describe("calculator registry", () => {
  it("has unique slugs with flat, clean URLs", () => {
    const slugs = calculators.map((item) => item.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const item of calculators) expect(item.href).toMatch(/^\/[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it("has a statically generated route for every entry", () => {
    for (const item of calculators) {
      expect(existsSync(path.join(process.cwd(), "app", item.slug, "page.tsx")), item.slug).toBe(true);
    }
  });

  it("has page content (3–5 FAQs, 1–2 examples) for every time & date tool", () => {
    for (const item of calculators.filter((entry) => entry.category !== "pizza-food")) {
      const content = toolContent[item.slug];
      expect(content, item.slug).toBeDefined();
      expect(content.faqs.length).toBeGreaterThanOrEqual(3);
      expect(content.faqs.length).toBeLessThanOrEqual(5);
      expect(content.examples.length).toBeGreaterThanOrEqual(1);
      expect(content.examples.length).toBeLessThanOrEqual(2);
    }
    expect(Object.keys(toolContent)).toHaveLength(34);
  });

  it("uses only known categories", () => {
    const ids = calculatorCategories.map((category) => category.id);
    for (const item of calculators) expect(ids).toContain(item.category);
  });

  it("links 3–4 related tools from the same category", () => {
    for (const item of calculators.filter((entry) => entry.category !== "pizza-food")) {
      const related = getRelatedCalculators(item.slug);
      expect(related.length).toBeGreaterThanOrEqual(3);
      expect(related.every((other) => other.category === item.category && other.slug !== item.slug)).toBe(true);
    }
  });
});
