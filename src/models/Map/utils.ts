import type { Position } from "@deck.gl/core";
import type { Feature, GeoJsonProperties, Polygon } from "geojson";

import { makeBoundingSphereFromPoints } from "@math.gl/culling";
import { centerOfMass } from "@turf/center-of-mass";
import * as turf from "@turf/helpers";

import type { MinLengthArray } from "../../types/arrayTypes";

export const getBoundingSphereRadius = (polygon: Position[]) => {
  const polygon3D = polygon.map((x) => [x[0], x[1], x[2] ?? 0]);
  const boundingSphere = makeBoundingSphereFromPoints(polygon3D);
  return boundingSphere.radius;
};

/**
 * Create a turf polygon from a set of points representing a polygon.
 *
 * @param inputPolygon The input polygon. It can be open, i.e. the vertex may be different from
 * the last vertex.
 */
export const getTurfPolygon = (inputPolygon: Position[]): Feature<Polygon, GeoJsonProperties> => {
  const copiedPolygon = [...inputPolygon];

  // Close polygon if it is open, i.e. the first vertex is the same as the last vertex.
  const firstVertex = copiedPolygon[0];
  const lastVertex = copiedPolygon[copiedPolygon.length - 1];
  if (firstVertex[0] !== lastVertex[0] || firstVertex[1] !== lastVertex[1]) {
    copiedPolygon.push(firstVertex);
  }

  return turf.polygon([copiedPolygon]);
};

/**
 * Calculate the centroid of a polygon.
 *
 * Uses Turf.centerOfMass which is implemented using
 * https://en.wikipedia.org/wiki/Centroid#Centroid_of_polygon.
 *
 * @throws {TypeError} if inputPolygon has no vertices
 */
export function getPolygonCentroid(inputPolygon: MinLengthArray<Position, 1>): Position {
  const vertexCount: number = inputPolygon.length;

  if (vertexCount === 0) {
    throw new TypeError("Cannot calculate center of a polygon with no vertices");
  }

  if (vertexCount === 1) {
    return inputPolygon[0];
  }

  const turfPolygon = getTurfPolygon(inputPolygon);
  const turfCenterOfMass = centerOfMass(turfPolygon);

  return [
    turfCenterOfMass.geometry.coordinates[0],
    turfCenterOfMass.geometry.coordinates[1],
    0,
  ] as Position;
}

export const isXArray = (thing: unknown, n: number, iteration?: number): boolean => {
  const i = iteration || 0;
  if (!Array.isArray(thing)) {
    return i === n;
  }
  return isXArray(thing[0], n, i + 1);
};
