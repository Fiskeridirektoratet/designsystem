import type { Position, RGBAColor } from "@deck.gl/core";
import type { PolygonLayerProps } from "@deck.gl/layers";
import type { CoordinateBase } from "@fdir-react/components/maps/types";

import { CompositeLayer, createIterable } from "@deck.gl/core";
import { PathStyleExtension } from "@deck.gl/extensions";
import { PolygonLayer, ScatterplotLayer } from "@deck.gl/layers";

import type { MinLengthArray } from "../../types/arrayTypes";

import { isArrayOfMinLength } from "../../types/arrayTypes";
import { getBoundingSphereRadius, getPolygonCentroid, isXArray } from "./utils";

export interface ScatterPlotData {
  coordinates: Position;
  radius: number;
}

export interface PolygonWithNodesLayerProps<D> extends PolygonLayerProps<D> {
  nodeScaleMultiplier?: number;
  dash?: boolean;
  getNodeFillColor?: ((x: ScatterPlotData) => RGBAColor) | RGBAColor;
  getNodeLineColor?: ((x: ScatterPlotData) => RGBAColor) | RGBAColor;
  opacity?: number;
  getCenterPoint?: (x: D) => Position | undefined;
  showPolygonCentroid?: boolean;
  onCentroidCalculated?: (x: CoordinateBase) => void;
}

// make scatter points radius relative to polygon bounding sphere radius
const getScatterRadius = (polygon: Position[]) => getBoundingSphereRadius(polygon) * 800;

export function getPoints<D>({
  data,
  getPolygon,
  getCenterPoint,
  showPolygonCentroid,
  onCentroidCalculated,
}: PolygonWithNodesLayerProps<D>) {
  if (!getPolygon) {
    return [];
  }
  const { iterable } = createIterable(data);

  const allCoords: ScatterPlotData[] = [];

  const getCentroidAndNotify = (polygon: MinLengthArray<Position, 1>) => {
    const center = getPolygonCentroid(polygon);
    onCentroidCalculated?.({
      lat: center[1],
      lng: center[0],
    });
    return center;
  };

  for (const object of iterable) {
    const poly = getPolygon?.(object);
    const center = getCenterPoint && getCenterPoint(object);

    const isArrOfArrOfArr = (arg: unknown): arg is Position[][] => isXArray(arg, 3);

    if (isArrOfArrOfArr(poly)) {
      (poly as Position[][]).forEach((ring, idx) => {
        ring.forEach((coord) => {
          allCoords.push({
            coordinates: coord,
            radius: getScatterRadius(ring),
          });
        });
        // if polygon with rings, only create centroid based on outermost ring
        if (idx === 0) {
          if (center) {
            allCoords.push({
              coordinates: center,
              radius: getScatterRadius(ring),
            });
          } else if (showPolygonCentroid && isArrayOfMinLength(ring, 1)) {
            allCoords.push({
              coordinates: getCentroidAndNotify(ring),
              radius: getScatterRadius(ring),
            });
          }
        }
      });
    } else {
      (poly as Position[]).forEach((coord) => {
        allCoords.push({
          coordinates: coord,
          radius: getScatterRadius(poly),
        });
      });
      if (center) {
        allCoords.push({
          coordinates: center,
          radius: getScatterRadius(poly),
        });
      } else if (showPolygonCentroid && isArrayOfMinLength(poly, 1)) {
        allCoords.push({
          coordinates: getCentroidAndNotify(poly),
          radius: getScatterRadius(poly),
        });
      }
    }
  }
  return allCoords;
}

export function getMidPoint<D>({
  data,
  getPolygon,
  getCenterPoint,
  showPolygonCentroid,
  onCentroidCalculated,
}: PolygonWithNodesLayerProps<D>) {
  if (!getPolygon) {
    return [];
  }
  const { iterable } = createIterable(data);

  const allCoords: ScatterPlotData[] = [];

  const getCentroidAndNotify = (polygon: MinLengthArray<Position, 1>) => {
    const center = getPolygonCentroid(polygon);
    onCentroidCalculated?.({
      lat: center[1],
      lng: center[0],
    });
    return center;
  };

  for (const object of iterable) {
    const poly = getPolygon?.(object);
    const center = getCenterPoint && getCenterPoint(object);

    const isArrOfArrOfArr = (arg: unknown): arg is Position[][] => isXArray(arg, 3);

    if (isArrOfArrOfArr(poly)) {
      (poly as Position[][]).forEach((ring, idx) => {
        // if polygon with rings, only create centroid based on outermost ring
        if (idx === 0) {
          if (center) {
            allCoords.push({
              coordinates: center,
              radius: getScatterRadius(ring),
            });
          } else if (showPolygonCentroid && isArrayOfMinLength(ring, 1)) {
            allCoords.push({
              coordinates: getCentroidAndNotify(ring),
              radius: getScatterRadius(ring),
            });
          }
        }
      });
    } else if (center) {
      allCoords.push({
        coordinates: center,
        radius: getScatterRadius(poly),
      });
    } else if (showPolygonCentroid && isArrayOfMinLength(poly, 1)) {
      allCoords.push({
        coordinates: getCentroidAndNotify(poly),
        radius: getScatterRadius(poly),
      });
    }
  }
  return allCoords;
}

export class PolygonWithNodesLayer<
  D,
  P extends PolygonWithNodesLayerProps<D> = PolygonWithNodesLayerProps<D>,
> extends CompositeLayer<D, P> {
  initializeState() {
    this.state = {
      midPoint: getMidPoint(this.props),
    };
  }

  updateState() {
    this.setState({
      midPoint: getMidPoint(this.props),
    });
  }

  renderLayers() {
    const dashing = this.props.dash
      ? {
          getDashArray: [10, 7],
          dashJustified: true,
          dashGapPickable: true,
          extensions: [new PathStyleExtension({ dash: true })],
        }
      : {};

    return [
      new PolygonLayer<D>({
        id: `${this.props.id}-polygon-layer`,
        data: this.props.data,
        ...dashing,

        filled: this.props.filled,
        stroked: this.props.stroked,
        extruded: this.props.extruded,

        pickable: this.props.pickable,
        wireframe: this.props.wireframe,
        lineWidthMinPixels: this.props.lineWidthMinPixels,
        lineWidthMaxPixels: this.props.lineWidthMaxPixels,

        getPolygon: this.props.getPolygon,
        getFillColor: this.props.getFillColor,
        getLineColor: this.props.getLineColor,
        getLineWidth: this.props.getLineWidth,
      }),
      new ScatterplotLayer<ScatterPlotData>({
        id: `${this.props.id}-scatterplot-layer`,
        data: this.state.midPoint,
        pickable: this.props.pickable,
        opacity: this.props.opacity,
        stroked: this.props.stroked,
        filled: this.props.filled,
        radiusScale: 4 * (this.props.nodeScaleMultiplier ?? 1),
        radiusMinPixels: 1,
        radiusMaxPixels: 100,
        lineWidthMinPixels: 1,
        getPosition: (x: ScatterPlotData) => x.coordinates,
        getRadius: (x: ScatterPlotData) => x.radius,
        getFillColor: this.props.getNodeFillColor,
        getLineColor: this.props.getNodeLineColor,
      }),
    ];
  }
}
