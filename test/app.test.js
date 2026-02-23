import { getNearestShops } from "../src/app.js";
import { getCoffeeShops, getToken } from "../src/api.js";

jest.mock("../src/api.js", () => ({
  getToken: jest.fn(() => Promise.resolve("mock-token")),
  getCoffeeShops: jest.fn(() =>
    Promise.resolve([
      { name: "Far", x: "10", y: "10" },
      { name: "Near", x: "1", y: "1" },
      { name: "Mid", x: "5", y: "5" },
    ]),
  ),
}));

describe("App", () => {
  it("should return an array when the input is valid", async () => {
    const result = await getNearestShops({ x: 0, y: 0 });
    expect(Array.isArray(result)).toBe(true);
  });

  it("sorts by distance and returns nearest 3", async () => {
    const result = await getNearestShops({ x: 0, y: 0 });
    expect(result).toHaveLength(3);
    expect(result[0].name).toBe("Near");
    expect(result[1].name).toBe("Mid");
    expect(result[2].name).toBe("Far");
  });

  it("returns fewer than 3 when API returns fewer shops", async () => {
    getCoffeeShops.mockResolvedValueOnce([{ name: "Near", x: "1", y: "1" }]);
    const result = await getNearestShops({ x: 0, y: 0 });
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Near");
  });

  it("returns empty array when API returns no shops", async () => {
    getCoffeeShops.mockResolvedValueOnce([]);
    const result = await getNearestShops({ x: 0, y: 0 });
    expect(result).toEqual([]);
  });

  it("throws when getToken fails", async () => {
    getToken.mockRejectedValueOnce(new Error("Token failed"));
    await expect(getNearestShops({ x: 0, y: 0 })).rejects.toThrow(
      "Token failed",
    );
  });

  it("throws when getCoffeeShops fails", async () => {
    getCoffeeShops.mockRejectedValueOnce(new Error("Shops failed"));
    await expect(getNearestShops({ x: 0, y: 0 })).rejects.toThrow(
      "Shops failed",
    );
  });
});
