import { calculateDistance } from "../src/distance.js";

describe("calculateDistance", () => {
  it("returns correct distance for known points", () => {
    expect(calculateDistance(0, 0, 3, 4)).toBe(5);
  });

  it("rounds result to 4 decimal places", () => {
    const d = calculateDistance(0, 0, 1, 1);
    expect(d).toBe(1.4142);
  });
});
