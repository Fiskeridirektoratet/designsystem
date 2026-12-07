import { TileLayer } from "@deck.gl/geo-layers";
import { BitmapLayer } from "@deck.gl/layers";

export const SourceTileLayerWithBackup = (source: string, activateBackup: () => void) =>
  new TileLayer({
    data: source,
    minZoom: 0,
    maxZoom: 18,
    tileSize: 256,
    onTileError: () => activateBackup(),
    renderSubLayers: (layerProps) => {
      const {
        bbox: { west, south, east, north },
      } = layerProps.tile;

      return new BitmapLayer(layerProps, {
        data: null,
        image: layerProps.data,
        bounds: [west, south, east, north],
      });
    },
  });
