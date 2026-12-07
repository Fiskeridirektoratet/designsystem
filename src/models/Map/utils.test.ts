import type { Position } from "@deck.gl/core";

import { booleanPointInPolygon } from "@turf/boolean-point-in-polygon";
import { expect, it } from "vitest";

import type { MinLengthArray } from "../../types/arrayTypes";

import { getPolygonCentroid, getTurfPolygon } from "./utils";

it("correctly calculates the centroid of a polygon consisting of a single vertex", () => {
  const polygon: MinLengthArray<Position, 1> = [[5, 25]];
  const res = getPolygonCentroid(polygon);
  expect(res[0]).toEqual(5);
  expect(res[1]).toEqual(25);
});

it("correctly calculates the centroid of a polygon consisting of a three vertices that are almost on the same line", () => {
  const pointsInDD: MinLengthArray<Position, 1> = [
    [60.3903667, 5.3284833],
    [60.39035, 5.3284667],
    [60.3903833, 5.3285],
  ];

  const customCentroid = getPolygonCentroid(pointsInDD);

  // // A turf polygon must be closed, we therefore put the first coordinate twice.
  const turfPolygon = getTurfPolygon(pointsInDD);

  expect(booleanPointInPolygon(customCentroid, turfPolygon)).toBeTruthy();
});
