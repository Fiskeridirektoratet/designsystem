import type { MouseEventHandler, ReactElement, ReactNode } from "react";

import { Typography } from "@fdir-react/components/data-presentation";
import { ArrowLeftSmall, ChevronRightSmall } from "@fdir-react/icons";

export type BackLinkAnchorCallback = (
  children: ReactNode,
  className: string,
  onClick?: MouseEventHandler<HTMLAnchorElement>,
) => ReactElement;

export interface BackLinkProps {
  /** A descriptive text that indicates where the back link leads. */
  linkLabel: string;
  /** The URL or path that the link navigates to when clicked. */
  href: string | BackLinkAnchorCallback;
  /** Called when link is clicked */
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  /** A descriptive text that indicates where the user curarently is. */
  currentPageLabel?: string;
}

export const BackLink = ({
  linkLabel,
  href,
  onClick,
  currentPageLabel,
}: BackLinkProps): ReactElement => {
  const content = (
    <>
      <ArrowLeftSmall primaryColor="#0D7E82" />
      <Typography variant="category">
        <div className="fdir-back-link_back-text">{linkLabel}</div>
      </Typography>
    </>
  );

  return (
    <div className="fdir-back-link">
      {typeof href === "string" ? (
        <a onClick={onClick} className="fdir-back-link__first-line" href={href}>
          {content}
        </a>
      ) : (
        href(content, "fdir-back-link__first-line", onClick)
      )}
      {!!currentPageLabel && (
        <div className="fdir-back-link__second-line">
          <ChevronRightSmall className="fdir-back-link__second-icon" primaryColor="#436689" />
          <Typography variant="category">{currentPageLabel}</Typography>
        </div>
      )}
    </div>
  );
};
