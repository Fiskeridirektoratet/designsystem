import type { RefObject } from "react";
import { useEffect, useRef, useState } from "react";

import type { NavigationProps } from "./Form";

import { findFirstFocusableElement } from "../utils/elementUtils";
import { getValidationForField } from "../utils/validationUtils";
import NavigationButtons from "./FormNavigationButtons";
import Section from "./sections/SectionElement";
import { getAllPageSectionNames, type Form, type FormPage, type FormState } from "./structure";

interface PageProps {
  form: Form;
  formDataToCompare?: FormState;
  page: FormPage;
  showNavButtons?: boolean;
  onPageSubmit?: (data: Record<string, string>) => void;
  pageCount: number;
  formContentHeader?: (props: NavigationProps) => React.JSX.Element;
  formContentFooter?: (props: NavigationProps) => React.JSX.Element;
  pageActionButton?: (props: NavigationProps) => React.JSX.Element;
  pageNextButton?: (props: NavigationProps) => React.JSX.Element;
  pageBackButton?: (props: NavigationProps) => React.JSX.Element;
  disableBackButton?: boolean;
  allowSubmission?: boolean;
  revealAllValidations?: boolean;
  updateValidation: (data?: Record<string, unknown>) => [boolean, Record<string, string>];
}

const Page = (props: PageProps): React.JSX.Element => {
  const {
    form,
    formDataToCompare,
    page,
    showNavButtons,
    pageCount,
    formContentHeader = page.formContentHeader ?? (() => <div />),
    formContentFooter = page.formContentFooter ?? (() => <div />),
    pageActionButton = page.pageActionButton ?? (() => <div />),
    disableBackButton,
    revealAllValidations,
  } = props;

  const { shownValidators, setShownValidators } = form.formStates;
  const formMethods = form.formMethods;

  const formData = formMethods?.watch() ?? {};

  const refLookup: RefObject<Record<string, HTMLElement>> = useRef({});
  const allPageSectionNames = getAllPageSectionNames(page, formData);

  const [scrollToError, setScrollToError] = useState(false);

  const scrollToFirstError = () => {
    for (const name of allPageSectionNames) {
      const { error } = getValidationForField(form, name);

      if (error) {
        const sectionElement = refLookup.current && refLookup.current[name];

        if (sectionElement) {
          sectionElement?.scrollIntoView();
          findFirstFocusableElement(sectionElement)?.focus();
        }

        break;
      }
    }
  };

  useEffect(() => {
    if (scrollToError) {
      scrollToFirstError();
      setScrollToError(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollToError]);

  const setAllPageShownValidators = (value: boolean): void => {
    const newVisibleValidators = { ...shownValidators };

    allPageSectionNames.forEach((name: string) => {
      newVisibleValidators[name] = value;
    });

    if (JSON.stringify(newVisibleValidators) !== JSON.stringify(shownValidators)) {
      setShownValidators(newVisibleValidators);
    }
  };
  const showAllValidators = () => setAllPageShownValidators(true);

  useEffect(() => {
    if (revealAllValidations) {
      showAllValidators();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealAllValidations]);

  useEffect(() => {
    page.defaultValues = page.createDefaultValues(form.schema);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page.schemaCreationTime]);

  // A list of sections (from page) to render.
  const sections = page.sections.map((section) => (
    <Section
      key={section.name}
      section={section}
      form={form}
      formState={formData}
      formStateToCompare={formDataToCompare}
      refLookup={refLookup}
    />
  ));

  const navigationProps = {
    form,
    page,
    pageCount,
    onSubmit: form.onSubmit,
    showAllValidators,
    allowSubmission: form.allowSubmission,
    disableBackButton,
    formData,
    scrollToFirstError: () => setScrollToError(true),
  };

  // End of page navigation button group
  const navButtonGroup = <NavigationButtons {...navigationProps} />;

  const pageActionContainer = (
    <div className="fdir-forms-page-action">{pageActionButton(navigationProps)}</div>
  );

  return (
    <div>
      {pageActionContainer}
      {formContentHeader(navigationProps)}
      <div className="fdir-forms__inner-content">{sections}</div>
      {showNavButtons && navButtonGroup}
      {formContentFooter(navigationProps)}
    </div>
  );
};

export default Page;
