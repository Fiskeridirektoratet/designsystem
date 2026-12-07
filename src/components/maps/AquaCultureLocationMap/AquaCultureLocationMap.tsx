import { useEffect, useRef, useState } from "react";

import type { Layer, Position } from "@deck.gl/core";
import type { InitialViewStateProps } from "@deck.gl/core/lib/deck";

import { SourceTileLayerWithBackup } from "@fdir-react/models/Map/SourceTileLayerWithBackup";
import { fitBounds } from "@math.gl/web-mercator";
import clsx from "clsx";

import type {
  CoordinateBase,
  CoordinateData,
  PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints,
} from "../types";

import { PolygonWithAnchoredIconsLayer } from "../../../models/Map/PolygonWithAnchoredIconsLayer";
import { Map } from "../Map";
import { MunicipalityLabel } from "./components/MunicipalityLabel";

export type AquaCultureLocationMapProps = {
  /** Valgfri boolean for å tillate å automatisk zoome inn på punkter selv om area ikke er oppgitt */
  zoomWithoutArea?: boolean;
  /** Valgfrie koordinater for nytt eller endret areal */
  area?: CoordinateData[];
  /** Valgfrie koordinater for gammelt areal */
  oldArea?: CoordinateData[];
  /** Valgfrie koordinater for ankerpunkter */
  anchors?: CoordinateBase[];
  /** Valgfrie koordinater for utslippspunkter */
  wasteEmissionPoints?: CoordinateBase[];
  /** Valgfrie koordinater for inntakspunkter */
  waterIntakePoints?: CoordinateBase[];
  /** Valgfritt koordinat for senterpunkt */
  defaultCenter?: CoordinateBase;
  /** Valgfrie klassenavn */
  className?: string;
  /** Valgfri funksjon for å få oppdaterte ankerlinjer */
  setAnchorLines?: (al: CoordinateBase[][]) => void;
  /** Valgfri boolean for å skru på visning av kommunenavn, beregnes ut fra generert senterpunkt */
  municipalityLabel?: boolean;
  /** Valgfri funksjon for å få oppdatert generert senterpunkt */
  setCentroid?: (al: CoordinateBase) => void;
  /** Valgfrie ariaLabels som beskriver kartinnhold */
  ariaLabel?: string;
};

const preInitialProps: InitialViewStateProps = {
  latitude: 60.399855,
  longitude: 5.307949,
  zoom: 12,
  pitch: 0,
  bearing: 0,
};

/**
 * Kartkomponent for å vise akvakulturrelaterte data som f.eks. lokaliteter med nytt og gammelt areal,
 * ankerpunkter og utslippspunkt.
 */

export const AquaCultureLocationMap = (props: AquaCultureLocationMapProps) => {
  const {
    anchors,
    defaultCenter,
    wasteEmissionPoints,
    waterIntakePoints,
    area,
    oldArea,
    className,
    setAnchorLines,
    municipalityLabel,
    ariaLabel,
    zoomWithoutArea,
  } = props;
  const [center, setCenter] = useState<CoordinateBase>();
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapProps, setMapProps] = useState<{
    initialProps: InitialViewStateProps;
    layers: Layer<unknown>[];
  }>({
    initialProps: preInitialProps,
    layers: [],
  });

  const statKartUrl = `https://cache.kartverket.no/v1/wmts/1.0.0/topo/default/webmercator/{z}/{y}/{x}.png`;
  const osmURL = `https://tile.openstreetmap.org/{z}/{x}/{y}.png`;

  const [source, setSource] = useState<string>(statKartUrl);

  const changeSource = () => {
    setSource(osmURL);
  };

  const stLayer = SourceTileLayerWithBackup(source, changeSource);

  const getPadding = () => {
    const mapContainer = mapRef.current;
    if (!mapContainer) {
      return 200;
    }
    const box = mapContainer.getBoundingClientRect();
    const paddingFactor = 0.3;
    return {
      top: box.height * paddingFactor,
      left: box.width * paddingFactor,
      right: box.width * paddingFactor,
      bottom: box.height * paddingFactor,
    };
  };

  useEffect(() => {
    const areaCoordinates = area?.map((c) => [c.lng, c.lat]) ?? [];
    const oldAreaCoordinates = oldArea?.map((c) => [c.lng, c.lat]) ?? [];
    const anchorCoordinates = anchors?.map((c) => [c.lng, c.lat]) ?? [];
    const wasteEmissionPointCoordinates = wasteEmissionPoints?.map((c) => [c.lng, c.lat]) ?? [];
    const waterIntakePointCoordinates = waterIntakePoints?.map((c) => [c.lng, c.lat]) ?? [];
    const allPoints = [
      ...areaCoordinates,
      ...oldAreaCoordinates,
      ...anchorCoordinates,
      ...wasteEmissionPointCoordinates,
      ...waterIntakePointCoordinates,
    ];
    if (defaultCenter) {
      allPoints.push([defaultCenter.lng, defaultCenter.lat]);
    }

    const rect = mapRef.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }
    const { width, height } = rect;
    const initialZoomProps =
      zoomWithoutArea ||
      (area?.length && area?.length > 0) ||
      (oldArea?.length && oldArea?.length > 0)
        ? fitBounds({
            width: width || 500,
            height: height || 500,
            bounds: [
              [
                Math.min(...allPoints.map((coord) => coord[0])),
                Math.min(...allPoints.map((coord) => coord[1])),
              ],
              [
                Math.max(...allPoints.map((coord) => coord[0])),
                Math.max(...allPoints.map((coord) => coord[1])),
              ],
            ],
            padding: getPadding(),
            minExtent: 0.003,
          })
        : fitBounds({
            width: width || 500,
            height: height || 500,
            bounds: [
              [29.6, 70.4],
              [5.6, 58.8],
            ],
          });

    const initialProps = {
      ...initialZoomProps,
      pitch: 0,
      bearing: 0,
    };

    const data: PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints[] = [
      {
        contours: area ?? [],
        prevContours: oldArea,
        anchors: anchors ?? [],
        defaultCenterPoint: defaultCenter,
        wasteEmissionPoints: wasteEmissionPoints ?? [],
        waterIntakePoints: waterIntakePoints ?? [],
        name: "Håvard sine anker",
        fillColour: [208, 217, 225, 125],
        lineColour: [20, 64, 107],
      },
    ];

    const layer = new PolygonWithAnchoredIconsLayer<
      PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints,
      CoordinateBase,
      CoordinateData
    >({
      id: "anchor-layer",
      data,
      pickable: true,
      stroked: true,
      filled: true,
      wireframe: true,
      extruded: false,
      lineWidthMinPixels: 1,
      lineWidthMaxPixels: 5,
      getPolygon: (d: PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints): Position[] =>
        (d.contours ?? []).map((c) => [c.lng, c.lat]),
      getOldPolygon: (d: PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints): Position[] =>
        (d.prevContours ?? []).map((c) => [c.lng, c.lat]),
      getFillColor: (d: PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints) => d.fillColour,
      getLineColor: (d: PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints) => d.lineColour,
      getCenterPoint: (d: PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints) => {
        if (d.centerPoint && d?.centerPoint?.length > 0) {
          return [d.centerPoint[0] ?? 0, d.centerPoint[1]];
        }
        return props.defaultCenter ? [props.defaultCenter.lat, props.defaultCenter.lng] : undefined;
      },
      getAnchorData: (d: PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints) => d.anchors,
      getDefaultDCenterPointData: (d: PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints) =>
        d.defaultCenterPoint,
      getWasteEmissionPointData: (d: PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints) =>
        d.wasteEmissionPoints,
      getWaterIntakePointData: (d: PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints) =>
        d.waterIntakePoints,
      getAreaData: (d: PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints) => d.contours,
      getOldAreaData: (d: PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints) =>
        d.prevContours ?? [],
      getAnchorPosition: (d: CoordinateBase) => [d.lng, d.lat],
      getWasteEmissionPointPosition: (d: CoordinateBase) => [d.lng, d.lat],
      getWaterIntakePointPosition: (d: CoordinateBase) => [d.lng, d.lat],
      onAnchorLinesCalculated: setAnchorLines
        ? (newAnchorLines: CoordinateBase[][]) => setAnchorLines(newAnchorLines)
        : undefined,
      getLineWidth: 1,
      getNodeFillColor: [20, 64, 107],
      getNodeLineColor: [20, 64, 107],
      opacity: 1,
      showPolygonCentroid: true,
      onCentroidCalculated: (coord) => {
        if (center && coord && coord.lng === center.lng && coord.lat === center.lat) {
          return;
        }
        setCenter(coord);
        if (props.setCentroid) {
          props.setCentroid(coord);
        }
      },
    });

    setMapProps({
      initialProps,
      layers: [stLayer, layer] as unknown as Layer<unknown>[],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [anchors, area, center, source]);

  return (
    <div ref={mapRef} className={clsx(className, "fdir-react-aqua-culture-location-map-container")}>
      {mapProps ? <Map {...mapProps} baseLayer={false} ariaLabel={ariaLabel} /> : <div />}
      {municipalityLabel && (center || props.defaultCenter) ? (
        <MunicipalityLabel coordinate={(center ?? props.defaultCenter) as CoordinateBase} />
      ) : null}
    </div>
  );
};
