import { useEffect, useRef, useState } from "react";

import type { Layer, Position2D } from "@deck.gl/core";
import type { InitialViewStateProps } from "@deck.gl/core/lib/deck";
import type { OptionOrGroup } from "@fdir-react/components/inputs";
import type { CoordinateBase } from "@fdir-react/components/maps/types";

import { IconLayer } from "@deck.gl/layers";
import clsx from "clsx";

import { MapControlBanner } from "../common/MapControlBanner";
import { Map } from "../Map";
import { MapSearchBanner } from "./components/MapSearchBanner";

const defaultSelectorIcon = `
<svg width="240" height="240" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fillRule="evenodd" clipRule="evenodd" d="M12 22C12 22 20 16 20 10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10C4 16 12 22 12 22ZM12 15C14.7614 15 17 12.7614 17 10C17 7.23858 14.7614 5 12 5C9.23858 5 7 7.23858 7 10C7 12.7614 9.23858 15 12 15Z" fill="#14426B"/>
</svg>
`;

export type PositionSelectionMapProps = {
  className?: string;
  ariaLabel: string;
  setPosition: (pos: CoordinateBase) => void;
  position?: CoordinateBase;
  preInitialViewState?: InitialViewStateProps;
  disableScrollZoom?: boolean;
  searchResults: OptionOrGroup[];
  resultSelected: (value: string | number) => void;
  onAddressSearch: (addressString: string) => void;
  newViewState?: InitialViewStateProps;
  selectorIcon?: string;
};

export const PositionSelectionMap = (props: PositionSelectionMapProps) => {
  const {
    className,
    ariaLabel,
    disableScrollZoom,
    setPosition,
    position = { lat: 0, lng: 0 },
    preInitialViewState = {
      latitude: 60.399855,
      longitude: 5.307949,
      zoom: 2.5,
      pitch: 0,
      bearing: 0,
    },
    onAddressSearch,
    resultSelected,
    searchResults,
    newViewState,
    selectorIcon,
  } = props;

  const mapRef = useRef<HTMLDivElement>(null);
  const [layers, setLayers] = useState<Layer<CoordinateBase>[]>([]);

  const [initialViewState] = useState<InitialViewStateProps>({
    latitude: preInitialViewState.latitude,
    longitude: preInitialViewState.longitude,
    zoom: preInitialViewState.zoom,
    pitch: 0,
    bearing: 0,
  });

  const [requestedViewState, setRequestedViewState] =
    useState<InitialViewStateProps>(initialViewState);

  const [currentViewState, setCurrentViewState] = useState<InitialViewStateProps>(initialViewState);

  const getPosition = (lang: number, lat: number): Position2D => [lang, lat];

  const getOnClickPosition = (pos: number[] | undefined) => {
    if (pos) {
      setPosition({ lat: pos[1], lng: pos[0] });
    }
  };

  const getCurrentViewState = (viewState: InitialViewStateProps) => {
    setCurrentViewState(viewState);
  };

  useEffect(() => {
    if (newViewState) {
      setRequestedViewState(newViewState);
    }
  }, [newViewState]);

  useEffect(() => {
    const newLayer: IconLayer<CoordinateBase>[] = [];
    if (position) {
      newLayer.push(
        new IconLayer<CoordinateBase>({
          id: `Hovedenhet-icon-location-layer`,
          data: [position],
          getIcon: () => ({
            url: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
              selectorIcon || defaultSelectorIcon,
            )}`,
            width: 200,
            height: 200,
            anchorY: 200,
          }),
          getSize: () => 30,
          pickable: true,
          getPosition: (d: CoordinateBase) => getPosition(d.lng, d.lat),
        }),
      );
    }
    setLayers(newLayer);
  }, [position, selectorIcon]);

  return (
    <div ref={mapRef} className={clsx(className, "fdir-react-icon-location-map")}>
      <Map
        ariaLabel={ariaLabel}
        initialProps={requestedViewState}
        layers={layers as unknown as Layer<unknown>[]}
        getOnClickPosition={getOnClickPosition}
        returnCurrentViewState={getCurrentViewState}
        controllerOptions={{
          scrollZoom: !disableScrollZoom,
        }}
        noZoomControlButtons
      />
      <MapSearchBanner
        onAddressSearch={onAddressSearch}
        resultSelected={resultSelected}
        searchResults={searchResults}
      />
      <MapControlBanner
        viewState={currentViewState}
        initialViewState={initialViewState}
        getUpdatedViewState={setRequestedViewState}
      />
    </div>
  );
};
