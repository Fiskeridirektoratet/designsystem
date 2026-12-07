import type { ReactNode } from "react";

import { TwoColumnLayout, Typography } from "@fdir-react/index";

import type { TwoColumnFormProps } from "./TwoColumnForm";

import { formatMessage, formatPageTitle } from "../utils/i18n";
import FormView from "./Form";
import TranslationProvider from "./TranslationProvider";

interface ReadOnlyProps extends TwoColumnFormProps {
  leftSidebar: ReactNode;
  leftColumnTitle: string;
  showNavButtons?: boolean;
  disableBackButton?: true;
}

const TwoColumnReadOnly = (props: ReadOnlyProps): React.JSX.Element => {
  const { form, leftColumnTitle, showNavButtons } = props;
  const summaryIndex = form.pages.length - 1;
  const summaryPage = form.pages[summaryIndex];
  const formProps = { ...props };

  // Make sure we are in single page mode
  // Skipping to last page, remove navigation
  formProps.showNavButtons = showNavButtons ?? false;
  formProps.disableBackButton = true;

  return (
    <TwoColumnLayout
      id={form.name}
      headerCategory={formatMessage(form, form.category)}
      headerTitle={formatMessage(form, form.title)}
      headerSubtitle={formatMessage(form, form.subtitle)}
      headerText={formatMessage(form, form.description)}
      leftColumnTitle={formatMessage(form, leftColumnTitle)}
      leftColumnContent={props.leftSidebar}
      leftToRightColumnRatio="even"
    >
      <div className="fdir-two-col__read-only">
        <Typography
          tag="h2"
          variant="h3"
          marginAfter="none"
          marginBefore="none"
          className="fdir-two-col__col-right-title fdir-two-col__col-right-row"
        >
          {formatPageTitle(form, summaryPage)}
        </Typography>
        <FormView {...formProps} />
      </div>
    </TwoColumnLayout>
  );
};

// Prevents issues using translation and recoil in the TwoColumnReadOnly element
const TwoColumnReadOnlyWrapper = (props: ReadOnlyProps): React.JSX.Element => (
  <TranslationProvider form={props.form}>
    <TwoColumnReadOnly {...props} />
  </TranslationProvider>
);

export default TwoColumnReadOnlyWrapper;
