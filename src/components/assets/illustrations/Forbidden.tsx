import type { BaseIllustrationProps } from "./types";

import forbiddenUrl from "./Forbidden.svg";

export const Forbidden = ({ className }: BaseIllustrationProps): React.JSX.Element => (
  <img src={forbiddenUrl} className={className} alt="" aria-hidden="true" />
);
