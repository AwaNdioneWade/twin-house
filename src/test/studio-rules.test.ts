import { describe, it, expect } from "vitest";
import { offers, projects, services } from "@/lib/studio-data";
import { quoteSchema } from "@/lib/quote-schema";
describe("Studio rules", () => {
  it("provides the six requested service categories", () => expect(services).toHaveLength(6));
  it("includes the exact Wedding Experience package", () =>
    expect(offers.find((o) => o.name === "Wedding Experience")?.items).toEqual([
      "Invitation numérique",
      "Site de mariage",
      "Album numérique",
    ]));
  it("offers no invented prices", () => expect(offers.some((o) => "price" in o)).toBe(false));
  it("keeps a demonstrator for each gallery category", () =>
    expect(new Set(projects.map((p) => p.category)).size).toBe(6));
  it("allows a quote without a budget", () =>
    expect(
      quoteSchema.safeParse({
        name: "Client",
        email: "client@example.com",
        service: "Sites web",
        message: "Un site pour mon entreprise.",
      }).success,
    ).toBe(true));
  it("rejects an invalid recipient email", () =>
    expect(
      quoteSchema.safeParse({
        name: "Client",
        email: "invalide",
        service: "Sites web",
        message: "Mon projet",
      }).success,
    ).toBe(false));
});
