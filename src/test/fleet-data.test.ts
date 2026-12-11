import { describe, expect, it } from "vitest";
import { vehicles, categories, type Vehicle } from "@/data/ameena-fleet";

// Data parity test for Phase 05 Batch B1: confirms the public fleet catalogue
// keeps all 35 original vehicles and their non-sensitive fields, and that no
// rental rate/unit field exists anywhere on the public data objects.
const EXPECTED_COUNTS: Record<Exclude<Vehicle["category"], never>, number> = {
  wedding: 8,
  selfdrive: 10,
  bus: 3,
  airport: 3,
  corporate: 3,
  bike: 8,
};

describe("Public fleet data (Phase 05 Batch B1 sanitation)", () => {
  it("keeps exactly 35 vehicles", () => {
    expect(vehicles).toHaveLength(35);
  });

  it("keeps 35 unique vehicle ids", () => {
    const ids = new Set(vehicles.map((vehicle) => vehicle.id));
    expect(ids.size).toBe(35);
  });

  it("matches the required per-category counts", () => {
    const counts = vehicles.reduce<Record<string, number>>((acc, vehicle) => {
      acc[vehicle.category] = (acc[vehicle.category] ?? 0) + 1;
      return acc;
    }, {});
    expect(counts).toEqual(EXPECTED_COUNTS);
  });

  it("every category used by a vehicle is a known, listed category", () => {
    const knownIds = new Set(categories.map((category) => category.id));
    for (const vehicle of vehicles) {
      expect(knownIds.has(vehicle.category)).toBe(true);
    }
  });

  it("never exposes a rental rate or unit field on any vehicle", () => {
    for (const vehicle of vehicles) {
      expect(vehicle).not.toHaveProperty("price");
      expect(vehicle).not.toHaveProperty("unit");
      // Guard against the fields being reintroduced under a different name.
      expect(Object.keys(vehicle).some((key) => /price|rate|cost|fare|fee/i.test(key))).toBe(false);
    }
  });

  it("keeps the allowlisted public fields populated for every vehicle", () => {
    for (const vehicle of vehicles) {
      expect(vehicle.id).toBeTruthy();
      expect(vehicle.name).toBeTruthy();
      expect(vehicle.category).toBeTruthy();
      expect(vehicle.type).toBeTruthy();
      expect(vehicle.image).toBeTruthy();
      expect(vehicle.fuel).toBeTruthy();
      expect(vehicle.seats).toBeGreaterThan(0);
      expect(vehicle.transmission).toBeTruthy();
      expect(vehicle.description).toBeTruthy();
    }
  });
});
