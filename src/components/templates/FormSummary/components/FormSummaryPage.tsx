import type { ReactElement, ReactNode } from "react";

import type { TypographyTagTypes } from "@fdir-react/components/data-presentation";
import type {
  ContentUnitType,
  FormSummaryPageProps,
  FormSummaryRowProps,
} from "@fdir-react/components/templates/FormSummary/types.ts";

import { Summary, SummaryRow, SummarySubHeader } from "@fdir-react/components/templates";
import { isArray } from "lodash-es";

/** Build value element to include units (pre or post) */
const buildValueElement = (val: ReactNode, units: ContentUnitType | undefined): ReactNode => {
  if (units) {
    return (
      <>
        {units.pre}
        {val}
        {units.post}
      </>
    );
  }
  return val;
};

const buildValueArray = (
  valArray: Array<ReactNode>,
  units: ContentUnitType | undefined,
): ReactNode =>
  valArray.map((val, idx) => (
    <span key={idx}>
      {idx > 0 && ", "}
      {buildValueElement(val, units)}
    </span>
  ));

const getSectionContentRowValue = (
  contentValue: ReactNode,
  contentUnit: ContentUnitType | undefined,
): ReactNode =>
  isArray(contentValue)
    ? buildValueArray(contentValue, contentUnit)
    : buildValueElement(contentValue, contentUnit);

type JsonContentProps = {
  sectionData: FormSummaryRowProps[];
  sectionTitle: ReactNode;
  subHeadingLevel?: TypographyTagTypes;
};

const JsonContent = ({ sectionData, subHeadingLevel }: JsonContentProps): ReactNode[] =>
  sectionData.map((row: FormSummaryRowProps, idx: number) => {
    if (row.contentType === "row") {
      return (
        <SummarySubHeader
          key={`${row.contentKey} cr${idx}`}
          text={row.contentTitle}
          tag={subHeadingLevel}
        />
      );
    }

    if (row.contentValue !== undefined) {
      const title = row.contentTitle || row.contentKey;
      const files = row.files;
      const value = getSectionContentRowValue(row.contentValue, row.contentUnit) ?? "";

      switch (row.contentType) {
        case "textArea":
          return (
            <SummaryRow
              key={`${row.contentKey} row${idx}`}
              label={title}
              text={value}
              files={files}
            />
          );
        case "map":
          return (
            <SummaryRow
              key={`${row.contentKey} row${idx}`}
              label={title}
              map={value}
              files={files}
            />
          );
        case "self-contained":
          return row.contentValue;
        case "detail":
        default:
          return (
            <SummaryRow
              key={`${row.contentKey} row${idx}`}
              label={title}
              detail={value}
              files={files}
            />
          );
      }
    }
    return [];
  });

const isJsonContent = (
  sectionDataInp: ReactNode | FormSummaryRowProps[],
): sectionDataInp is FormSummaryRowProps[] =>
  Array.isArray(sectionDataInp) &&
  sectionDataInp.length > 0 &&
  "contentKey" in (sectionDataInp[0] as FormSummaryRowProps);

/**
 * A Summary page can consist of zero or more SummarySections.
 * Sections are rendered as gridItems into a grid
 */
export const FormSummaryPage = ({
  editBtnLabel,
  editBtnEvent,
  className,
  sectionTitle,
  editable,
  isCollapsable,
  sectionData,
  headingLevel,
  subHeadingLevel,
}: FormSummaryPageProps): ReactElement => (
  <Summary
    editBtnLabel={editBtnLabel}
    editBtnEvent={editable ? editBtnEvent : undefined}
    classname={className}
    title={sectionTitle}
    isCollapsable={isCollapsable}
    headingLevel={headingLevel}
    rows={
      isJsonContent(sectionData) ? (
        <JsonContent
          sectionData={sectionData}
          sectionTitle={sectionTitle}
          subHeadingLevel={subHeadingLevel}
        />
      ) : (
        (sectionData as ReactNode)
      )
    }
  />
);
