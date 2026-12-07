import type { ReactNode } from "react";

import clsx from "clsx";

import { Typography } from "../../data-presentation/Typography";

export interface BoxProps {
  button?: ReactNode;
  children?: ReactNode;
  className?: string;
  color?: "white" | "light" | "dark" | "call-to-action" | "red" | "transparent";
  noHorizontalPadding?: boolean;
  noVerticalPadding?: boolean;
  noPadding?: boolean;
  onTitleClick?: () => void;
  title?: string | ReactNode;
  description?: string;
  topButton?: ReactNode;
  centerContent?: boolean;
}
/**
 * @deprecated https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=39565-23834&m=dev
 */
const Box = (props: BoxProps) => {
  const {
    button,
    children,
    color = "white",
    noHorizontalPadding,
    noVerticalPadding,
    noPadding,
    onTitleClick,
    title,
    description,
    topButton,
    className,
    centerContent,
  } = props;
  const hasTitle = !!(title || topButton);
  const Tag = hasTitle ? "section" : "div";

  const renderTopButton = () =>
    topButton && <div className="fdir-box__top-button">{topButton}</div>;

  const renderTitle = () => {
    if (!hasTitle) {
      return null;
    }

    const titleProps = onTitleClick ? { onClick: onTitleClick, role: "button" } : {};

    return (
      <div className="fdir-box__title" {...titleProps}>
        {typeof title === "string" ? (
          <Typography variant="h3" tag="h2">
            {title}
          </Typography>
        ) : (
          title
        )}
        {renderTopButton()}
      </div>
    );
  };

  const renderDescription = () =>
    description && <Typography variant="description">{description}</Typography>;

  const renderContent = () =>
    children && (
      <div className={clsx("fdir-box__content", { "fdir-box__content--center": centerContent })}>
        {children}
      </div>
    );

  const renderButton = () => button && <div className="fdir-box__button">{button}</div>;

  return (
    <Tag
      className={clsx(
        "fdir-box",
        `fdir-box--${color}`,
        {
          "fdir-box--with-title": hasTitle,
          "fdir-box--with-clickable-title": !!onTitleClick,
          "fdir-box--no-children": !children,
          "fdir-box--no-horizontal-padding": noHorizontalPadding || noPadding,
          "fdir-box--no-vertical-padding": noVerticalPadding || noPadding,
        },
        className,
      )}
    >
      {renderTitle()}
      {renderDescription()}
      {renderContent()}
      {renderButton()}
    </Tag>
  );
};

export default Box;
