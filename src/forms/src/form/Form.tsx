import type { Dispatch, FocusEvent, FormEvent, SetStateAction } from "react";
import { useEffect, useRef, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { IntlProvider } from "react-intl";

import type { ModalProps, ModalHandles } from "@fdir-react/components/feedback";

import { Modal } from "@fdir-react/components/feedback";

import type { Form, FormPage } from "./structure/form";

import { getLocaleTranslation } from "../utils/i18n";
import { getObjectPath } from "../utils/objectUtils";
import { findFirstParentSection, validateFormPage } from "../utils/validationUtils";
import Page from "./Page";
import { sectionLiveValidate } from "./sectionRegistry";
import {
  defineFormDefaultValues,
  setFormPersistence,
  type FormState,
  removeHiddenSectionsData,
} from "./structure";
import { findSectionByName, getAllPageSectionNames } from "./structure";

export interface NavigationProps {
  form: Form;
  page: FormPage;
  pageCount?: number;
  onPageSubmit?: (data: FormState) => void;
  onSubmit?: (data: FormState, form?: Form) => void;
  showAllValidators: () => void;
  scrollToFirstError: () => void;
  formData?: FormState;
  allowSubmission?: boolean;
  disableBackButton?: boolean;
}

interface FormViewExternalStates {
  pageIndex?: number;
  setPageIndex?: Dispatch<SetStateAction<number>>;
  validPages?: Record<string, boolean>;
  setValidPages?: Dispatch<SetStateAction<Record<string, boolean>>>;
  highestPageIndex?: number;
  setHighestPageIndex?: Dispatch<SetStateAction<number>>;
}

export interface FormProps {
  form: Form;
  formDataToCompare?: FormState;
  showNavButtons?: boolean;
  disableBackButton?: boolean;
  externalStates?: FormViewExternalStates;
}

const FormView = ({
  form,
  formDataToCompare,
  showNavButtons = true,
  disableBackButton = false,
  externalStates,
}: FormProps): React.JSX.Element => {
  let [pageIndex, setPageIndex] = useState(form.getInitialPageIndex());
  let [validPages, setValidPages] = useState<Record<string, boolean>>({});
  let [highestPageIndex, setHighestPageIndex] = useState(pageIndex);
  const modalRef = useRef<ModalHandles>(null);
  const [modalProps, setModalProps] = useState<ModalProps>({
    title: "",
    confirmLabel: "",
    children: null,
  });

  // Use external states instead if they are defined
  pageIndex = externalStates?.pageIndex ?? pageIndex;
  setPageIndex = externalStates?.setPageIndex ?? setPageIndex;
  validPages = externalStates?.validPages ?? validPages;
  setValidPages = externalStates?.setValidPages ?? setValidPages;
  highestPageIndex = externalStates?.highestPageIndex ?? highestPageIndex;
  setHighestPageIndex = externalStates?.setHighestPageIndex ?? setHighestPageIndex;

  const [formDefaults, setFormDefaults] = useState<FormState>(defineFormDefaultValues(form));
  const [shownValidators, setShownValidators] = useState<Record<string, boolean>>({});
  const [validationMessages, setValidationMessages] = useState<Record<string, string>>({});
  const [revealAllPageValidators, setRevealAllPageValidators] = useState(false);
  const [manualFormDataChange, setManualFormDataChange] = useState(false);
  const [lateValidateTargets, setLateValidateTargets] = useState<FormPage[]>([]);
  const [showDraftBanner, setShowDraftBanner] = useState<boolean>(form.showDraftBanner);

  const formMethods = useForm({
    defaultValues: defineFormDefaultValues(form, formDefaults),
  });

  form.setFormMethods(formMethods);
  form.setFormStates({
    pageIndex,
    setPageIndex,
    highestPageIndex,
    setHighestPageIndex,
    validPages,
    setValidPages,
    shownValidators,
    setShownValidators,
    validationMessages,
    setValidationMessages,
    setManualFormDataChange,
    modalRef,
    setModalProps,
    showDraftBanner,
    setShowDraftBanner,
  });

  const targetPage = form.pages[pageIndex];

  const getLatePages = (pages: FormPage[]): FormPage[] => {
    const latePages: FormPage[] = [];
    const updatingNames = pages.map((page) => page.name);

    form.pages.forEach((page) => {
      const validateAfter = page.validateAfter;
      const isWildcard = validateAfter.length === 1 && validateAfter[0] === "*";
      const onlyCurrentPage = pages.length === 1 && pages[0].name === page.name;
      const matches = validateAfter.some((target) => updatingNames.includes(target));

      // Check if we have a wildcard of if one of the dependencies match
      // Do not allow wildcards on the page itself, causes infinite validation loops
      if ((isWildcard && !onlyCurrentPage) || matches) {
        latePages.push(page);
      }
    });

    return latePages;
  };

  // Return pages that need validation now and pages that need validation later
  // Some pages need the validation state to be updated before it can validate itself
  const getValidationTargetPages = (specificPage?: FormPage, allPages = false): FormPage[] => {
    const pages: FormPage[] = [];

    if (allPages) {
      return form.pages;
    }

    if (specificPage) {
      pages.push(specificPage);
    }

    // Add late validation targets to the current validation targets
    lateValidateTargets
      .filter((page) => page.name !== specificPage?.name)
      .forEach((page) => {
        pages.push(page);
      });

    return pages;
  };

  // Update the form validation state, including all pages
  const updateFormValidation = (
    inData?: Record<string, unknown>,
    specificPage?: FormPage,
    allPages = true,
    initialValidation = false,
  ): [boolean, Record<string, string>] => {
    const data = JSON.parse(JSON.stringify(inData ?? formMethods.watch()));
    const targetPages = getValidationTargetPages(specificPage, allPages);
    const lateTargetPages = getLatePages(targetPages);
    const newValidationMessages = { ...validationMessages };
    const fieldDefaultValues = defineFormDefaultValues(form, {}, true);

    targetPages.forEach((page) => {
      const allPageSectionNames = getAllPageSectionNames(page, data);

      // Set all page validation messages to blank
      // Then fill in errors afterwards
      allPageSectionNames.forEach((name) => {
        newValidationMessages[name] = "";
      });
    });

    const newValidPages: Record<string, boolean> = { ...validPages };

    let valid = true;
    let formValidationData: Record<string, string> = {};

    targetPages.forEach((page) => {
      const [pageValid, pageFieldValidationData] = validateFormPage(form, page, data);

      valid = valid && pageValid;
      formValidationData = {
        ...formValidationData,
        ...pageFieldValidationData,
      };

      for (const [key, value] of Object.entries(pageFieldValidationData)) {
        newValidationMessages[key] = value;
      }

      newValidPages[page.name] = pageValid;
    });

    setShownValidators((previousShown) => {
      const newShownValidators = { ...previousShown };

      for (const [key, value] of Object.entries(formValidationData)) {
        // Show validator if field is invalid and not starting value during initialization
        if (initialValidation && !newShownValidators[key]) {
          const pathParts = key.split(".");
          const defaultValue = getObjectPath(fieldDefaultValues, pathParts, "");
          const currentValue = getObjectPath(data, pathParts, "");
          const sameValue = JSON.stringify(defaultValue) === JSON.stringify(currentValue);

          newShownValidators[key] = !sameValue && value.length > 0;
        }
      }

      return newShownValidators;
    });

    setValidPages(newValidPages);
    setValidationMessages(newValidationMessages);
    setLateValidateTargets(lateTargetPages);

    return [valid, formValidationData];
  };

  // Update validation states only for current page
  const updatePageValidation = (
    inData?: Record<string, unknown>,
  ): [boolean, Record<string, string>] => updateFormValidation(inData, targetPage, false);

  useEffect(() => {
    updateFormValidation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageIndex]);

  // Update late validation targets
  useEffect(() => {
    if (lateValidateTargets.length > 0) {
      setLateValidateTargets([]);
      updateFormValidation(undefined, undefined, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lateValidateTargets]);

  // Reset default values and update validation when the form schema changes
  useEffect(() => {
    const newFormData = defineFormDefaultValues(form);

    setFormDefaults({});
    formMethods.reset(newFormData);
    updateFormValidation(undefined, undefined, true, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.schemaCreationTime]);

  useEffect(() => {
    if (pageIndex > highestPageIndex) {
      setHighestPageIndex(pageIndex);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageIndex, highestPageIndex]);

  const content = (
    <Page
      key={targetPage.name}
      form={form}
      formDataToCompare={formDataToCompare}
      page={targetPage}
      pageCount={form.pages.length}
      showNavButtons={showNavButtons}
      disableBackButton={disableBackButton}
      revealAllValidations={pageIndex < highestPageIndex || revealAllPageValidators}
      updateValidation={updatePageValidation}
    />
  );

  const formOnDataChange = async () => {
    updatePageValidation();

    const formData = formMethods.watch();

    if (form.onFormDataChange) {
      const visibleData = removeHiddenSectionsData(form, formData);

      form.onFormDataChange(visibleData);
    }

    setFormDefaults(formData);
    await setFormPersistence(form, formData);
  };

  const formOnChange = (event: FormEvent<HTMLFormElement>) => {
    const targetField = (event.target as HTMLFormElement)?.name ?? "";

    // Immediately show validation messages from live validated fields
    if (targetField) {
      const section = findSectionByName(targetPage.sections, targetField);

      if (section && sectionLiveValidate(section)) {
        form.showSectionValidator(targetField);
      }
    }

    void formOnDataChange();
  };

  const formOnBlur = (event: FocusEvent<HTMLFormElement>) => {
    const targetField = (event?.target as HTMLFormElement)?.name ?? "";
    const blurredSection = findFirstParentSection(event?.target as HTMLElement);
    const newSection = findFirstParentSection(event?.relatedTarget as HTMLElement);

    // Make sure we changed section
    // Radio groups and select ones are a bit iffy with their blur events
    if (blurredSection !== newSection && !event.defaultPrevented) {
      form.showSectionValidator(targetField);
    }
  };

  const formOnSubmit = () => {
    // Do nothing, submit is handled by the navigation buttons
    // This callback must exist to prevent default behavior on buttons with no onClick
  };

  const formOnError = () => {
    setRevealAllPageValidators(true);
  };

  useEffect(() => {
    if (manualFormDataChange) {
      void formOnDataChange();
      setManualFormDataChange(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [manualFormDataChange]);

  const messages = getLocaleTranslation(form);

  return (
    <IntlProvider locale="nb" messages={messages}>
      <FormProvider {...formMethods}>
        <form
          onSubmit={formMethods.handleSubmit(formOnSubmit, formOnError)}
          onChange={formOnChange}
          onBlur={formOnBlur}
        >
          {content}
        </form>
        <Modal
          {...modalProps}
          ref={modalRef}
          onConfirm={() => {
            modalProps?.onConfirm?.();
            modalRef.current?.close();
          }}
          onClose={() => {
            modalProps?.onClose?.();
            modalRef.current?.close();
          }}
        >
          {modalProps.children}
        </Modal>
      </FormProvider>
    </IntlProvider>
  );
};

export default FormView;
