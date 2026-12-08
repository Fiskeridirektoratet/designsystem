import type { Position } from "@deck.gl/core";

import { CompositeLayer, createIterable } from "@deck.gl/core";
import { PathStyleExtension } from "@deck.gl/extensions";
import { IconLayer, PathLayer } from "@deck.gl/layers";
import { Vector2 } from "@math.gl/core/matrix";

import type { CoordinateBase, Path } from "../../components/maps/types";
import type { PolygonWithNodesLayerProps } from "./PolygonWithNodesLayer";

import { getPoints, PolygonWithNodesLayer } from "./PolygonWithNodesLayer";
import { getBoundingSphereRadius, isXArray } from "./utils";

const anchorSvgString = `
<svg width="400" height="460" viewBox="0 0 20 23" xmlns="http://www.w3.org/2000/svg">
  <path
    d="M10.0002 2.02686C9.44796 2.02686 9.00024 2.47457 9.00024 3.02686C9.00024 3.57914 9.44796 4.02686 10.0002 4.02686C10.5525 4.02686 11.0002 3.57914 11.0002 3.02686C11.0002 2.47457 10.5525 2.02686 10.0002 2.02686ZM7.00024 3.02686C7.00024 1.37 8.34339 0.0268555 10.0002 0.0268555C11.6571 0.0268555 13.0002 1.37 13.0002 3.02686C13.0002 4.33307 12.1654 5.44431 11.0002 5.85615V8.02686H14.0002L15.0002 9.02686L14.0002 10.0269H11.0002L11.0002 19.9667C14.4143 19.5563 17.1918 17.0711 18.0318 13.8076C18.1695 13.2727 18.7146 12.9508 19.2495 13.0884C19.7844 13.2261 20.1063 13.7713 19.9687 14.3061C18.8261 18.7452 14.7976 22.0264 10.0002 22.0264C5.20286 22.0264 1.17436 18.7452 0.0318046 14.3061C-0.105857 13.7713 0.21613 13.2261 0.750983 13.0884C1.28584 12.9508 1.83102 13.2727 1.96868 13.8076C2.80866 17.0711 5.5862 19.5563 9.00024 19.9667L9.00024 10.0269H6.00024L5.00024 9.02686L6.00024 8.02686H9.00024V5.85615C7.83505 5.44431 7.00024 4.33307 7.00024 3.02686Z"
    fill="#14406B"
   />
</svg>
`;

const wasteEmissionPointSvgString = `
<svg width="400" height="460" viewBox="1 1 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.75 7.5C13.75 4.32436 11.1756 1.75 8 1.75C4.82436 1.75 2.25 4.32436 2.25 7.5" stroke="#14426B" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M7.24999 6.25C7.24999 5.83579 7.58578 5.5 7.99999 5.5C8.41421 5.5 8.74999 5.83579 8.74999 6.25V12.1294L10.4697 10.4097C10.7626 10.1168 11.2374 10.1168 11.5303 10.4097C11.8232 10.7026 11.8232 11.1773 11.5303 11.4702L7.99999 15.0005L4.46972 11.4702L4.41796 11.4136C4.17765 11.119 4.19512 10.6843 4.46972 10.4097C4.74433 10.1351 5.17905 10.1176 5.47363 10.3579L5.53027 10.4097L7.24999 12.1294V6.25Z" fill="#14426B"/>
</svg>
`;

const customCenterPointSvgString = `
<svg width="400" height="460" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="6" cy="6.5" r="5" stroke="#14406B" stroke-width="2"/>
</svg>
`;

const waterIntakePointSvgString = `
<svg width="400" height="460" viewBox="1 1 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.75 8.5C13.75 11.6756 11.1756 14.25 8 14.25C4.82436 14.25 2.25 11.6756 2.25 8.5" stroke="#14426B" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M7.24999 1.75C7.24999 1.33579 7.58578 1 7.99999 1C8.41421 1 8.74999 1.33579 8.74999 1.75V7.62952L10.4697 5.90979C10.7626 5.6169 11.2374 5.6169 11.5303 5.90979C11.8232 6.20268 11.8232 6.67744 11.5303 6.97034L7.99999 10.5006L4.41796 6.9137C4.17765 6.61911 4.19512 6.18439 4.46972 5.90979C4.74433 5.63519 5.17905 5.61772 5.47363 5.85803L7.24999 7.62952V1.75Z" fill="#14426B"/>
</svg>
`;

const numberedNodeSvgString = (id: number) => `
<svg width="300" height="300" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="10" fill="rgb(20, 64, 107)" />
    <text
     x="10" y="15"
     text-anchor="middle"
      fill="white"
      font-family="IBM Plex Sans, sans-serif"
      font-size="${id > 9 ? "13" : "15"}"
      font-weight="600"
      >
        ${id + 1}
  </text>
</svg>
`;

export interface PolygonWithAnchoredIconsProps<
  D,
  CoordinateBaseData,
  AreaData,
> extends PolygonWithNodesLayerProps<D> {
  getAnchorData?: (x: D) => CoordinateBaseData[];
  getWasteEmissionPointData?: (x: D) => CoordinateBaseData[];
  getDefaultDCenterPointData?: (x: D) => CoordinateBaseData | undefined;
  getWaterIntakePointData?: (x: D) => CoordinateBaseData[];
  getAreaData?: (x: D) => AreaData[];
  getOldAreaData?: (x: D) => AreaData[];
  getOldPolygon?: (x: D) => Position[];
  getAnchorPosition: (x: CoordinateBaseData) => Position;
  getWasteEmissionPointPosition: (x: CoordinateBaseData) => Position;
  getWaterIntakePointPosition: (x: CoordinateBaseData) => Position;
  onAnchorLinesCalculated?: (x: CoordinateBase[][]) => void;
}

interface CoordinateBaseDataWithSize<CoordinateBaseData> {
  data: CoordinateBaseData;
  size: number;
}

interface AreaDataWithSize<AreaData> {
  data: AreaData;
  size: number;
}

// make scatter points radius relative to polygon bounding sphere radius
const getScatterRadius = (polygon: Position[]) => getBoundingSphereRadius(polygon) * 500;

export class PolygonWithAnchoredIconsLayer<
  D,
  CoordinateBaseData,
  AreaData,
  P extends PolygonWithAnchoredIconsProps<D, CoordinateBaseData, AreaData> =
    PolygonWithAnchoredIconsProps<D, CoordinateBaseData, AreaData>,
> extends CompositeLayer<D, P> {
  static componentName = "PolygonWithAnchoredIconsLayer";

  initializeState() {
    this.state = {
      points: getPoints(this.props),
      anchors: this.getAnchors(),
      wasteEmissionPoints: this.getWasteEmissionPoints(),
      waterIntakePoints: this.getWaterIntakePoints(),
      defaultCenterPoints: this.getDefaultCenterPoints(),
      area: this.getArea(),
      oldArea: this.getOldArea(),
      iconToPolyPaths: this.getAnchorLines(),
    };
  }

  updateState() {
    this.setState({
      points: getPoints(this.props),
      anchors: this.getAnchors(),
      wasteEmissionPoints: this.getWasteEmissionPoints(),
      waterIntakePoints: this.getWaterIntakePoints(),
      defaultCenterPoints: this.getDefaultCenterPoints(),
      area: this.getArea(),
      oldArea: this.getOldArea(),
      iconToPolyPaths: this.getAnchorLines(),
    });
  }

  getAnchorLines(): Path[] {
    const { data, getAnchorData, getAnchorPosition, onAnchorLinesCalculated } = this.props;
    const { center } = this.state;
    const { iterable } = createIterable(data);
    if (!center) {
      return [];
    }
    const anchorLines: Path[] = [];
    const centerVector = new Vector2(center.lng, center.lat);

    for (const object of iterable) {
      const anchors = getAnchorData?.(object);
      anchors?.forEach((anchor) => {
        const anchorPoint = new Vector2(
          getAnchorPosition?.(anchor)[0],
          getAnchorPosition?.(anchor)[1],
        );
        anchorLines.push({ coordinates: [anchorPoint, centerVector] });
      });
    }
    if (onAnchorLinesCalculated) {
      onAnchorLinesCalculated(
        anchorLines.map((p) => [
          {
            lat: p.coordinates[0][0],
            lng: p.coordinates[0][1],
          },
          {
            lat: p.coordinates[1][0],
            lng: p.coordinates[1][1],
          },
        ]),
      );
    }
    return anchorLines;
  }

  getAnchors(): CoordinateBaseDataWithSize<CoordinateBaseData>[] {
    const { data, getAnchorData, getPolygon } = this.props;
    const { iterable } = createIterable(data);
    const allAnchors: CoordinateBaseDataWithSize<CoordinateBaseData>[] = [];
    for (const object of iterable) {
      const anchors = getAnchorData?.(object);
      if (anchors) {
        const poly = getPolygon?.(object);
        const isArrOfArrOfArr = (arg: unknown): arg is Position[][] => isXArray(arg, 3);
        let polyRadius = 0;
        if (isArrOfArrOfArr(poly)) {
          const outerPoly = poly[0];
          polyRadius = getScatterRadius(outerPoly);
        } else {
          polyRadius = getScatterRadius(poly as Position[]);
        }
        const anchorsWithSize = anchors?.map((anchor) => ({
          data: anchor,
          size: polyRadius,
        }));
        allAnchors.push(...anchorsWithSize);
      }
    }
    return allAnchors;
  }

  getDefaultCenterPoints(): CoordinateBaseDataWithSize<CoordinateBaseData>[] {
    const { data, getDefaultDCenterPointData, getPolygon } = this.props;
    const { iterable } = createIterable(data);
    const pointsWithSize: CoordinateBaseDataWithSize<CoordinateBaseData>[] = [];
    for (const object of iterable) {
      const defaultCenterPoints = getDefaultDCenterPointData?.(object);
      if (defaultCenterPoints) {
        const poly = getPolygon?.(object);
        const isArrOfArrOfArr = (arg: unknown): arg is Position[][] => isXArray(arg, 3);
        let polyRadius = 0;
        if (isArrOfArrOfArr(poly)) {
          const outerPoly = poly[0];
          polyRadius = getScatterRadius(outerPoly);
        } else {
          polyRadius = getScatterRadius(poly as Position[]);
        }
        const pointWithSize = {
          data: defaultCenterPoints,
          size: polyRadius,
        };
        pointsWithSize.push(pointWithSize);
      }
    }
    return pointsWithSize;
  }

  getWasteEmissionPoints(): CoordinateBaseDataWithSize<CoordinateBaseData>[] {
    const { data, getWasteEmissionPointData, getPolygon } = this.props;
    const { iterable } = createIterable(data);
    const allWasteEmissionPoints: CoordinateBaseDataWithSize<CoordinateBaseData>[] = [];
    for (const object of iterable) {
      const wasteEmissionPoints = getWasteEmissionPointData?.(object);
      if (wasteEmissionPoints) {
        const poly = getPolygon?.(object);
        const isArrOfArrOfArr = (arg: unknown): arg is Position[][] => isXArray(arg, 3);
        let polyRadius = 0;
        if (isArrOfArrOfArr(poly)) {
          const outerPoly = poly[0];
          polyRadius = getScatterRadius(outerPoly);
        } else {
          polyRadius = getScatterRadius(poly as Position[]);
        }
        const pointsWithSize = wasteEmissionPoints?.map((anchor) => ({
          data: anchor,
          size: polyRadius,
        }));
        allWasteEmissionPoints.push(...pointsWithSize);
      }
    }
    return allWasteEmissionPoints;
  }

  getWaterIntakePoints(): CoordinateBaseDataWithSize<CoordinateBaseData>[] {
    const { data, getWaterIntakePointData, getPolygon } = this.props;
    const { iterable } = createIterable(data);
    const allWaterIntakePoints: CoordinateBaseDataWithSize<CoordinateBaseData>[] = [];
    for (const object of iterable) {
      const waterIntakePointsPoints = getWaterIntakePointData?.(object);
      if (waterIntakePointsPoints) {
        const poly = getPolygon?.(object);
        const isArrOfArrOfArr = (arg: unknown): arg is Position[][] => isXArray(arg, 3);
        let polyRadius = 0;
        if (isArrOfArrOfArr(poly)) {
          const outerPoly = poly[0];
          polyRadius = getScatterRadius(outerPoly);
        } else {
          polyRadius = getScatterRadius(poly as Position[]);
        }
        const pointsWithSize = waterIntakePointsPoints?.map((anchor) => ({
          data: anchor,
          size: polyRadius,
        }));
        allWaterIntakePoints.push(...pointsWithSize);
      }
    }
    return allWaterIntakePoints;
  }

  getOldArea(): CoordinateBaseDataWithSize<AreaData>[] {
    const { data, getAreaData, getPolygon } = this.props;
    const { iterable } = createIterable(data);
    const allAnchors: CoordinateBaseDataWithSize<AreaData>[] = [];
    for (const object of iterable) {
      const nodes = getAreaData?.(object);
      if (nodes) {
        const poly = getPolygon?.(object);
        const isArrOfArrOfArr = (arg: unknown): arg is Position[][] => isXArray(arg, 3);
        let polyRadius = 0;
        if (isArrOfArrOfArr(poly)) {
          const outerPoly = poly[0];
          polyRadius = getScatterRadius(outerPoly);
        } else {
          polyRadius = getScatterRadius(poly as Position[]);
        }
        const nodesWithSize = nodes?.map((node) => ({
          data: node,
          size: polyRadius,
        }));
        allAnchors.push(...nodesWithSize);
      }
    }
    return allAnchors;
  }

  getArea(): AreaDataWithSize<AreaData>[] {
    const { data, getAreaData, getPolygon } = this.props;
    const { iterable } = createIterable(data);
    const area: AreaDataWithSize<AreaData>[] = [];
    for (const object of iterable) {
      const nodes = getAreaData?.(object);
      if (nodes) {
        const poly = getPolygon?.(object);
        const isArrOfArrOfArr = (arg: unknown): arg is Position[][] => isXArray(arg, 3);
        let polyRadius = 0;
        if (isArrOfArrOfArr(poly)) {
          const outerPoly = poly[0];
          polyRadius = getScatterRadius(outerPoly);
        } else {
          polyRadius = getScatterRadius(poly as Position[]);
        }
        const nodesWithSize = nodes?.map((node) => ({
          data: node,
          size: polyRadius,
        }));
        area.push(...nodesWithSize);
      }
    }
    return area;
  }

  getAreaLayers() {
    const onCentroidCalculated = (center: CoordinateBase): void => {
      this.setState({ center });
      this.props.onCentroidCalculated?.(center);
    };

    const areaLayers = [];
    areaLayers.push(
      new PolygonWithNodesLayer<D>({
        id: `${this.props.id}-polygon-nodes-layer`,
        data: this.props.data,
        pickable: this.props.pickable,
        stroked: this.props.stroked,
        filled: this.props.filled,
        wireframe: this.props.wireframe,
        extruded: this.props.extruded,
        lineWidthMinPixels: this.props.lineWidthMinPixels,
        lineWidthMaxPixels: this.props.lineWidthMaxPixels,
        getPolygon: this.props.getPolygon,
        getFillColor: this.props.getFillColor,
        getLineColor: this.props.getLineColor,
        getLineWidth: this.props.getLineWidth,
        getNodeFillColor: this.props.getNodeFillColor,
        getNodeLineColor: this.props.getNodeLineColor,
        opacity: this.props.opacity,
        showPolygonCentroid: this.props.showPolygonCentroid,
        onCentroidCalculated,
      }),
    );
    if (this.state.oldArea) {
      areaLayers.push(
        new PolygonWithNodesLayer<D>({
          id: `${this.props.id}-old-polygon-nodes-layer`,
          data: this.props.data,
          dash: true,
          stroked: this.props.stroked,
          filled: this.props.filled,
          wireframe: this.props.wireframe,
          extruded: this.props.extruded,
          lineWidthMinPixels: this.props.lineWidthMinPixels,
          lineWidthMaxPixels: this.props.lineWidthMaxPixels,
          getPolygon: this.props.getOldPolygon,
          getLineColor: this.props.getLineColor,
          getLineWidth: this.props.getLineWidth,
          getNodeFillColor: this.props.getNodeFillColor,
          getNodeLineColor: this.props.getNodeLineColor,
          getFillColor: this.state.area?.length > 0 ? () => [0, 0, 0, 0] : this.props.getFillColor,
          nodeScaleMultiplier: 0.5,
          opacity: this.props.opacity,
        }),
      );
    }
    if (!this.state.oldArea || this.state.oldArea.length === 0) {
      const centerPoint = this.props.getCenterPoint?.(this.state);
      if (centerPoint) {
        areaLayers.push(
          new IconLayer<CoordinateBaseDataWithSize<CoordinateBaseData>>({
            id: `${this.props.id}-custom-center-icon-layer`,
            data: this.state.defaultCenterPoints,
            getIcon: () => ({
              url: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(customCenterPointSvgString)}`,
              width: 200,
              height: 230,
              anchorY: 220,
            }),
            getPosition: () => [centerPoint[1], centerPoint[0]],
            getSize: (d: CoordinateBaseDataWithSize<CoordinateBaseData>) => d.size,
            pickable: true,
            sizeUnits: "meters",
            sizeScale: 1,
            sizeMinPixels: 16,
          }),
        );
      }
    }

    return areaLayers;
  }

  renderLayers() {
    return [
      new PathLayer<Path>({
        id: `${this.props.id}-path-layer`,
        data: this.state.iconToPolyPaths,
        pickable: true,
        widthScale: 0.2,
        widthMinPixels: 1,
        getPath: (d: Path) => d.coordinates.map((c) => [c.x, c.y]),
        getWidth: 1,
        getColor: [114, 140, 166, 255],
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore: third party lib doesnt have up to date types
        getDashArray: [10, 7],
        dashJustified: true,
        dashGapPickable: true,
        extensions: [new PathStyleExtension({ dash: true })],
      }),
      ...this.getAreaLayers(),
      new IconLayer<CoordinateBaseDataWithSize<CoordinateBaseData>>({
        id: `${this.props.id}-anchor-icon-layer`,
        data: this.state.anchors,
        getIcon: () => ({
          url: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(anchorSvgString)}`,
          width: 200,
          height: 230,
          anchorY: 220,
        }),
        getPosition: (d: CoordinateBaseDataWithSize<CoordinateBaseData>) =>
          this.props.getAnchorPosition(d.data),
        getSize: (d: CoordinateBaseDataWithSize<CoordinateBaseData>) => d.size,
        pickable: true,
        sizeUnits: "meters",
        sizeScale: 1,
        sizeMinPixels: 16,
      }),
      new IconLayer<CoordinateBaseDataWithSize<CoordinateBaseData>>({
        id: `${this.props.id}-wasteEmissionPoint-icon-layer`,
        data: this.state.wasteEmissionPoints,
        getIcon: () => ({
          url: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(wasteEmissionPointSvgString)}`,
          width: 200,
          height: 230,
          anchorY: 220,
        }),
        getPosition: (d: CoordinateBaseDataWithSize<CoordinateBaseData>) =>
          this.props.getWasteEmissionPointPosition(d.data),
        getSize: (d: CoordinateBaseDataWithSize<CoordinateBaseData>) => d.size,
        pickable: true,
        sizeUnits: "meters",
        sizeScale: 1,
        sizeMinPixels: 16,
      }),
      new IconLayer<CoordinateBaseDataWithSize<CoordinateBaseData>>({
        id: `${this.props.id}-waterIntakePoint-icon-layer`,
        data: this.state.waterIntakePoints,
        getIcon: () => ({
          url: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(waterIntakePointSvgString)}`,
          width: 200,
          height: 230,
          anchorY: 220,
        }),
        getPosition: (d: CoordinateBaseDataWithSize<CoordinateBaseData>) =>
          this.props.getWaterIntakePointPosition(d.data),
        getSize: (d: CoordinateBaseDataWithSize<CoordinateBaseData>) => d.size,
        pickable: true,
        sizeUnits: "meters",
        sizeScale: 1,
        sizeMinPixels: 16,
      }),

      new IconLayer<AreaDataWithSize<AreaData>>({
        id: `${this.props.id}-numbered-layer`,
        data: this.state.area,
        getIcon: (d: AreaDataWithSize<AreaData>) => ({
          url: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore: third party lib doesnt have up to date types
            numberedNodeSvgString(d.data.index),
          )}`,
          width: 200,
          height: 200,
        }),
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore: third party lib doesnt have up to date types

        getPosition: (d: AreaDataWithSize<AreaData>) => this.props.getAnchorPosition?.(d.data),
        getSize: (d: AreaDataWithSize<AreaData>) => d.size,
        pickable: true,
        sizeUnits: "meters",
        sizeScale: 1,
        sizeMinPixels: 18,
      }),
    ];
  }
}
