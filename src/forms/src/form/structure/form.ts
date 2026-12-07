import type { RefObject } from "react";
import type { UseFormReturn } from "react-hook-form";

import type { CallToActionButtonV1Variant } from "@fdir-react/components/buttons";
import type { ModalHandles, ModalProps } from "@fdir-react/components/feedback/index.js";
import type { SummaryHeadingLevel } from "@fdir-react/components/templates/Summary/components/SummaryHeader";
import type { Struct } from "superstruct";

import type { directionValues } from ".";
import type { useSectionHelpers } from "../../hooks/useSectionHelpers";
import type { EnforceExact } from "../../utils/utilityTypes";
import type { NavigationProps } from "../Form";
import type {
  InputOption,
  FormSectionSchema,
  FormPageSchema,
  ValidationSchema,
  FormSchema,
  ShowOnSummary,
  FormState,
  FormSessionPersister,
} from "./types";

import { findNavigatablePageIndex, resetFormPersistence } from ".";
import { setCurrentPageIndex } from "../../utils/sessionStorage";
import { getSessionStoragePersister } from "./sessionStoragePersister";
import {
  defineOptions,
  defineFormSections,
  definePageDefaultValues,
  defineFormPages,
  getNavigateStartingPage,
  removeHiddenSectionsData,
  defineFormDefaultValues,
} from "./utils";
import { composeValidationSchema } from "./validation";

export interface FormInput {
  type: string;
  required?: boolean;
  options?: InputOption[];
  resetOn?: string[];
  preUnit?: string;
  postUnit?: string;
  defaultValue?: unknown;
  onlyPositive?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  validation?: Struct<any, any>;
  props?: Record<string, unknown>;
  onChangeCallback?: (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    value: any,
    formState?: Record<string, unknown>,
    sectionHelpers?: ReturnType<typeof useSectionHelpers>,
  ) => void;
  onInitCallback?: (value: unknown, sectionHelpers?: ReturnType<typeof useSectionHelpers>) => void;
}

export class FormSection<T extends FormSectionSchema = FormSectionSchema> {
  name: string;

  title?: string;

  renderLabel?: boolean;

  description?: string;

  isCollapse?: boolean;

  initCollapse?: boolean;

  isCollapseChild?: boolean;

  noBox?: boolean;

  showOn?: (formState: FormState, section?: FormSection) => boolean;

  showOnSummary?: ShowOnSummary;

  input?: FormInput;

  sections?: FormSection[];

  page: FormPage;

  formatingValues?: Record<string, string>;

  noBoxTitle?: boolean;

  fallbacks?: Record<string, string>;

  constructor(
    schema: EnforceExact<FormSectionSchema, T>,
    page: FormPage,
    showOn?: (formState: FormState, section?: FormSection) => boolean,
    showOnSummary?: ShowOnSummary,
  ) {
    this.name = schema.name;
    this.title = schema.title;
    this.renderLabel = schema.renderLabel;
    this.description = schema.description;
    this.isCollapse = schema.isCollapse;
    this.initCollapse = schema.initCollapse;
    this.isCollapseChild = schema.isCollapseChild;
    this.noBox = schema.noBox;
    this.noBoxTitle = schema.noBoxTitle;
    this.fallbacks = schema.fallbacks;
    this.formatingValues = schema.formatingValues;
    if (showOn) {
      this.showOn = (formState: FormState, section?: FormSection) =>
        showOn(formState, section) && (schema.showOn ? schema.showOn(formState, section) : true);
    } else {
      this.showOn = schema.showOn;
    }
    if (schema.showOnSummary !== undefined) {
      this.showOnSummary = schema.showOnSummary;
    } else {
      this.showOnSummary = showOnSummary;
    }
    this.page = page;
    if (schema.input) {
      this.input = {
        type: schema.input.type,
        required: schema.input.required ?? true,
        options: defineOptions(this.name, schema.input.options ?? []),
        resetOn: schema.input.resetOn,
        preUnit: schema.input.preUnit,
        postUnit: schema.input.postUnit,
        defaultValue: schema.input.defaultValue,
        onlyPositive: schema.input.onlyPositive ?? false,
        validation: schema.input.validation,
        props: {
          ...schema.input?.props,
          preUnit: schema.input.preUnit,
          postUnit: schema.input.postUnit,
        },
        onChangeCallback: schema.input?.onChangeCallback,
        onInitCallback: schema.input?.onInitCallback,
      };
    }
    if (schema.sections) {
      this.sections = defineFormSections(schema.sections, page, this.showOn, this.showOnSummary);
    }
  }
}

export class FormPage<T extends FormPageSchema = FormPageSchema> {
  name: string;

  title: string;

  sections: FormSection[];

  schema: FormPageSchema;

  defaultValues: FormState;

  validationSchema: ValidationSchema;

  schemaCreationTime?: number;

  // If defined, will override form-wide settings
  editable?: boolean;

  // if the page should be accessible via navigation
  navigatable: boolean;

  // if the page should be disabled
  disabled: boolean;

  // If defined, will override default behaviour of navigating back to this page
  onEditClick?: () => void;

  // If defined, will override behavior when clicked in the navigation bar
  onNavigationClick?: (form?: Form, page?: FormPage, newIndex?: number) => void;

  isHeaderPage: boolean;

  // Used for subpage definition in two column layout
  isSubPage: boolean;

  isAddSubPage: boolean;

  collapsableInSummary: boolean;

  // Custom validation logic
  isPageValid?: (data: Record<string, unknown>, form?: Form, page?: FormPage) => boolean;

  // Validate after a specified page (by name) is changed
  // If the value is ["*"] will queue a validation after any page is changed
  validateAfter: string[];

  // Custom header and footer
  formContentHeader?: (props: NavigationProps) => React.JSX.Element;

  formContentFooter?: (props: NavigationProps) => React.JSX.Element;

  // Action component in header
  pageActionButton?: (props: NavigationProps) => React.JSX.Element;

  pageNextButton?: (props: NavigationProps) => React.JSX.Element;

  pageBackButton?: (props: NavigationProps) => React.JSX.Element;

  formatingValues?: Record<string, string>;

  // Reset all validators on page schema change
  resetAllValidators?: boolean;

  createDefaultValues(formSchema: FormSchema): Record<string, unknown> {
    const defaultFunction = this.schema.getDefaultValues ?? formSchema?.getDefaultValues;

    return definePageDefaultValues(
      this.sections,
      this,
      formSchema,
      defaultFunction ? defaultFunction() : {},
    );
  }

  constructor(pageSchema: EnforceExact<FormPageSchema, T>, formSchema?: FormSchema) {
    const sections = pageSchema.sections ?? [];

    this.schema = pageSchema;
    this.name = pageSchema.name;
    this.title = pageSchema.title;
    this.schemaCreationTime = pageSchema.schemaCreationTime;
    this.editable = pageSchema.editable;
    this.disabled = pageSchema.disabled ?? false;
    this.navigatable = !this.disabled && (pageSchema.navigatable ?? true);
    this.onEditClick = pageSchema.onEditClick;
    this.onNavigationClick = pageSchema.onNavigationClick;
    this.isHeaderPage = pageSchema.isHeaderPage ?? false;
    this.isSubPage = pageSchema.isSubPage ?? false;
    this.isAddSubPage = pageSchema.isAddSubPage ?? false;
    this.sections = defineFormSections(sections, this, () => true);
    this.collapsableInSummary = pageSchema.collapsableInSummary ?? false;
    this.isPageValid = pageSchema.isPageValid;
    this.validateAfter = pageSchema.validateAfter ?? [];
    this.formContentHeader = pageSchema.formContentHeader;
    this.formContentFooter = pageSchema.formContentFooter;
    this.pageActionButton = pageSchema.pageActionButton;
    this.pageNextButton = pageSchema.pageNextButton;
    this.pageBackButton = pageSchema.pageBackButton;
    this.formatingValues = pageSchema.formatingValues;
    this.resetAllValidators = pageSchema.resetAllValidators;

    if (!formSchema) {
      throw new Error("Require FormSchema to be defined.");
    }

    this.defaultValues = this.createDefaultValues(formSchema);

    this.validationSchema = composeValidationSchema(sections);
  }
}

// States used for form validation, page index, etc.
export interface FormStates {
  pageIndex: number;
  setPageIndex: (value: number) => void;
  highestPageIndex: number;
  setHighestPageIndex: (value: number) => void;
  // Which pages are considered valid in the form
  validPages: Record<string, boolean>;
  setValidPages: (value: Record<string, boolean>) => void;
  // Record of section validators that should be visible
  shownValidators: Record<string, boolean>;
  setShownValidators: (value: Record<string, boolean>) => void;
  // Record of section -> validation message
  validationMessages: Record<string, string>;
  setValidationMessages: (value: Record<string, string>) => void;
  // Manuall triggering of onFormDataChange
  setManualFormDataChange: (value: boolean) => void;
  // Modal for form
  modalRef: RefObject<ModalHandles | null> | null;
  setModalProps: (props: ModalProps) => void;
  // Showing draft saved banner
  showDraftBanner: boolean;
  setShowDraftBanner: (value: boolean) => void;
}

export class Form<T extends FormSchema = FormSchema> {
  name: string;

  title: string;

  category: string;

  schema: FormSchema;

  subtitle: string;

  description: string;

  bottomSubtitle: string | undefined;

  optionsTitle: string;

  finalSubmitLabel?: string;

  finalSubmitVariant?: CallToActionButtonV1Variant;

  allowUnfinishedPages: boolean;

  useInternationalization: boolean;

  locale?: string;

  translationMessages: Record<string, string | Record<string, string>>;

  allowSummaryEditing: boolean;

  summaryHeadingLevel?: SummaryHeadingLevel;

  useSessionStorage: boolean;

  sessionPersister?: FormSessionPersister;

  onSubmit?: (data: FormState, form?: Form) => void;

  onFormDataChange?: (data: FormState, form?: Form) => void;

  onNavigation?: (index: number, form?: Form) => void;

  pages: FormPage[];

  formStates: FormStates;

  formMethods?: UseFormReturn;

  allowPageIndexPersistence?: boolean;

  requiredFieldsLabelOverride?: string;

  doBeforeNavigate?: (
    nextPageIndex?: number,
    form?: Form,
    formData?: FormState,
  ) => Promise<void> | void;

  schemaCreationTime?: number;

  allowSubmission: boolean;

  showDraftBanner: boolean;

  formatingValues?: Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

  resetFormPersistence(): void {
    void resetFormPersistence(this);
  }

  getInitialPageIndex(): number {
    const initialIndex = this.schema.initialPageIndex;
    const navigatableStartingPage = getNavigateStartingPage(this, -1);
    const navigatablePage = findNavigatablePageIndex(this, navigatableStartingPage, 1);

    return initialIndex ?? navigatablePage ?? 0;
  }

  updateDynamicPages(formState: FormState) {
    this.pages = defineFormPages(this.schema, formState);
  }

  setFormStates(formStates: FormStates) {
    this.formStates = formStates;
  }

  setFormMethods(formMethods: UseFormReturn) {
    this.formMethods = formMethods;
  }

  // Reveal validator for section
  showSectionValidator(sectionName: string): void {
    const { shownValidators, setShownValidators } = this.formStates;

    if (sectionName !== "" && !shownValidators[sectionName]) {
      const newShownValidators = { ...shownValidators };

      newShownValidators[sectionName] = true;

      setShownValidators(newShownValidators);
    }
  }

  // Set page as valid/invalid
  setPageValid(pageName: string, valid: boolean): void {
    const { validPages, setValidPages } = this.formStates;

    if (validPages[pageName] !== valid) {
      const newPagesValid = {
        ...validPages,
        [pageName]: valid,
      };

      setValidPages(newPagesValid);
    }
  }

  // Update the page index as well as using any related navigation callbacks/logics
  navigateToPage(index: number): boolean {
    // Do nothing if we go to the same page we are on
    if (index === this.formStates.pageIndex) {
      return false;
    }

    // Do any form specific navigation
    if (this.onNavigation) {
      this.onNavigation(index, this);
    }

    // Do any page specific navigation
    const targetPage = this.pages[index];

    if (targetPage?.onNavigationClick) {
      targetPage.onNavigationClick(this, targetPage, index);
    }

    // Persist the page index
    if (this.allowPageIndexPersistence) {
      setCurrentPageIndex(this.name, index);
    }

    const formData = this?.formMethods?.watch() ?? {};
    const visibleData = removeHiddenSectionsData(this, formData);

    if (this.sessionPersister?.beforeNavigate) {
      const beforeNavigateWrapper = async () =>
        this.sessionPersister?.beforeNavigate?.(index, visibleData, this);

      void beforeNavigateWrapper().then(() => {});
    }

    // Async callback before changing the navigation
    // This can be used for persisting data on server etc.
    if (this.doBeforeNavigate) {
      const maybePromise = this.doBeforeNavigate(index, this, visibleData);

      if (maybePromise) {
        void maybePromise.then(() => this.formStates.setPageIndex(index));

        return true;
      }
    }

    this.formStates.setPageIndex(index);

    return true;
  }

  // Navigate to the next navigatable page in given direction
  navigateToPageRelative(direction: directionValues): boolean {
    const { pageIndex } = this.formStates;
    const targetIndex = findNavigatablePageIndex(this, pageIndex, direction);

    if (targetIndex !== null) {
      this.navigateToPage(targetIndex);
    }

    return targetIndex !== null;
  }

  // Navigate to the next navigatable page
  navigateToNextPage(): boolean {
    return this.navigateToPageRelative(1);
  }

  // Navigate to the previous navigatable page
  navigateToPreviousPage(): boolean {
    return this.navigateToPageRelative(-1);
  }

  // If all pages are valid, this excludes non navigatable ones
  allPagesValid(): boolean {
    const { validPages } = this.formStates;
    const allValid = this.pages.every(
      (page: FormPage) => (validPages?.[page.name] ?? false) || !page.navigatable,
    );

    return allValid;
  }

  canSubmitForm(): boolean {
    return this.allPagesValid() && this.allowSubmission;
  }

  async submitForm(): Promise<void> {
    const onSubmit = this.onSubmit;
    const formData = this.formMethods?.watch() ?? {};
    const visibleData = removeHiddenSectionsData(this, formData);

    if (this.sessionPersister?.onSubmit) {
      await this.sessionPersister.onSubmit(formData, this);
    }

    if (onSubmit) {
      onSubmit(visibleData, this);
    }
  }

  openModal(props: ModalProps): void {
    this.formStates.setModalProps(props);
    this.formStates.modalRef?.current?.showModal();
  }

  clearValidationMessages(): void {
    const { setShownValidators, setValidationMessages } = this.formStates;

    setShownValidators({});
    setValidationMessages({});
  }

  constructor(formSchema: EnforceExact<FormSchema, T>) {
    this.schema = formSchema;
    this.name = formSchema.name;
    this.title = formSchema.title;
    this.category = formSchema.category ?? "";
    this.subtitle = formSchema.subtitle ?? "";
    this.description = formSchema.description ?? "";
    this.bottomSubtitle = formSchema.bottomSubtitle;
    this.requiredFieldsLabelOverride = formSchema.requiredFieldsLabelOverride;
    this.optionsTitle = formSchema.optionsTitle ?? "";
    this.finalSubmitLabel = formSchema.finalSubmitLabel;
    this.finalSubmitVariant = formSchema.finalSubmitVariant;
    this.allowUnfinishedPages = formSchema.allowUnfinishedPages ?? false;
    this.useInternationalization = formSchema.useInternationalization ?? true;
    this.locale = formSchema.locale;
    this.translationMessages = formSchema.translationMessages ?? {};
    this.allowSummaryEditing = formSchema.allowSummaryEditing ?? true;
    this.summaryHeadingLevel = formSchema.summaryHeadingLevel;
    this.allowPageIndexPersistence = formSchema.allowPageIndexPersistence ?? true;
    this.schemaCreationTime = formSchema.schemaCreationTime;
    this.onSubmit = formSchema.onSubmit;
    this.onFormDataChange = formSchema.onFormDataChange;
    this.doBeforeNavigate = formSchema.doBeforeNavigate;
    this.onNavigation = formSchema.onNavigation;
    this.showDraftBanner = formSchema.showDraftBanner ?? false;

    this.allowSubmission = formSchema.allowSubmission ?? true;
    this.formatingValues = formSchema.formatingValues ?? {};
    this.useSessionStorage = formSchema.useSessionStorage ?? true;
    this.sessionPersister = formSchema.sessionPersister;

    if (!this.sessionPersister && formSchema.useSessionStorage !== false) {
      this.sessionPersister = getSessionStoragePersister();
    }

    // Stubbed formStates for simplicity sake
    // Otherwise destructing this elsewhere gets tedious
    this.formStates = {
      pageIndex: 0,
      setPageIndex: () => null,
      highestPageIndex: 0,
      setHighestPageIndex: () => null,
      validPages: {},
      setValidPages: () => null,
      shownValidators: {},
      setShownValidators: () => null,
      validationMessages: {},
      setValidationMessages: () => null,
      setManualFormDataChange: () => null,
      modalRef: null,
      setModalProps: () => null,
      showDraftBanner: false,
      setShowDraftBanner: () => null,
    };

    this.pages = defineFormPages(this.schema, defineFormDefaultValues(this));
    this.formStates.pageIndex = this.getInitialPageIndex();
  }
}

// Set up a read only form from the schema
// Starts at summary page with specified data
export const ReadOnlyForm = <T extends FormSchema = FormSchema>(
  schema: EnforceExact<FormSchema, T>,
  data: FormState,
) => {
  const readOnlySchema = {
    ...schema,
    name: `${schema.name}-readonly`,
    initialPageIndex: schema.pages.length - 1,
    allowSummaryEditing: false,
    getDefaultValues: () => data,
  } as FormSchema;

  return new Form(readOnlySchema);
};

// Set up a editable form from the schema
// This only sets up getDefaultValues/getDefaultPageStates in a conventient way with potential default values
export const EditableForm = <T extends FormSchema = FormSchema>(
  schema: EnforceExact<FormSchema, T>,
  data?: FormState,
) => {
  const editableSchema = {
    ...schema,
  } as FormSchema;

  // If data isn't defined we want the form to fill in defaults manually
  if (data !== undefined) {
    editableSchema.getDefaultValues = () => data;
  }

  return new Form(editableSchema);
};
