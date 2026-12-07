import type { ReactElement, ReactNode } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { List, Info } from "@fdir-react/icons";
import clsx from "clsx";

import { Typography } from "../../data-presentation/Typography";
import { Grid, GridItem } from "../../layout/Grid";

export type ColumnRatio = "high" | "even" | "low" | "lower" | "lowest";
export interface TwoColumnSimpleProps {
  id: string;
  children: ReactNode;
  headerTitle: string;
  headerSubtitle?: string;
  headerText?: ReactNode;
  leftColumnTitle?: string;
  leftColumnIcon?: "info" | "list";
  leftColumnContent?: ReactNode;
  leftToRightColumnRatio?: ColumnRatio;
  rightColumnFixedWidth?: boolean;
  headerCategory?: string;
}

export const TwoColumnLayout = ({
  id,
  children,
  headerCategory,
  headerTitle,
  headerSubtitle,
  headerText,
  leftColumnTitle,
  leftColumnIcon = "info",
  leftColumnContent,
  leftToRightColumnRatio = "lowest",
  rightColumnFixedWidth,
}: TwoColumnSimpleProps): ReactElement => {
  const headerSubtitleElement = (
    <Typography variant="ingress" className="fdir-two-col__header-subtitle">
      {headerSubtitle}
    </Typography>
  );
  const headerTextElement = <div className="fdir-two-col__header-text">{headerText}</div>;

  const headerCategoryElement = (
    <Typography
      tag="span"
      variant="category"
      className="fdir-two-col__header-text"
      marginAfter="none"
      marginBefore="none"
    >
      {headerCategory}
    </Typography>
  );

  const renderHeader = () => (
    <div className="fdir-two-col__wrapper">
      <div className={clsx("fdir-two-col__header")}>
        {headerCategory && headerCategoryElement}
        <Typography marginAfter="small" variant="h1" className="fdir-two-col__header-title">
          {headerTitle}
        </Typography>
        {headerSubtitle && headerSubtitleElement}
        {headerText && headerTextElement}
      </div>
    </div>
  );

  const calculateColSpan = (leftToRightRatio: ColumnRatio, side: "left" | "right") => {
    let colSpan = 6;
    let colSpanTablet = 6;

    if (side === "left") {
      if (leftToRightRatio === "high") {
        colSpan = 7;
        colSpanTablet = 7;
      }
      if (leftToRightRatio === "low") {
        colSpan = 5;
        colSpanTablet = 5;
      }
      if (leftToRightRatio === "lower") {
        colSpan = 4;
        colSpanTablet = 5;
      }
      if (leftToRightColumnRatio === "lowest") {
        colSpan = 3;
        colSpanTablet = 4;
      }
    }

    if (side === "right") {
      if (leftToRightRatio === "high") {
        colSpan = 5;
        colSpanTablet = 5;
      }
      if (leftToRightRatio === "low") {
        colSpan = 7;
        colSpanTablet = 7;
      }
      if (leftToRightRatio === "lower") {
        colSpan = 8;
        colSpanTablet = 7;
      }
      if (leftToRightColumnRatio === "lowest") {
        colSpan = 9;
        colSpanTablet = 8;
      }
    }

    return {
      colSpan,
      colSpanTablet,
    };
  };

  const renderLeftIcon = () => {
    if (leftColumnIcon === "list") {
      return <IconWrapper source={List} />;
    }
    return <IconWrapper source={Info} />;
  };

  const renderLeftContent = () => (
    <div className="fdir-two-col__left">
      {leftColumnTitle ? (
        <div className="fdir-two-col__left-header">
          <div className="fdir-two-col__left-header-icon-cont">{renderLeftIcon()}</div>
          <Typography
            tag="h2"
            variant="h3"
            marginBefore="none"
            className={clsx(
              // Classnames taken from deprecated "TitleTag" atom.
              "fdir-two-col__left-header-text",
              "fdir-typography--title-tag",
            )}
          >
            {leftColumnTitle}
          </Typography>
        </div>
      ) : (
        ""
      )}
      {leftColumnContent}
    </div>
  );

  const renderColumn = (side: "left" | "right") => {
    const isLeftCol = side === "left";
    const ltrcr = leftToRightColumnRatio ? calculateColSpan(leftToRightColumnRatio, side) : {};

    if (side === "left" && leftColumnContent === undefined) {
      return <></>;
    }

    return (
      <GridItem
        colSpanMobile={12}
        className={clsx(
          "fdir-two-col__col-item",
          { "fdir-two-col__col-left": side === "left" },
          { "fdir-two-col__col-right": side === "right" },
          { "fdir-two-col__col-fixed-width": side === "right" && rightColumnFixedWidth },
        )}
        {...ltrcr}
      >
        {isLeftCol ? renderLeftContent() : children}
      </GridItem>
    );
  };

  return (
    <section id={id} className={clsx("fdir-two-col")}>
      {renderHeader()}
      <div className="fdir-two-col__content-padding">
        <Grid
          columns={12}
          rowGap="m"
          className={clsx("fdir-two-col__content", {
            "fdir-two-col__content-fixed-width": rightColumnFixedWidth,
          })}
        >
          {renderColumn("left")}
          {renderColumn("right")}
        </Grid>
      </div>
    </section>
  );
};
