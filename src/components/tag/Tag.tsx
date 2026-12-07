import clsx from "clsx";

import { Typography } from "../data-presentation";

export interface TagProps {
  children: string;
  variant: "info" | "success" | "warning" | "fail";
}

export const Tag = ({ children, variant }: TagProps) => (
  <Typography tag="span" className={clsx("fdir-tag", `fdir-tag-${variant}`)} variant="body">
    {children}
  </Typography>
);
