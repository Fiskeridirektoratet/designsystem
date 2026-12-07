import type { CallToActionButtonV1Variant } from "@fdir-react/components/buttons";
import type { TypographyTagTypes } from "@fdir-react/components/data-presentation";
import type { SummaryHeadingLevel } from "@fdir-react/components/templates/Summary/components/SummaryHeader";
import type { Struct } from "superstruct";

import type { Form, FormPage, FormSection, PersistenceFormType } from ".";
import type { useSectionHelpers } from "../../hooks/useSectionHelpers";
import type { NavigationProps } from "../Form";

export interface InputSchemaOption {
  label: string;
  value: unknown;
  // TODO: these should be generic types
  // initialised at use with types for the relevant section as defined in fdir-react
  props?: Record<string, unknown>;
  useInternationalisation?: boolean;
  disabled?: boolean;
}

export interface InputOption extends InputSchemaOption {
  key: string;
}

export interface InputSchema {
  /**
   * Input field type
   */
  type: string;
  /**
   * Visually mark non-mandatory fields. Is not used for validation
   */
  required?: boolean;
  /**
   * Options for radio group select one and dropdowns, ++
   */
  options?: InputSchemaOption[];
  resetOn?: string[];
  /**
   * Prefix on text based fields
   */
  preUnit?: string;
  /**
   * Postfix on text based fields
   */
  postUnit?: string;
  defaultValue?: unknown;
  /**
   * If type is number or integer restrict to only positive numbers
   */
  onlyPositive?: boolean;
  /**
   * Superstruct validation object
   */
  validation?: Struct<any, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  /**
   * Extra section specific props
   */
  props?: Record<string, unknown>;
  onChangeCallback?: (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    value: any,
    formState?: Record<string, unknown>,
    sectionHelpers?: ReturnType<typeof useSectionHelpers>,
  ) => void;
  onInitCallback?: (value: unknown, sectionHelpers?: ReturnType<typeof useSectionHelpers>) => void;
}

// The following types are provided as a convenience to help communicate what the data represents.
// E.g FormState is equivalent to Record<string, unknown> but now editor tools such as
// intellisense can provide additional info that the key is actually meant to represent the name of
// an input field.
export type FormState = {
  [fieldName: string]: unknown;
};

export type ShowOnSummary = boolean | ((formState: FormState, section?: FormSection) => boolean);

export interface NavigationStateProps {
  validPages: Record<string, boolean>;
  setValidPages: (value: Record<string, boolean>) => void;
}

export interface FormPageFeedback {
  value?: string;
  title?: string;
  headerInfo?: string;
  onChange?: (val: string) => void;
  oldValue?: string;
  oldValueTime?: string;
  onEditClickOverride?: () => void;
  onDeleteClickOverride?: () => void;
  type?: "info" | "warn" | "error";
}

export interface FormSectionSchema {
  name: string;
  title?: string;
  renderLabel?: boolean;
  description?: string;
  /**
   * Type of input field
   */
  input?: InputSchema;
  /**
   * Sub-sections
   */
  sections?: FormSectionSchema[];
  /**
   * @Deprecated TODO remove
   */
  isCollapse?: boolean;
  /**
   * @Deprecated TODO remove
   */
  initCollapse?: boolean;
  /**
   * @Deprecated TODO remove
   */
  isCollapseChild?: boolean;
  /**
   * Turn off default styled container box
   */
  noBox?: boolean;
  /**
   * Used to create dependent sections
   * @returns if this form section should be visible.
   */
  showOn?: (formState: FormState, section?: FormSection) => boolean;
  /**
   * Show in summary page. Falls back to showOn
   */
  showOnSummary?: ShowOnSummary;
  /**
   * Hide section title and potentially provide it your self
   */
  noBoxTitle?: boolean;
  /**
   * Additional data sent to Intl for formating
   */
  formatingValues?: Record<string, string>;
  fallbacks?: Record<string, string>;
  /**
   * TODO Remove. Never used
   */
  onlyPositive?: boolean;
}

export interface FormPageSchema {
  name: string;
  title: string;
  /**
   * Schema for this page
   */
  sections?: FormSectionSchema[];
  /**
   * Used to trigger re-init of FormPage. Use for advance usecases of dynamic forms
   */
  schemaCreationTime?: number;
  /**
   * Initial values for FormPage. Automatically defined when using ReadOnlyForm and EditableForm {@link EditableForm}
   */
  getDefaultValues?: () => FormState;
  /**
   * Editable in SummaryPage. See also FormSchema.allowSummaryEditing
   */
  editable?: boolean;
  /**
   * If user can navigate to page with page link in navigation list in TwoColumnForm, next page button, previous page button
   * Some forms need "fake pages", an example could be add button to create new sub-pages.
   */
  navigatable?: boolean;
  /**
   * If a page is disabled. If it is, it is by definition not navigable
   */
  disabled?: boolean;
  formContentHeader?: (props: NavigationProps) => React.JSX.Element;
  formContentFooter?: (props: NavigationProps) => React.JSX.Element;
  /**
   * Feedback object which can contain the current value, old value, and onChange callback function
   */
  feedback?: FormPageFeedback;
  /**
   * @returns Custom element to the right of page title
   */
  pageActionButton?: (props: NavigationProps) => React.JSX.Element;
  /**
   * @returns Overrides default next page button
   */
  pageNextButton?: (props: NavigationProps) => React.JSX.Element;
  /**
   * @returns Overrides default page back button
   */
  pageBackButton?: (props: NavigationProps) => React.JSX.Element;
  /**
   * Callback on edit button in summary page
   */
  onEditClick?: () => void;
  /**
   * Callback on page navigation (forward, back, TwocolumnForm)
   */
  onNavigationClick?: (form?: Form, page?: FormPage, newIndex?: number) => void;
  /**
   * If the page is a header page and requires all sub pages to be valid for validation in TwoColumnForm
   */
  isHeaderPage?: boolean;
  /**
   * Visual different representation in left hand list in TwoColumnForm
   */
  isSubPage?: boolean;
  /**
   * Different icon (add sign) in left hand list in TwoColumnForm
   */
  isAddSubPage?: boolean;
  /**
   * List of dynamic pages with standarized add/remove design
   */
  dynamicArrayPage?: boolean;
  /**
   * If this page summary should be collapsible in summary page
   */
  collapsableInSummary?: boolean;
  /**
   * Additional validator of page. Runs every time the page is validated in addition to normal field validations.
   * Helper function isSummaryPageValid can be used for validating summary page
   */
  isPageValid?: (data: Record<string, unknown>, form?: Form, page?: FormPage) => boolean;
  /**
   * List of page names that will trigger re-validation of this page.
   * Wildcard '*' can be used for re-validation on every page
   */
  validateAfter?: string[];
  /**
   * Additional data sent to Intl for formating
   */
  formatingValues?: Record<string, string>;
  /**
   * On schema init/re-init clear all validation messages
   */
  resetAllValidators?: boolean;
}

export interface FormSessionPersister {
  // Called when fetching initial form data, merged with default values from EditableForm etc
  getPersistedData?: (form: PersistenceFormType) => FormState;
  // Called when form data changes
  setPersistedData?: (data: FormState, form: PersistenceFormType) => void | Promise<void>;
  // Called when form wants to reset persistence, for example on submit
  resetPersistedData?: (form: PersistenceFormType) => void | Promise<void>;
  // Called before navigating to a new page
  beforeNavigate?: (
    pageIndex: number,
    data?: FormState,
    form?: PersistenceFormType,
  ) => void | Promise<void>;
  // Called when form is submitted
  onSubmit?: (data?: FormState, form?: PersistenceFormType) => void | Promise<void>;
}

export interface FormSchema {
  name: string;
  title: string;
  category?: string;
  subtitle?: string;
  description?: string;
  bottomSubtitle?: string;
  requiredFieldsLabelOverride?: string;
  optionsTitle?: string;
  /**
   * Custom submit button label
   */
  finalSubmitLabel?: string;
  /**
   * Select variant for final submit button
   */
  finalSubmitVariant?: CallToActionButtonV1Variant;
  /**
   * Enable/Disable next/previous page buttons based on validation
   */
  allowUnfinishedPages?: boolean;
  useInternationalization?: boolean;
  /**
   * Override automatic locale logic
   */
  locale?: string;
  /**
   * Language "file"
   */
  translationMessages?: Record<string, string | Record<string, string>>;
  /**
   * Show edit buttons on summary page. Overridden by FormPageSchema.editable
   */
  allowSummaryEditing?: boolean;
  /**
   * Set heading level for summary blocks
   */
  summaryHeadingLevel?: SummaryHeadingLevel;
  /**
  /**
   * Set sub heading level for summary blocks
   */
  summarySubHeadingLevel?: TypographyTagTypes;
  /**
   * Used to trigger re-init of Form. Use for advance usecases of dynamic forms
   */
  schemaCreationTime?: number;
  /**
   * Initial values for Form. Automatically defined when using ReadOnlyForm and EditableForm {@link EditableForm}
   */
  getDefaultValues?: () => FormState;
  onSubmit?: (data: FormState, form?: Form) => void;
  /**
   * Prenavigation callback, allowing rejection of navigation
   */
  doBeforeNavigate?: (nextPageIndex?: number) => Promise<void> | void;
  onNavigation?: (index: number, form?: Form) => void;
  /**
   * Schema for the containing pages
   */
  pages: FormPageSchema[];
  initialPageIndex?: number;
  /** If enabled, refresh on page 2 of form, will init new form render to page 2. If disabled, init on new form render would be on page 1. Defaults to true. */
  allowPageIndexPersistence?: boolean;
  /**
   * Additional check if form is ready for submission
   */
  allowSubmission?: boolean;
  /**
   * Additional data sent to Intl for formating
   */
  formatingValues?: Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  /**
   * Don't use @TODO remove
   */
  showInvalidPagesFromLastPage?: boolean;
  onFormDataChange?: (data: FormState, form?: Form) => void;
  /**
   * Default on. Store form state in session storage. Simple alternative to DB persistance for simple forms.
   */
  useSessionStorage?: boolean;
  /**
   * Custom persister for form data
   */
  sessionPersister?: FormSessionPersister;

  /**
   * Start with draft banner visible
   */
  showDraftBanner?: boolean;
}

export type ValidationSchema = Struct<
  {
    [x: string]: string;
  },
  {
    [x: string]: Struct<string, unknown>;
  }
>;
