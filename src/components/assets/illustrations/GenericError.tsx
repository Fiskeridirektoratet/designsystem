import type { BaseIllustrationProps } from "./types";

import genericErrorUrl from "./GenericError.svg";

export const GenericError = ({ className }: BaseIllustrationProps): React.JSX.Element => (
  <img src={genericErrorUrl} className={className} alt="" aria-hidden="true" />
);
