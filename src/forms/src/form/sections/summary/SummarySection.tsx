import type { SummaryPropsWithKey } from "@fdir-react/index";

import { Grid, GridItem, Summary } from "@fdir-react/index";

import type { FormPage, FormPageFeedback } from "../../structure";
import type SectionProps from "../types";

import { formatPageTitle } from "../../../utils/i18n";
import { handleSectionKeyArray } from "../../../utils/summaryUtils";

// TODO: merge summary section and element?
const SummarySection = ({
  form,
  formState,
  formStateToCompare,
}: SectionProps): React.JSX.Element => {
  const { pages, allowSummaryEditing } = form;

  const getSections = (
    key: string,
    title: string,
    isCollapsable: boolean,
    rows: React.JSX.Element[],
    editBtnEvent?: () => void,
    feedback?: FormPageFeedback,
  ): SummaryPropsWithKey => ({
    key,
    title,
    editBtnEvent,
    isCollapsable,
    rows,
    feedback,
  });

  const handleSectionKeyArrayForPage = (
    page: FormPage,
    sectionIndex: number,
  ): React.JSX.Element[] =>
    handleSectionKeyArray(page.sections[sectionIndex], form, formState, 0, formStateToCompare);

  const handlePage = (page: FormPage, pageIndex: number): SummaryPropsWithKey[] => {
    const sectionKeyArray = page.sections.map((s) => s.name);
    const editOnClick = () =>
      typeof page.schema.onEditClick === "function"
        ? page.schema.onEditClick()
        : form.navigateToPage(pageIndex);

    const sectionData = sectionKeyArray.flatMap((_, sectionIndex) =>
      handleSectionKeyArrayForPage(page, sectionIndex).filter((x) => !!x),
    );

    if (sectionData.length > 0) {
      const foo = getSections(
        page.name.toString(),
        formatPageTitle(form, page),
        page.collapsableInSummary,
        sectionData,
        (page.schema.editable ?? allowSummaryEditing) ? editOnClick : undefined,
        page.schema.feedback,
      );
      return [foo];
    }
    return [];
  };

  // Do the work
  const sections: SummaryPropsWithKey[] = pages.flatMap(handlePage);

  return (
    <Grid>
      {sections.map((sd: SummaryPropsWithKey) => {
        const { key, ...rest } = sd;
        return (
          <GridItem colSpan={12} key={key}>
            <Summary
              headingLevel={form.summaryHeadingLevel}
              {...rest}
              classname="fdir-form-summary"
            />
          </GridItem>
        );
      })}
    </Grid>
  );
};

export default SummarySection;
