import type { BaseIllustrationProps } from "./types";

import emptyFishbowlUrl from "./EmptyFishbowl.svg";

export const EmptyFishbowl = ({ className }: BaseIllustrationProps): React.JSX.Element => (
  <img src={emptyFishbowlUrl} className={className} alt="" aria-hidden="true" />
);
