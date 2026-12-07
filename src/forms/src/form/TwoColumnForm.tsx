import type { ReactNode, RefObject } from "react";
import { useState, useEffect, useRef } from "react";

import { TwoColumnLayout, StepNavigation, Typography } from "@fdir-react/index";
import { clsx } from "clsx";

import type { FormProps } from "./Form";

import { formatMessage, formatPageTitle } from "../utils/i18n";
import FormView from "./Form";
import BlockHeader from "./sections/layout/BlockHeader/BlockHeaderElement";
import TranslationProvider from "./TranslationProvider";

let scrollRef: HTMLDivElement | null = null;

interface StepProps {
  key: string;
  label: string;
  validated: boolean;
  onClick?: () => void;
}

export interface TwoColumnFormProps extends FormProps {
  rightColumnWrapperInnerRef?: RefObject<HTMLDivElement>;
  preNavigationSection?: ReactNode;
}

const buildStepSchema = (
  key: string,
  label: string,
  validated: boolean,
  onClick?: () => void,
  isHeaderPage?: boolean,
  isSubStep?: boolean,
  addNewSub?: boolean,
  disabled?: boolean,
) => ({
  key,
  label,
  validated,
  onClick,
  isHeaderPage,
  isSubStep,
  addNewSub,
  disabled,
});

const TwoColumnForm = (props: TwoColumnFormProps): React.JSX.Element => {
  const { form, rightColumnWrapperInnerRef, preNavigationSection } = props;
  const [pageIndex, setPageIndex] = useState(form.getInitialPageIndex());
  const [highestPageIndex, setHighestPageIndex] = useState(0);
  const [validPages, setValidPages] = useState<Record<string, boolean>>({});
  const { formatingValues } = form;
  const [stickyNav, setStickyNav] = useState(true);
  const navRef = useRef<HTMLDivElement>(null);
  const draftElementRef = useRef<ReactNode | null>(null);

  if (form.formStates.showDraftBanner && !draftElementRef.current) {
    draftElementRef.current = (
      <div
        className={clsx("fdir-two-col__form-draft-banner", {
          "fdir-two-col__form-draft-banner-skip-animation": form.showDraftBanner,
        })}
        role="status"
      >
        <Typography tag="label" variant="label">
          {formatMessage(form, "FdirForms.DraftBanner")}
        </Typography>
      </div>
    );
  }

  // Pass through form prop and add some state overrides
  const formProps = {
    ...props,
    externalStates: {
      pageIndex,
      setPageIndex,
      validPages,
      setValidPages,
      highestPageIndex,
      setHighestPageIndex,
    },
  };
  const steps = [] as StepProps[];

  useEffect(() => {
    if (!navRef.current) {
      return;
    }
    const { height } = navRef.current.getBoundingClientRect();
    setStickyNav(window.innerHeight > height + 16);
  }, []);

  useEffect(() => {
    if (pageIndex > highestPageIndex) {
      setHighestPageIndex(pageIndex);
    }
  }, [pageIndex, highestPageIndex]);

  useEffect(() => {
    const el = document.querySelector(".fdir-two-col__content-padding") as HTMLDivElement | null;
    if (el) {
      scrollRef = el;
    }
  }, []);

  const originalOnNavigation = form.onNavigation;

  const onNavigation = (index: number) => {
    if (originalOnNavigation) {
      originalOnNavigation(index);
    }

    if (scrollRef) {
      scrollRef.scrollIntoView(true);
    }
  };

  // Override on navigate to add page scrolling
  form.onNavigation = onNavigation;

  form.pages.forEach((page, index) => {
    let navOnClick;
    const showNavButtons = props.showNavButtons ?? true;

    if (showNavButtons) {
      // If the page is navigatable it should use proper navigation flow
      // Otherwise use page.onNavigationClick, if it exists
      if (page.navigatable) {
        navOnClick = () => {
          form.navigateToPage(index);
        };
      } else {
        if (page?.onNavigationClick) {
          navOnClick = () => {
            page?.onNavigationClick?.(form, page, index);
          };
        }
      }
    }

    const pageValid = validPages[page.name] ?? false;

    steps.push(
      buildStepSchema(
        page.name,
        formatPageTitle(form, page),
        pageValid,
        navOnClick,
        page.isHeaderPage,
        page.isSubPage,
        page.isAddSubPage,
        page.disabled,
      ),
    );
  });

  const page = form.pages[pageIndex];
  const formSchema = formProps.form.schema;

  const firstSection = form?.schema?.pages?.[pageIndex]?.sections?.[0];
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
      leftColumnContent={
        <div style={{ height: "100%" }}>
          <div ref={navRef} style={stickyNav ? { position: "sticky", top: "24px" } : {}}>
            {preNavigationSection && preNavigationSection}
            <StepNavigation
              steps={steps}
              currentStep={pageIndex}
              highestStep={highestPageIndex}
              allowFutureNav={formSchema.allowUnfinishedPages}
              showInvalidPagesFromLastPage={formSchema.showInvalidPagesFromLastPage}
            />
          </div>
        </div>
      }
      leftToRightColumnRatio="low"
    >
      <div className="fdir-two-col__form" ref={rightColumnWrapperInnerRef}>
        {draftElementRef.current}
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

// Prevents issues using translation and recoil in the TwoColumnForm element
const TwoColumnFormWrapper = (props: TwoColumnFormProps): React.JSX.Element => (
  <TranslationProvider form={props.form}>
    <TwoColumnForm {...props} />
  </TranslationProvider>
);

export default TwoColumnFormWrapper;
