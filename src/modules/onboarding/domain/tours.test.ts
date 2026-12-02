import { describe, expect, it } from "vitest";
import { TOURS, visibleSteps } from "./tours";

describe("guided tours", () => {
  it("keeps every tour short", () => {
    for (const tour of Object.values(TOURS)) {
      expect(tour.steps.length).toBeGreaterThanOrEqual(3);
      expect(tour.steps.length).toBeLessThanOrEqual(5);
    }
  });

  it("uses the sidebar entries on a desktop", () => {
    const steps = visibleSteps(TOURS.candidate.steps, () => true);
    expect(steps.map((step) => step.target)).toEqual([
      "sessions",
      "nav-beneficiaries",
      "nav-requests",
      "notifications",
      "role-switch",
    ]);
  });

  it("falls back to the menu button once on a phone", () => {
    const steps = visibleSteps(
      TOURS.candidate.steps,
      (target) => !target.startsWith("nav-"),
    );
    expect(steps.map((step) => step.target)).toEqual([
      "sessions",
      "menu",
      "notifications",
      "role-switch",
    ]);
  });
});
