import { vehicles } from "../data/vehicles";

const getUnique = (arr: any[], key: string) => Array.from(new Set(arr.map(item => item[key])));

describe("getUnique", () => {
  it("returns unique makes", () => {
    const result = getUnique(vehicles, "make");
    expect(Array.isArray(result)).toBe(true);
    expect(result).toContain("Toyota");
    expect(result).toContain("Honda");
    // Ensure no duplicates
    expect(result.length).toBe(new Set(result).size);
  });

  it("returns unique colors", () => {
    const result = getUnique(vehicles, "color");
    expect(Array.isArray(result)).toBe(true);
    expect(result).toContain("White");
    expect(result).toContain("Black");
    // Ensure no duplicates
    expect(result.length).toBe(new Set(result).size);
  });
});