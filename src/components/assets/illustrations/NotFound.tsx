import type { BaseIllustrationProps } from "./types";

import notFoundUrl from "./NotFound.svg";

export const NotFound = ({ className }: BaseIllustrationProps): React.JSX.Element => (
  <img src={notFoundUrl} className={className} alt="" aria-hidden="true" />
);
