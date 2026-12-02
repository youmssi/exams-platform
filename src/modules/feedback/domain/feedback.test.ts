import { describe, expect, it } from "vitest";
import { averageScore, canAsk, emojiFor } from "./feedback";

describe("feedback", () => {
  const now = new Date("2027-01-31T12:00:00Z");

  it("asks again only after the waiting period", () => {
    expect(canAsk(null, 30, now)).toBe(true);
    expect(canAsk(new Date("2027-01-10T12:00:00Z"), 30, now)).toBe(false);
    expect(canAsk(new Date("2027-01-01T12:00:00Z"), 30, now)).toBe(true);
  });

  it("averages scores to one decimal", () => {
    expect(averageScore([])).toBeNull();
    expect(averageScore([5, 4, 4])).toBe(4.3);
  });

  it("shows the closest emoji for an average", () => {
    expect(emojiFor(4.3)).toBe("🙂");
    expect(emojiFor(1.2)).toBe("😞");
  });
});
