import { useMediaQuery } from "react-responsive";

import {
  mobileDeviceWidth,
  smallMobileDeviceWidth,
  tabletDeviceWidth,
} from "../helpers/mediaQueryConstants";

export default () => {
  const isMobile = useMediaQuery({ query: `(max-width: ${mobileDeviceWidth}px)` });
  const isSmallMobile = useMediaQuery({ query: `(max-width: ${smallMobileDeviceWidth}px)` });
  const isTablet = useMediaQuery({ query: `(max-width : ${tabletDeviceWidth}px)` });

  return { isMobile, isSmallMobile, isTablet };
};
