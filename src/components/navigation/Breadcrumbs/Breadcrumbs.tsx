import type { ReactElement } from "react";
import React, { isValidElement } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { ChevronRightSmall } from "@fdir-react/components/assets/icons/base";
import { Typography } from "@fdir-react/components/data-presentation";

export interface BreadcrumbsProps {
  /** Sorted array of <a /> to display in breadcrumb. Can use react-router <Link />. Last link should be current page */
  path: ReactElement[];
  /** Lead */
  title: string;
}

const hasChildrenProp = (ele: unknown): ele is ReactElement<{ children?: ReactElement }> =>
  isValidElement(ele) &&
  typeof ele.props === "object" &&
  ele.props !== null &&
  "children" in ele.props &&
  isValidElement(ele.props.children);

export function Breadcrumbs({ path, title }: BreadcrumbsProps) {
  return (
    <div className="fdir-breadcrumbs">
      <nav aria-label="breadcrumb">
        <span className="fdir-body fdir-breadcrumbs__title">{title}</span>
        <ol>
          {path.map((element, index) => (
            <React.Fragment key={index}>
              {index === path.length - 1 ? (
                <li aria-current="page">
                  <Typography variant="body">
                    {hasChildrenProp(path[index]) && path[index].props.children}
                  </Typography>
                </li>
              ) : (
                <>
                  <li className="fdir-body">
                    <span>{element}</span>
                  </li>
                  <li className="fdir-body breadcrumb-divider">
                    <IconWrapper variant="disabled-light" source={ChevronRightSmall} />
                  </li>
                </>
              )}
            </React.Fragment>
          ))}
        </ol>
      </nav>
    </div>
  );
}

Breadcrumbs.defaultProps = {
  title: "Du er her: ",
};
