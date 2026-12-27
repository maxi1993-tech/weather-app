import { describe, expect, test } from "vitest";
import { celsiusToFahrenheit, kmhToMph, mmToInches } from "./convertUnits.js";

describe("celsiusToFahrenheit", () => {
  test("convertit une température positive", () => {
    expect(celsiusToFahrenheit(20)).toBe(68);
  });

  test("convertit une température à 0", () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
  });

  test("convertit une température négative", () => {
    expect(celsiusToFahrenheit(-10)).toBe(14);
  });

  test("arrondit à l'entier le plus proche", () => {
    expect(celsiusToFahrenheit(21)).toBe(70);
  });

  test("arrondit vers le bas quand l'entier inférieur est le plus proche", () => {
    expect(celsiusToFahrenheit(24)).toBe(75);
  });
});

describe("kmhToMph", () => {
  test("convertit une vitesse nulle", () => {
    expect(kmhToMph(0)).toBe(0);
  });

  test("arrondit vers le bas quand l'entier inférieur est le plus proche", () => {
    expect(kmhToMph(20)).toBe(12);
  });

  test("arrondit vers le haut quand l'entier supérieur est le plus proche", () => {
    expect(kmhToMph(30)).toBe(19);
  });
});

describe("mmToInches", () => {
  test("convertit une pluie nulle", () => {
    expect(mmToInches(0)).toBe(0);
  });

  test("arrondit vers le haut à deux décimales", () => {
    expect(mmToInches(1)).toBe(0.04);
  });

  test("arrondit vers le bas à deux décimales", () => {
    expect(mmToInches(10)).toBe(0.39);
  });
});
