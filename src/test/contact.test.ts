import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact";

describe("contact form rules", () => {
  it("accepts a complete message and trims it", () => {
    const r = contactSchema.parse({ name: " Sam ", email: " sam@example.com ", message: " Hi " });
    expect(r).toEqual({ name: "Sam", email: "sam@example.com", message: "Hi" });
  });

  it("rejects an empty name, a bad email and an empty message", () => {
    expect(contactSchema.safeParse({ name: " ", email: "a@b.co", message: "Hi" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Sam", email: "nope", message: "Hi" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Sam", email: "a@b.co", message: "  " }).success).toBe(false);
  });

  it("rejects a message over 2000 characters", () => {
    const r = contactSchema.safeParse({ name: "Sam", email: "a@b.co", message: "x".repeat(2001) });
    expect(r.success).toBe(false);
  });
});
