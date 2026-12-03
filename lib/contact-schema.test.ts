import { describe, expect, it } from "vitest";
import { contactSchema, contactSubmissionSchema } from "./contact-schema";
import { createRateLimiter } from "./rate-limit";

const valid = {
  name: "Alex Smith",
  email: "alex@example.com",
  subject: "Calculator idea",
  message: "Could you add a drinks calculator for parties?",
};

describe("contactSchema", () => {
  it("accepts a valid message and trims fields", () => {
    expect(contactSchema.parse({ ...valid, name: "  Alex Smith  " }).name).toBe("Alex Smith");
  });

  it.each([
    ["name", "A"],
    ["name", "x".repeat(101)],
    ["email", "not-an-email"],
    ["email", ""],
    ["subject", "Hi"],
    ["message", "Too short"],
    ["message", "x".repeat(5001)],
  ] as const)("rejects invalid %s", (field, value) => {
    const result = contactSchema.safeParse({ ...valid, [field]: value });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual([field]);
  });

  it("rejects whitespace-only values", () => {
    expect(contactSchema.safeParse({ ...valid, message: "           " }).success).toBe(false);
  });
});

describe("contactSubmissionSchema", () => {
  it("requires the spam-protection fields", () => {
    expect(contactSubmissionSchema.safeParse(valid).success).toBe(false);
    expect(contactSubmissionSchema.safeParse({ ...valid, website: "", startedAt: 1700000000000 }).success).toBe(true);
  });

  it("rejects a negative or non-integer start time", () => {
    expect(contactSubmissionSchema.safeParse({ ...valid, website: "", startedAt: -1 }).success).toBe(false);
    expect(contactSubmissionSchema.safeParse({ ...valid, website: "", startedAt: 1.5 }).success).toBe(false);
  });
});

describe("createRateLimiter", () => {
  it("allows requests up to the limit, then blocks until the window resets", () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(limiter.check("ip", 0).allowed).toBe(true);
    expect(limiter.check("ip", 10).allowed).toBe(true);
    expect(limiter.check("ip", 20)).toEqual({ allowed: false, retryAfterMs: 980 });
    expect(limiter.check("other-ip", 20).allowed).toBe(true);
    expect(limiter.check("ip", 1000).allowed).toBe(true);
  });
});
