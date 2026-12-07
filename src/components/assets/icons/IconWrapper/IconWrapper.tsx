import type { Color } from "@fdir-react/types/color";

import type { BaseIconProps } from "../types";

type Variant = "light" | "dark" | "disabled-light" | "disabled-dark";

export type IconWrapperProps<T extends string> = Pick<
  BaseIconProps<T>,
  "ariaLabel" | "className" | "ariaHidden"
> & {
  /** Ikon komponent som skal pakkes inn */
  source: (props: BaseIconProps<T>) => React.JSX.Element;
  /**
   * Variant av ikonet.
   * `light` blir brukt for ikoner på lyse bakgrunner,
   * `dark` blir brukt for ikoner på mørke bakgrunner.
   * `disabled` blir brukt for deaktiverte/nedtonet ikoner.
   * @default light
   */
  variant?: Variant;
};

/**
 * @todo
 * Figure out how to restrinct object values to Color<T> instead of string
 */
export const iconColors = {
  blue: "#14406B",
  white: "#ffffff",
  gray: "#8996A3",
  grey: "#8996A3",
} as const;

/**
 * Returnerer standard farge for en gitt variant
 */
function getColorForVariant(color: "primaryColor" | "secondaryColor", variant: Variant = "light") {
  switch (color) {
    case "primaryColor":
      switch (variant) {
        case "light":
          return iconColors.blue;
        case "dark":
          return iconColors.white;
        case "disabled-light":
          return iconColors.gray;
        case "disabled-dark":
          return iconColors.white;
      }
    case "secondaryColor":
      switch (variant) {
        case "light":
          return iconColors.white;
        case "dark":
          return iconColors.blue;
        case "disabled-light":
          return iconColors.white;
        case "disabled-dark":
          return iconColors.gray;
      }
  }
}

/**
 * Pakker inn ikon komponenten og legger på de korrekte fargene for den gitte varianten.
 * Om du vil ha mer kontroll over fargene ('primaryColor', 'secondaryColor'), bruk ikon komponenten direkte.
 */
export function IconWrapper<T extends string>({ source, variant, ...rest }: IconWrapperProps<T>) {
  const props = {
    /**
     * Have to resort to type assertion here (as Color<T>), because the type of
     * the color props is not inferred correctly. See above todo.
     */
    primaryColor: getColorForVariant("primaryColor", variant) as Color<T>,
    secondaryColor: getColorForVariant("secondaryColor", variant) as Color<T>,
    mode: variant,
    ...rest,
  };

  const { secondaryColor, ...filteredProps } = props;
  if (secondaryColor && source.toString().includes("secondaryColor")) {
    return source({ ...filteredProps, secondaryColor });
  }

  return source(filteredProps);
}
