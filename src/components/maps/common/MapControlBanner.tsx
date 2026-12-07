import { useEffect, useRef } from "react";

import type { InitialViewStateProps } from "@deck.gl/core/lib/deck";

import { IconWrapper } from "@fdir-react/components/assets";
import { TextButton } from "@fdir-react/components/deprecated/TextButton";
import { Home, Increase, Decrease } from "@fdir-react/icons";

type Props = {
  viewState: InitialViewStateProps; // The newest view state
  initialViewState: InitialViewStateProps; // The inital view state to be able to reset view
  getUpdatedViewState: (viewState: InitialViewStateProps) => void; // Used to give the parent component the updated view state
};

export const MapControlBanner = ({ viewState, getUpdatedViewState, initialViewState }: Props) => {
  const currentViewStateRef = useRef<InitialViewStateProps>(viewState);

  useEffect(() => {
    currentViewStateRef.current = viewState;
  }, [viewState]);

  const updateViewState = (updatedViewState: InitialViewStateProps) => {
    currentViewStateRef.current = updatedViewState;
    getUpdatedViewState(updatedViewState);
  };

  const onZoomIn = () => {
    const currentViewState = currentViewStateRef.current;
    updateViewState({
      ...currentViewState,
      zoom: (currentViewState.zoom || 0) + 1,
    });
  };

  const onZoomOut = () => {
    const currentViewState = currentViewStateRef.current;
    updateViewState({
      ...currentViewState,
      zoom: (currentViewState.zoom || 0) - 1,
    });
  };

  const triggerReset = () => {
    updateViewState({
      ...initialViewState,
    });
  };

  return (
    <div className="map-control-banner">
      <div className="map-zoom-controls">
        <TextButton
          onClick={triggerReset}
          icon={
            <IconWrapper
              source={Home}
              ariaHidden={false}
              ariaLabel="Tilbakestille kart til utgangsposisjon"
            />
          }
        />
      </div>
      <div className="map-zoom-controls">
        <TextButton
          onClick={onZoomIn}
          icon={<IconWrapper source={Increase} ariaHidden={false} ariaLabel="Zoom in kartet" />}
        />
        <div className="button-divider" />
        <TextButton
          onClick={onZoomOut}
          icon={<IconWrapper source={Decrease} ariaHidden={false} ariaLabel="Zoom ut kartet" />}
        />
      </div>
    </div>
  );
};
