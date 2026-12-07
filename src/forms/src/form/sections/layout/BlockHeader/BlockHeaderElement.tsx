import { Typography } from "@fdir-react/index";

const BlockHeader = ({
  children,
  tag,
  padded,
  variant,
}: {
  children?: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  padded?: boolean;
  variant?: "h4" | "category" | "label";
}) =>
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
    <div className="block-header" />
  );

export default BlockHeader;
