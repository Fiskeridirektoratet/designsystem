import { ButtonV1, CallToActionButtonV1 } from "@fdir-react/index";

import type { NavigationProps } from "./Form";

import { formatMessage } from "../utils/i18n";
import { findNavigatablePageIndex, removeHiddenSectionsData } from "./structure";

const NavigationBackButton = ({ form, onPageSubmit, formData }: NavigationProps) => {
  const { pageIndex } = form.formStates;
  const previousPageIndex = findNavigatablePageIndex(form, pageIndex, -1);

  if (previousPageIndex === null) {
    return <span className="fdir-two-col__form-action-button-spacing" />;
  }

  const onClick = () => {
    form.navigateToPage(previousPageIndex);

    if (onPageSubmit) {
      const visibleData = removeHiddenSectionsData(form, formData ?? {});

      onPageSubmit(visibleData);
    }
  };

  return (
    <ButtonV1
      id="nav-button-back"
      className="fdir-two-col__form-action-button"
      label={formatMessage(form, "FdirForms.Navigation.Previous")}
      onClick={onClick}
      type="button"
    />
  );
};

const NavigationNextButton = ({ form, onPageSubmit, formData }: NavigationProps) => {
  const { pageIndex, validPages } = form.formStates;
  const nextPageIndex = findNavigatablePageIndex(form, pageIndex, 1);

  const onClick = () => {
    if (nextPageIndex !== null) {
      form.navigateToPage(nextPageIndex);
    }

    if (onPageSubmit) {
      const visibleData = removeHiddenSectionsData(form, formData ?? {});

      onPageSubmit(visibleData);
    }
  };

  const formPage = form.pages[pageIndex];
  const pageValid = validPages?.[formPage.name] ?? false;
  const { allowUnfinishedPages } = form;
  let disabled = !pageValid;

  if (allowUnfinishedPages) {
    disabled = false;
  }

  const isSecondToLastTab = pageIndex === form.pages.length - 2;

  return (
    <CallToActionButtonV1
      id="nav-button-next"
      className="fdir-two-col__form-action-button"
      label={
        isSecondToLastTab
          ? formatMessage(form, "FdirForms.Navigation.Summary")
          : formatMessage(form, "FdirForms.Navigation.Next")
      }
      onClick={onClick}
      variant="secondary"
      disabled={disabled}
    />
  );
};

const NavigationFinalButton = ({
  form,
  showAllValidators,
  scrollToFirstError,
  allowSubmission,
}: NavigationProps) => {
  const canSubmit = form.canSubmitForm();
  const singlePageForm = form.pages.length === 1;

  const onClick = () => {
    // Submit if we can, otherwise show all validators for single page forms
    if (canSubmit) {
      void form.submitForm();
    } else if (singlePageForm) {
      showAllValidators();
      scrollToFirstError();
    }
  };

  // For single page forms clicking submit will reveal all validation messages if the form is not valid
  // Always disable the button if form allowSubmission is false
  const disableSubmit = (!canSubmit && !singlePageForm) || !(allowSubmission ?? true);

  return (
    <CallToActionButtonV1
      id="nav-button-submit"
      className="fdir-two-col__form-action-button"
      label={formatMessage(form, form.finalSubmitLabel ?? "FdirForms.Navigation.Submit")}
      onClick={onClick}
      type="submit"
      variant={form.finalSubmitVariant ?? "primary"}
      disabled={disableSubmit}
    />
  );
};

const NavigationButtons = (navigationProps: NavigationProps) => {
  const {
    form,
    page,
    onPageSubmit,
    onSubmit,
    showAllValidators,
    scrollToFirstError,
    allowSubmission,
    disableBackButton,
    formData,
  } = navigationProps;
  const { pageIndex } = form.formStates;
  const isLastTab = findNavigatablePageIndex(form, pageIndex, 1) === null;

  const { pageNextButton } = page;
  const { pageBackButton } = page;

  const navigationBackButton =
    pageBackButton !== null && pageBackButton !== undefined ? (
      pageBackButton(navigationProps)
    ) : (
      <NavigationBackButton
        form={form}
        page={page}
        onPageSubmit={onPageSubmit}
        showAllValidators={showAllValidators}
        scrollToFirstError={scrollToFirstError}
      />
    );

  const navigationNextButton =
    pageNextButton !== null && pageNextButton !== undefined ? (
      pageNextButton(navigationProps)
    ) : (
      <NavigationNextButton
        form={form}
        page={page}
        onPageSubmit={onPageSubmit}
        showAllValidators={showAllValidators}
        scrollToFirstError={scrollToFirstError}
      />
    );

  const navigationRightButton = isLastTab ? (
    <NavigationFinalButton
      form={form}
      page={page}
      onSubmit={onSubmit}
      formData={formData}
      showAllValidators={showAllValidators}
      scrollToFirstError={scrollToFirstError}
      allowSubmission={allowSubmission}
    />
  ) : (
    navigationNextButton
  );

  return (
    <div className="fdir-two-col__form-action  fdir-two-col__col-right-row">
      {navigationRightButton}
      {!disableBackButton && navigationBackButton}
      {disableBackButton && <span className="fdir-two-col__form-action-button-spacing" />}
    </div>
  );
};

export default NavigationButtons;
