import { TwoColumnLayout, Typography } from "@fdir-react/index";

import type { FormProps } from "./Form";

import { formatMessage, formatPageTitle } from "../utils/i18n";
import FormView from "./Form";
import BlockHeader from "./sections/layout/BlockHeader/BlockHeaderElement";
import TranslationProvider from "./TranslationProvider";

/**
 * Form template with only one colunm for the form itself. No navigation steps.
 * Based on Two Column Form, and some css classes are reused for consistent header styling.
 */
const SingleColumnForm = (formProps: FormProps): React.JSX.Element => {
  const { form } = formProps;
  const { formatingValues } = form;

  const page = form.pages[0];

  const firstSection = page?.sections?.[0];
  const firstSectionBlockHeader = firstSection?.input?.type === "block-header";
  const firstSectionStartsWithBlockHeader =
    firstSection?.sections?.[0]?.input?.type === "block-header";

  const firstSectionIsTemplate =
    firstSection?.input?.type === "sectionList" &&
    firstSection?.sections?.[0]?.input?.type === "template" &&
    firstSection?.sections?.[1]?.input?.type === "block-header";

  const requiredFieldsLabel = (
    <Typography
      marginBefore="small"
      marginAfter="none"
      variant="body"
      className="fdir-two-col__header-instructions"
      key={form.name}
    >
      {formatMessage(form, form.requiredFieldsLabelOverride ?? "FdirForms.MandatoryFieldsMark")}
    </Typography>
  );

  // Prevent form submission when Enter is pressed while an input field is focused
  const preventEnterKeySubmission = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target;
    if (e.key === "Enter" && target instanceof HTMLInputElement) {
      e.preventDefault();
    }
  };

  return (
    <TwoColumnLayout
      id={form.name}
      headerCategory={formatMessage(form, form.category, formatingValues)}
      headerTitle={formatMessage(form, form.title, formatingValues)}
      headerSubtitle={formatMessage(form, form.subtitle, formatingValues)}
      headerText={[
        <span key="description">{formatMessage(form, form.description, formatingValues)}</span>,
        form.bottomSubtitle ? (
          <div key="subtitle-and-required">
            <Typography variant="body" className="fdir-two-col__header-subtitle">
              {formatMessage(form, form.bottomSubtitle, formatingValues)}
            </Typography>
            {requiredFieldsLabel}
          </div>
        ) : (
          requiredFieldsLabel
        ),
      ]}
      leftToRightColumnRatio="low"
    >
      <div className="fdir-two-col__form" onKeyDownCapture={preventEnterKeySubmission}>
        <Typography
          tag="h2"
          variant="h4"
          marginAfter="none"
          marginBefore="none"
          className="fdir-form-page-header fdir-two-col__col-right-title fdir-two-col__col-right-row"
        >
          {formatPageTitle(form, page, page.formatingValues)}
        </Typography>
        {!firstSectionBlockHeader &&
          !firstSectionStartsWithBlockHeader &&
          !firstSectionIsTemplate && <BlockHeader />}
        <FormView {...formProps} />
      </div>
    </TwoColumnLayout>
  );
};

// Prevents issues using translation in the SingleColumnForm element
const SingleColumnFormWrapper = (props: FormProps): React.JSX.Element => (
  <TranslationProvider form={props.form}>
    <SingleColumnForm {...props} />
  </TranslationProvider>
);

export default SingleColumnFormWrapper;
