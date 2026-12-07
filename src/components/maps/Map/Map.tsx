import { useEffect, useId, useRef, useState } from "react";

import type { Layer } from "@deck.gl/core";
import type { ControllerOptions } from "@deck.gl/core/controllers/controller";
import type { InitialViewStateProps, ViewStateProps } from "@deck.gl/core/lib/deck";

import DeckGL from "@deck.gl/react";
import { Plus, Minus, Home } from "@fdir-react/components/assets/icons/base";
import { ButtonGroup, ButtonV1 } from "@fdir-react/components/buttons";
import { SourceTileLayerWithBackup } from "@fdir-react/models/Map/SourceTileLayerWithBackup";
import clsx from "clsx";

// Viewport settings
const INITIAL_VIEW_STATE: InitialViewStateProps = {
  longitude: 5.307949,
  latitude: 60.399855,
  zoom: 17,
  pitch: 30,
  bearing: 0,
};

export interface MapProps {
  /** Set to false if only layers given as input props should be rendered */
  baseLayer?: boolean;
  /** Set to false if only layers given as input props should be rendered */
  noZoomControlButtons?: boolean;
  /** Extra layers added to the map */
  layers?: Layer<unknown>[];
  /** Extra classnames. */
  className?: string;
  /** Descriptive message for use by screen reader. */
  ariaLabel?: string;
  /** Definition of viewstate when map is loaded */
  initialProps?: InitialViewStateProps;
  /** Function that returns position onClick on map */
  getOnClickPosition?: (position: number[] | undefined) => void;
  returnCurrentViewState?: (viewState: ViewStateProps) => void;
  /** Controller options */
  controllerOptions?: ControllerOptions;
}

export const Map = (mapProps: MapProps) => {
  const mapId = useId();
  const [scrollZoom, setScrollZoom] = useState(false);
  const prevInitialProps = useRef(mapProps.initialProps);

  const {
    className = "",
    ariaLabel = "Kart",
    baseLayer = true,
    layers = [],
    getOnClickPosition,
    returnCurrentViewState,
    controllerOptions,
    noZoomControlButtons,
  } = mapProps;

  const [currentState, setCurrentState] = useState<InitialViewStateProps>(
    mapProps.initialProps ?? INITIAL_VIEW_STATE,
  );

  const statKartUrl = `https://cache.kartverket.no/v1/wmts/1.0.0/topo/default/webmercator/{z}/{y}/{x}.png`;
  const osmURL = `https://tile.openstreetmap.org/{z}/{x}/{y}.png`;

  const [source, setSource] = useState<string>(statKartUrl);

  useEffect(() => {
    if (mapProps.initialProps && mapProps.initialProps !== prevInitialProps.current) {
      prevInitialProps.current = mapProps.initialProps;
      setCurrentState(mapProps.initialProps);
    }
  }, [mapProps.initialProps]);

  const changeSource = () => {
    setSource(osmURL);
  };

  const topo4BaseLayer = SourceTileLayerWithBackup(source, changeSource);

  const concatenatedLayers = [];
  if (baseLayer) {
    concatenatedLayers.push(topo4BaseLayer);
  }
  concatenatedLayers.push(...layers);

  const glOptions: WebGLContextAttributes = {
    preserveDrawingBuffer: true,
  };

  const renderZoomButton = (zoomChange: number) => (
    <ButtonV1
      onClick={() => {
        setCurrentState((prev) => ({
          ...prev,
          zoom: (prev.zoom ?? 10) + zoomChange,
        }));
      }}
      icon={zoomChange > 0 ? Plus : Minus}
      ariaProps={{ "aria-label": `Knapp for å zoome kartet ${zoomChange > 0 ? "inn" : "ut"}` }}
      type="button"
    />
  );

  const renderHomeButton = () => (
    <ButtonV1
      className="fdir-map-home-button"
      ariaProps={{ "aria-label": "Knapp for å tilbakestille kartet" }}
      onClick={() => {
        setCurrentState(mapProps.initialProps ?? INITIAL_VIEW_STATE);
      }}
      icon={Home}
      type="button"
    />
  );

  const zoomControls = noZoomControlButtons ? undefined : (
    <>
      <ButtonGroup>
        {renderZoomButton(1)}
        {renderZoomButton(-1)}
      </ButtonGroup>
      {renderHomeButton()}
    </>
  );

  return (
    <div
      className={clsx("fdir-map", className)}
      role="application"
      aria-label={ariaLabel}
      onFocus={() => setScrollZoom(true)}
      onBlur={() => setScrollZoom(false)}
    >
      {zoomControls}
      <DeckGL
        id={mapId}
        glOptions={glOptions}
        controller={{
          scrollZoom,
          ...controllerOptions,
        }}
        viewState={currentState}
        layers={concatenatedLayers}
        onClick={(event) => {
          getOnClickPosition?.(event.coordinate);
        }}
        onViewStateChange={(event) => {
          if (returnCurrentViewState) {
            returnCurrentViewState(event.viewState);
          }
          const { longitude, latitude, zoom, pitch, bearing } = event.viewState;
          setCurrentState({ longitude, latitude, zoom, pitch, bearing });
        }}
      />
    </div>
  );
};
