import type { MouseEventHandler, ReactNode } from "react";

import type { TypographyVariantsTypes } from "@fdir-react/components/data-presentation/Typography";

import type { IconNames } from "../../assets/icons/Icon";

interface ListItemBaseProps {
  title: string;
  date?: string;
  description?: string;
  displayIcon?: ReactNode;
  actionIcon?: ReactNode;
  titleLevel?: TypographyVariantsTypes;
  extraContent?: ReactNode;
}

interface ListItemButtonProps extends ListItemBaseProps {
  onClick: MouseEventHandler<HTMLButtonElement>;
  href?: never;
  external?: never;
}

interface ListItemLinkProps extends ListItemBaseProps {
  onClick?: never;
  href: string;
  external?: boolean;
}

export type ListItemProps = ListItemButtonProps | ListItemLinkProps;

export type CollapsableListItemProps = {
  title: string;
  description?: string;
  displayIcon?: ReactNode;
  actionIcon: ReactNode;
  expandedActionIcon: ReactNode;
  children: ReactNode;
};

export type StatusCollapsableListItem = {
  icon: keyof typeof IconNames;
  type: string;
  name: string;
  onClick?: () => void;
  status?: "revision" | "active";
  children?: ReactNode;
  className?: string;
};

export interface ListItemFooterButtonsProps extends ListItemBaseProps {
  righButton?: ReactNode;
  leftButton?: ReactNode;
}
