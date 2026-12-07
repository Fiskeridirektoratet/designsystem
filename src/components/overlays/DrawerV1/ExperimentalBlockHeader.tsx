import { Typography } from "@fdir-react/index";

export type ExperimentalBlockHeaderProps = {
  children?: React.ReactNode;
  tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  padded?: boolean;
  variant?: "h4" | "category" | "label";
};

export const ExperimentalBlockHeader = ({
  children,
  tag,
  padded,
  variant,
}: ExperimentalBlockHeaderProps) =>
  children ? (
    <Typography
      className="block-header"
      tag={tag ?? "h3"}
      variant={variant ?? "category"}
      marginBefore={padded ? "x-small" : "none"}
      marginAfter={padded ? "small" : "none"}
    >
      {children}
    </Typography>
  ) : (
    <div className="block-header" aria-hidden="true" />
  );
