import { useEffect, useRef, useState } from "react";

import type { Layer, Position2D } from "@deck.gl/core";
import type { InitialViewStateProps } from "@deck.gl/core/lib/deck";
import type { IconLayerProps } from "@deck.gl/layers";
import type { CoordinateBase, CoordinateData } from "@fdir-react/components/maps/types";

import { IconLayer } from "@deck.gl/layers";
import { fitBounds } from "@math.gl/web-mercator";
import clsx from "clsx";

import type { IconLabel } from "./components/IconLocationMapBanner";

import { Map } from "../Map";
import { IconLocationMapBanner } from "./components/IconLocationMapBanner";

type IconWithLocations = {
  positions: CoordinateBase[];
  label: IconLabel;
};

export type IconLocationMapProps = {
  className?: string;
  center?: CoordinateData;
  iconSet: IconWithLocations[];
  ariaLabel: string;
  scrollZoom?: boolean;
  dragPan?: boolean;
  dragRotate?: boolean;
  hasDescriptionBanner?: boolean;
  defaultZoomLevel?: number;
  noZoomControlButtons?: boolean;
  initialViewState?: InitialViewStateProps;
};

const preInitialProps: InitialViewStateProps = {
  latitude: 60.399855,
  longitude: 5.307949,
  zoom: 12,
  pitch: 0,
  bearing: 0,
};

export const defaultLocationIcon = `
<svg width="240" height="240" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fillRule="evenodd" clipRule="evenodd" d="M12 24C12 24 21 17 21 10C21 5.02944 16.9706 1 12 1C7.02944 1 3 5.02944 3 10C3 17 12 24 12 24ZM12 16C15.3137 16 18 13.3137 18 10C18 6.68629 15.3137 4 12 4C8.68629 4 6 6.68629 6 10C6 13.3137 8.68629 16 12 16Z" fill="#14406B"/>
</svg>
`;

export const IconLocationMap = (props: IconLocationMapProps) => {
  const {
    className,
    center,
    iconSet,
    ariaLabel,
    scrollZoom,
    dragPan,
    dragRotate,
    hasDescriptionBanner = true,
    defaultZoomLevel,
    noZoomControlButtons,
    initialViewState: propsInitialViewState,
  } = props;
  const mapRef = useRef<HTMLDivElement>(null);
  const [layers, setLayers] = useState<IconLayer<CoordinateBase, IconLayerProps<CoordinateBase>>[]>(
    [],
  );
  const [currentViewState, setCurrentViewState] = useState<InitialViewStateProps>(
    propsInitialViewState || preInitialProps,
  );
  const [initialViewState, setInitialViewState] = useState<InitialViewStateProps | undefined>(
    propsInitialViewState,
  );

  const getPosition = (lang: number, lat: number): Position2D => [lang, lat];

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

  const getCurrentViewState = (viewState: InitialViewStateProps) => {
    if (!initialViewState) {
      return;
    }
    setCurrentViewState(viewState);
  };

  useEffect(() => {
    const allPoints = [];

    iconSet.forEach((set) =>
      set.positions.forEach((position) => {
        allPoints.push([position.lng, position.lat]);
      }),
    );

    if (center) {
      allPoints.push([center.lng, center.lat]);
    }

    const rect = mapRef.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }
    const { width, height } = rect;

    const initialZoomProps =
      allPoints?.length > 0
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
            maxZoom: defaultZoomLevel,
          })
        : {
            latitude: preInitialProps.latitude,
            longitude: preInitialProps.longitude,
            zoom: preInitialProps.zoom,
          };

    const initialCreatedProps = propsInitialViewState || {
      ...initialZoomProps,
      pitch: 0,
      bearing: 0,
    };

    const createdLayers = iconSet.map(
      (iconWithPositions): IconLayer<CoordinateBase> =>
        new IconLayer({
          id: `${iconWithPositions.label.title}-icon-location-layer`,
          data: iconWithPositions.positions,
          getIcon: () => ({
            url: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
              iconWithPositions.label.svgIcon
                ? iconWithPositions.label.svgIcon
                : defaultLocationIcon,
            )}`,
            width: 200,
            height: 200,
            anchorY: 200,
          }),
          // icon size is based on data point's contributions, between 2 - 25
          getSize: () => 30,
          pickable: true,
          getPosition: (d: CoordinateBase) => getPosition(d.lng, d.lat),
        }),
    );
    setCurrentViewState(initialCreatedProps);
    setInitialViewState(initialCreatedProps);
    setLayers(createdLayers);
  }, [iconSet, center, defaultZoomLevel, propsInitialViewState]);

  return (
    <div ref={mapRef} className={clsx(className, "fdir-react-icon-location-map")}>
      {currentViewState && layers ? (
        <Map
          ariaLabel={ariaLabel}
          initialProps={currentViewState}
          layers={layers as Layer<unknown>[]}
          returnCurrentViewState={getCurrentViewState}
          noZoomControlButtons={noZoomControlButtons}
          controllerOptions={{
            scrollZoom: !!scrollZoom,
            dragPan: !!dragPan,
            dragRotate: !!dragRotate,
          }}
        />
      ) : (
        <div />
      )}
      {hasDescriptionBanner && <IconLocationMapBanner labels={iconSet.map((set) => set.label)} />}
    </div>
  );
};
