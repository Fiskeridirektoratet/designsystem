import type { RGBAColor } from "@deck.gl/core";
import type { Vector2 } from "@math.gl/core/matrix";

export interface CoordinateBase {
  lat: number;
  lng: number;
}

export interface CoordinateData extends CoordinateBase {
  index: number;
  selected?: boolean;
}

export interface AnchorDataType {
  position: Vector2;
}

export interface PolyData {
  contours: CoordinateData[];
  prevContours?: CoordinateData[];
  centerPoint?: Vector2;
  name: string;
  fillColour: RGBAColor;
  lineColour: RGBAColor;
}

export interface PolyDataWithAnchorAndWasteEmissionAndWaterIntakePoints extends PolyData {
  anchors: CoordinateBase[];
  wasteEmissionPoints: CoordinateBase[];
  waterIntakePoints: CoordinateBase[];
  defaultCenterPoint?: CoordinateBase;
}

export interface Path {
  coordinates: Vector2[];
}
